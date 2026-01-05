/**
 * Create Election Form Component
 * Handles election creation and displays QR code after success
 */

import { useState } from 'react';
import { useElectionFactory } from '@/hooks/useElectionFactory';
import { useNetworkValidation } from '@/hooks/useNetworkValidation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { QRCodeSVG } from 'qrcode.react';
import { Loader2, Copy, Check, ExternalLink, QrCode, Plus } from 'lucide-react';
import { toast } from 'sonner';

export function CreateElectionForm() {
  const [electionName, setElectionName] = useState('');
  const [createdElection, setCreatedElection] = useState<{
    address: string;
    url: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const { createElection, isLoading, error } = useElectionFactory();
  const { isConnected, isCorrectNetwork } = useNetworkValidation();

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!electionName.trim()) {
      toast.error('Please enter an election name');
      return;
    }

    const address = await createElection(electionName);
    
    if (address) {
      const url = `${window.location.origin}/e/${address}`;
      setCreatedElection({ address, url });
      setElectionName('');
      toast.success('Election created successfully!');
    } else if (error) {
      toast.error(error);
    }
  };

  const handleCopyUrl = async () => {
    if (createdElection) {
      await navigator.clipboard.writeText(createdElection.url);
      setCopied(true);
      toast.success('Link copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleCreateAnother = () => {
    setCreatedElection(null);
    setElectionName('');
  };

  const isDisabled = !isConnected || !isCorrectNetwork || isLoading;

  // Show success state with QR code
  if (createdElection) {
    return (
      <Card className="w-full max-w-md mx-auto border-border bg-card animate-fade-in">
        <CardHeader className="text-center pb-4">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-election-green">
            <Check className="h-6 w-6 text-election-green-foreground" />
          </div>
          <CardTitle className="text-xl">Election Created!</CardTitle>
          <CardDescription>
            Share this link with participants to access the election
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* QR Code */}
          <div className="flex flex-col items-center gap-4">
            <div className="p-4 bg-white rounded-xl">
              <QRCodeSVG
                value={createdElection.url}
                size={180}
                level="M"
                includeMargin={false}
              />
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <QrCode className="h-4 w-4" />
              <span>Scan to access election</span>
            </div>
          </div>

          {/* URL Display */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Election URL</label>
            <div className="flex gap-2">
              <Input
                value={createdElection.url}
                readOnly
                className="bg-secondary border-border text-sm font-mono"
              />
              <Button
                variant="outline"
                size="icon"
                onClick={handleCopyUrl}
                className="shrink-0"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-election-green" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>

          {/* Contract Address */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Contract Address</label>
            <div className="flex items-center gap-2 p-3 rounded-lg bg-secondary border border-border">
              <code className="text-xs font-mono text-foreground/80 truncate flex-1">
                {createdElection.address}
              </code>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <Button
              variant="outline"
              className="flex-1"
              onClick={handleCreateAnother}
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Another
            </Button>
            <Button
              className="flex-1"
              onClick={() => window.open(createdElection.url, '_blank')}
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              Open Election
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Create form
  return (
    <Card className="w-full max-w-md mx-auto border-border bg-card">
      <CardHeader>
        <CardTitle>Create New Election</CardTitle>
        <CardDescription>
          Deploy a new election smart contract to the blockchain
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleCreate} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="electionName" className="text-sm font-medium">
              Election Name
            </label>
            <Input
              id="electionName"
              type="text"
              placeholder="e.g., Board of Directors 2025"
              value={electionName}
              onChange={(e) => setElectionName(e.target.value)}
              disabled={isDisabled}
              className="bg-secondary border-border"
            />
          </div>

          {!isConnected && (
            <p className="text-sm text-muted-foreground">
              Connect your wallet to create an election
            </p>
          )}

          {isConnected && !isCorrectNetwork && (
            <p className="text-sm text-warning">
              Switch to the correct network to create an election
            </p>
          )}

          <Button
            type="submit"
            className="w-full"
            disabled={isDisabled || !electionName.trim()}
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Creating Election...
              </>
            ) : (
              <>
                <Plus className="h-4 w-4 mr-2" />
                Create Election
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
