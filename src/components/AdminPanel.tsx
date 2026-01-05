/**
 * Admin Panel Component
 * Interface for election administrators to manage candidates and voters
 */

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Loader2, UserPlus, Users, Plus, BarChart3, Trash2 } from 'lucide-react';
import { Candidate } from '@/config/contracts';
import { toast } from 'sonner';
import { isAddress } from 'viem';

interface AdminPanelProps {
  candidates: Candidate[];
  voters: string[];
  onAddCandidate: (name: string) => Promise<boolean>;
  onAddVoter: (address: string) => Promise<boolean>;
  onAddVoters: (addresses: string[]) => Promise<boolean>;
  isPending: boolean;
}

export function AdminPanel({
  candidates,
  voters,
  onAddCandidate,
  onAddVoter,
  onAddVoters,
  isPending,
}: AdminPanelProps) {
  const [candidateName, setCandidateName] = useState('');
  const [singleVoter, setSingleVoter] = useState('');
  const [bulkVoters, setBulkVoters] = useState('');

  const handleAddCandidate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!candidateName.trim()) {
      toast.error('Please enter a candidate name');
      return;
    }
    const success = await onAddCandidate(candidateName);
    if (success) {
      setCandidateName('');
      toast.success('Candidate added successfully!');
    }
  };

  const handleAddSingleVoter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAddress(singleVoter)) {
      toast.error('Please enter a valid Ethereum address');
      return;
    }
    const success = await onAddVoter(singleVoter);
    if (success) {
      setSingleVoter('');
      toast.success('Voter added successfully!');
    }
  };

  const handleAddBulkVoters = async (e: React.FormEvent) => {
    e.preventDefault();
    const addresses = bulkVoters
      .split(/[\n,]/)
      .map((a) => a.trim())
      .filter((a) => isAddress(a));

    if (addresses.length === 0) {
      toast.error('No valid addresses found');
      return;
    }

    const success = await onAddVoters(addresses);
    if (success) {
      setBulkVoters('');
      toast.success(`${addresses.length} voter(s) added successfully!`);
    }
  };

  // Calculate total votes
  const totalVotes = candidates.reduce((sum, c) => sum + Number(c.voteCount), 0);

  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Badge className="bg-election-yellow text-election-yellow-foreground">Admin</Badge>
              Admin Dashboard
            </CardTitle>
            <CardDescription>
              Manage candidates, voters, and view results
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="candidates" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-secondary">
            <TabsTrigger value="candidates" className="data-[state=active]:bg-background">
              <Plus className="h-4 w-4 mr-2" />
              Candidates
            </TabsTrigger>
            <TabsTrigger value="voters" className="data-[state=active]:bg-background">
              <Users className="h-4 w-4 mr-2" />
              Voters
            </TabsTrigger>
            <TabsTrigger value="results" className="data-[state=active]:bg-background">
              <BarChart3 className="h-4 w-4 mr-2" />
              Results
            </TabsTrigger>
          </TabsList>

          {/* Candidates Tab */}
          <TabsContent value="candidates" className="space-y-4 mt-4">
            <form onSubmit={handleAddCandidate} className="flex gap-2">
              <Input
                placeholder="Candidate name"
                value={candidateName}
                onChange={(e) => setCandidateName(e.target.value)}
                disabled={isPending}
                className="bg-secondary border-border"
              />
              <Button type="submit" disabled={isPending || !candidateName.trim()}>
                {isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Plus className="h-4 w-4" />
                )}
              </Button>
            </form>

            <div className="space-y-2">
              <h4 className="text-sm font-medium text-muted-foreground">
                Current Candidates ({candidates.length})
              </h4>
              {candidates.length === 0 ? (
                <p className="text-sm text-muted-foreground py-4 text-center">
                  No candidates added yet
                </p>
              ) : (
                <div className="grid gap-2">
                  {candidates.map((candidate, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 rounded-lg bg-secondary border border-border"
                    >
                      <span className="font-medium">{candidate.name}</span>
                      <Badge variant="outline">
                        {Number(candidate.voteCount)} votes
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </TabsContent>

          {/* Voters Tab */}
          <TabsContent value="voters" className="space-y-6 mt-4">
            {/* Single voter */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Add Single Voter</label>
              <form onSubmit={handleAddSingleVoter} className="flex gap-2">
                <Input
                  placeholder="0x..."
                  value={singleVoter}
                  onChange={(e) => setSingleVoter(e.target.value)}
                  disabled={isPending}
                  className="bg-secondary border-border font-mono text-sm"
                />
                <Button type="submit" disabled={isPending || !singleVoter.trim()}>
                  {isPending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <UserPlus className="h-4 w-4" />
                  )}
                </Button>
              </form>
            </div>

            {/* Bulk voters */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Add Multiple Voters</label>
              <form onSubmit={handleAddBulkVoters} className="space-y-2">
                <textarea
                  placeholder="Enter addresses separated by commas or new lines..."
                  value={bulkVoters}
                  onChange={(e) => setBulkVoters(e.target.value)}
                  disabled={isPending}
                  rows={4}
                  className="w-full p-3 rounded-lg bg-secondary border border-border font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring"
                />
                <Button
                  type="submit"
                  variant="outline"
                  disabled={isPending || !bulkVoters.trim()}
                  className="w-full"
                >
                  {isPending ? (
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  ) : (
                    <Users className="h-4 w-4 mr-2" />
                  )}
                  Add Multiple Voters
                </Button>
              </form>
            </div>

            {/* Voter list */}
            <div className="space-y-2">
              <h4 className="text-sm font-medium text-muted-foreground">
                Eligible Voters ({voters.length})
              </h4>
              {voters.length === 0 ? (
                <p className="text-sm text-muted-foreground py-4 text-center">
                  No voters added yet
                </p>
              ) : (
                <div className="max-h-48 overflow-y-auto space-y-1">
                  {voters.map((voter, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-2 rounded bg-secondary border border-border"
                    >
                      <code className="text-xs font-mono truncate">{voter}</code>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </TabsContent>

          {/* Results Tab */}
          <TabsContent value="results" className="mt-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Total Votes Cast</span>
                <Badge variant="outline">{totalVotes}</Badge>
              </div>

              {candidates.length === 0 ? (
                <p className="text-sm text-muted-foreground py-8 text-center">
                  Add candidates to see voting results
                </p>
              ) : (
                <div className="space-y-3">
                  {candidates
                    .slice()
                    .sort((a, b) => Number(b.voteCount) - Number(a.voteCount))
                    .map((candidate, index) => {
                      const percentage = totalVotes > 0 
                        ? (Number(candidate.voteCount) / totalVotes) * 100 
                        : 0;
                      
                      return (
                        <div key={index} className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="font-medium">{candidate.name}</span>
                            <span className="text-muted-foreground">
                              {Number(candidate.voteCount)} ({percentage.toFixed(1)}%)
                            </span>
                          </div>
                          <div className="h-2 rounded-full bg-secondary overflow-hidden">
                            <div
                              className="h-full bg-election-green transition-all duration-500"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
