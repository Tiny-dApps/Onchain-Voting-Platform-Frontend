/**
 * Voter Panel Component
 * Interface for eligible voters to cast their vote
 */

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Loader2, Vote, CheckCircle2 } from 'lucide-react';
import { Candidate } from '@/config/contracts';
import { toast } from 'sonner';

interface VoterPanelProps {
  candidates: Candidate[];
  hasVoted: boolean;
  onVote: (candidateIndex: number) => Promise<boolean>;
  isPending: boolean;
}

export function VoterPanel({
  candidates,
  hasVoted,
  onVote,
  isPending,
}: VoterPanelProps) {
  const [selectedCandidate, setSelectedCandidate] = useState<string>('');

  const handleVote = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedCandidate) {
      toast.error('Please select a candidate');
      return;
    }

    const index = parseInt(selectedCandidate, 10);
    const success = await onVote(index);
    
    if (success) {
      toast.success('Your vote has been recorded!');
    }
  };

  // Already voted state
  if (hasVoted) {
    return (
      <Card className="border-border bg-card">
        <CardContent className="pt-6">
          <div className="text-center py-8">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-election-green/20">
              <CheckCircle2 className="h-8 w-8 text-election-green" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Vote Submitted</h3>
            <p className="text-muted-foreground">
              Thank you for participating! Your vote has been recorded on the blockchain.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  // No candidates available
  if (candidates.length === 0) {
    return (
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Badge className="bg-election-blue text-election-blue-foreground">Voter</Badge>
            Cast Your Vote
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <p className="text-muted-foreground">
              No candidates have been added to this election yet.
              <br />
              Please check back later.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Badge className="bg-election-blue text-election-blue-foreground">Voter</Badge>
          Cast Your Vote
        </CardTitle>
        <CardDescription>
          Select your preferred candidate below. You can only vote once.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleVote} className="space-y-6">
          <RadioGroup
            value={selectedCandidate}
            onValueChange={setSelectedCandidate}
            className="space-y-3"
          >
            {candidates.map((candidate, index) => (
              <div key={index} className="relative">
                <RadioGroupItem
                  value={index.toString()}
                  id={`candidate-${index}`}
                  className="peer sr-only"
                  disabled={isPending}
                />
                <Label
                  htmlFor={`candidate-${index}`}
                  className="flex items-center justify-between p-4 rounded-lg border-2 border-border bg-secondary cursor-pointer transition-all peer-data-[state=checked]:border-election-blue peer-data-[state=checked]:bg-election-blue/10 hover:border-muted-foreground/50"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-card border border-border font-semibold">
                      {index + 1}
                    </div>
                    <span className="font-medium">{candidate.name}</span>
                  </div>
                  <div className="h-4 w-4 rounded-full border-2 border-muted-foreground peer-data-[state=checked]:border-election-blue peer-data-[state=checked]:bg-election-blue" />
                </Label>
              </div>
            ))}
          </RadioGroup>

          <Button
            type="submit"
            className="w-full bg-election-blue text-election-blue-foreground hover:bg-election-blue/90"
            disabled={isPending || !selectedCandidate}
            size="lg"
          >
            {isPending ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Submitting Vote...
              </>
            ) : (
              <>
                <Vote className="h-4 w-4 mr-2" />
                Submit Vote
              </>
            )}
          </Button>

          <p className="text-xs text-center text-muted-foreground">
            Your vote is final and cannot be changed once submitted.
          </p>
        </form>
      </CardContent>
    </Card>
  );
}
