/**
 * Election Page
 * Dynamic page for viewing and interacting with a specific election
 */

import { useParams, Link } from 'react-router-dom';
import { Header } from '@/components/Header';
import { NetworkWarning } from '@/components/NetworkWarning';
import { ElectionInfo } from '@/components/ElectionInfo';
import { AdminPanel } from '@/components/AdminPanel';
import { VoterPanel } from '@/components/VoterPanel';
import { useElection } from '@/hooks/useElection';
import { useNetworkValidation } from '@/hooks/useNetworkValidation';
import { isAddress } from 'viem';
import { Loader2, AlertCircle, ArrowLeft, Wallet } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ConnectButton } from '@rainbow-me/rainbowkit';

const ElectionPage = () => {
  const { electionAddress } = useParams<{ electionAddress: string }>();
  const { isConnected, isCorrectNetwork } = useNetworkValidation();

  // Validate address format
  const isValidAddress = electionAddress && isAddress(electionAddress);

  const {
    election,
    isLoading,
    error,
    addCandidate,
    addVoter,
    addVoters,
    vote,
    isPending,
  } = useElection(isValidAddress ? electionAddress : '0x0000000000000000000000000000000000000000');

  // Invalid address
  if (!isValidAddress) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container py-16">
          <Card className="max-w-md mx-auto border-border bg-card">
            <CardContent className="pt-6">
              <div className="text-center py-8">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-destructive/20">
                  <AlertCircle className="h-8 w-8 text-destructive" />
                </div>
                <h2 className="text-xl font-semibold mb-2">Invalid Address</h2>
                <p className="text-muted-foreground mb-6">
                  The election address provided is not valid.
                </p>
                <Link to="/">
                  <Button variant="outline">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Home
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    );
  }

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <NetworkWarning />
        <main className="container py-16">
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="h-10 w-10 animate-spin text-muted-foreground mb-4" />
            <p className="text-muted-foreground">Loading election data...</p>
          </div>
        </main>
      </div>
    );
  }

  // Error state
  if (error || !election) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <NetworkWarning />
        <main className="container py-16">
          <Card className="max-w-md mx-auto border-border bg-card">
            <CardContent className="pt-6">
              <div className="text-center py-8">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-destructive/20">
                  <AlertCircle className="h-8 w-8 text-destructive" />
                </div>
                <h2 className="text-xl font-semibold mb-2">Election Not Found</h2>
                <p className="text-muted-foreground mb-6">
                  {error || 'Unable to load election data. Please check the address and try again.'}
                </p>
                <Link to="/">
                  <Button variant="outline">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Home
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    );
  }

  // Not connected state
  if (!isConnected) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container py-16">
          <div className="max-w-2xl mx-auto space-y-6">
            <ElectionInfo
              name={election.name}
              address={electionAddress}
              admin={election.admin}
              candidateCount={election.candidates.length}
              voterCount={election.voters.length}
              isAdmin={false}
              isVoter={false}
            />

            <Card className="border-border bg-card">
              <CardContent className="pt-6">
                <div className="text-center py-8">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
                    <Wallet className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h2 className="text-xl font-semibold mb-2">Connect Your Wallet</h2>
                  <p className="text-muted-foreground mb-6">
                    Connect your wallet to participate in this election
                  </p>
                  <div className="flex justify-center">
                    <ConnectButton />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    );
  }

  // Wrong network state
  if (!isCorrectNetwork) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <NetworkWarning />
        <main className="container py-16">
          <div className="max-w-2xl mx-auto space-y-6">
            <ElectionInfo
              name={election.name}
              address={electionAddress}
              admin={election.admin}
              candidateCount={election.candidates.length}
              voterCount={election.voters.length}
              isAdmin={election.isAdmin}
              isVoter={election.isVoter}
            />

            <Card className="border-border bg-card">
              <CardContent className="pt-6">
                <div className="text-center py-8">
                  <AlertCircle className="h-10 w-10 text-warning mx-auto mb-4" />
                  <h2 className="text-xl font-semibold mb-2">Wrong Network</h2>
                  <p className="text-muted-foreground">
                    Please switch to the correct network to interact with this election.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    );
  }

  // Main election view
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <NetworkWarning />

      <main className="container py-8">
        {/* Back link */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <div className="max-w-2xl mx-auto space-y-6">
          {/* Election Info */}
          <ElectionInfo
            name={election.name}
            address={electionAddress}
            admin={election.admin}
            candidateCount={election.candidates.length}
            voterCount={election.voters.length}
            isAdmin={election.isAdmin}
            isVoter={election.isVoter}
          />

          {/* Admin Panel (only for admins) */}
          {election.isAdmin && (
            <AdminPanel
              candidates={election.candidates}
              voters={election.voters}
              onAddCandidate={addCandidate}
              onAddVoter={addVoter}
              onAddVoters={addVoters}
              isPending={isPending}
            />
          )}

          {/* Voter Panel (only for eligible voters) */}
          {election.isVoter && (
            <VoterPanel
              candidates={election.candidates}
              hasVoted={election.hasVoted}
              onVote={vote}
              isPending={isPending}
            />
          )}

          {/* Observer message (not admin and not voter) */}
          {!election.isAdmin && !election.isVoter && (
            <Card className="border-border bg-card">
              <CardContent className="pt-6">
                <div className="text-center py-8">
                  <p className="text-muted-foreground">
                    You are viewing this election as an observer.
                    <br />
                    Contact the election admin to become an eligible voter.
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
};

export default ElectionPage;
