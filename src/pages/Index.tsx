/**
 * Landing Page
 * Main entry point for creating elections
 */

import { Header } from '@/components/Header';
import { NetworkWarning } from '@/components/NetworkWarning';
import { CreateElectionForm } from '@/components/CreateElectionForm';
import { Vote, Shield, Users, Zap } from 'lucide-react';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <NetworkWarning />

      <main className="container py-16">
        {/* Hero section */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border mb-6">
            <Zap className="h-4 w-4 text-election-yellow" />
            <span className="text-sm font-medium">Decentralized & Transparent</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
            Create{' '}
            Elections
            <br />
            <span className="text-muted-foreground">on the Blockchain</span>
          </h1>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12">
            Deploy tamper-proof elections in seconds. Every vote is recorded on Ethereum,
            ensuring complete transparency and verifiability.
          </p>
        </div>

        {/* Create Election Form */}
        <div className="mb-20">
          <CreateElectionForm />
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="p-6 rounded-2xl bg-election-green animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <Shield className="h-8 w-8 text-election-green-foreground mb-4" />
            <h3 className="text-lg font-semibold text-election-green-foreground mb-2">
              Tamper-Proof
            </h3>
            <p className="text-sm text-election-green-foreground/80">
              Votes are immutably recorded on the blockchain. No one can alter or delete them.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-election-yellow animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <Vote className="h-8 w-8 text-election-yellow-foreground mb-4" />
            <h3 className="text-lg font-semibold text-election-yellow-foreground mb-2">
              Instant Results
            </h3>
            <p className="text-sm text-election-yellow-foreground/80">
              Watch votes come in real-time. Results are always up-to-date and verifiable.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-election-blue animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <Users className="h-8 w-8 text-election-blue-foreground mb-4" />
            <h3 className="text-lg font-semibold text-election-blue-foreground mb-2">
              Easy Sharing
            </h3>
            <p className="text-sm text-election-blue-foreground/80">
              Share your election via link or QR code. Voters connect their wallet and vote.
            </p>
          </div>
        </div>

        {/* Footer info */}
        <div className="text-center mt-20 text-sm text-muted-foreground">
          <p>
            Built on Ethereum • Powered by Smart Contracts • Fully Decentralized
          </p>
        </div>
      </main>
    </div>
  );
};

export default Index;
