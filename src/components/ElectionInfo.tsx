/**
 * Election Info Component
 * Displays election details and share options
 */

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { QRCodeSVG } from 'qrcode.react';
import { Copy, Check, QrCode, Users, Vote, ExternalLink } from 'lucide-react';
import { toast } from 'sonner';
import { getAddressUrl } from '@/config/networks';
import { useChainId } from 'wagmi';

interface ElectionInfoProps {
  name: string;
  address: string;
  admin: string;
  candidateCount: number;
  voterCount: number;
  isAdmin: boolean;
  isVoter: boolean;
}

export function ElectionInfo({
  name,
  address,
  admin,
  candidateCount,
  voterCount,
  isAdmin,
  isVoter,
}: ElectionInfoProps) {
  const [showQR, setShowQR] = useState(false);
  const [copied, setCopied] = useState(false);
  const chainId = useChainId();

  const electionUrl = `${window.location.origin}/e/${address}`;
  const explorerUrl = getAddressUrl(address, chainId);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(electionUrl);
    setCopied(true);
    toast.success('Link copied!');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card className="border-border bg-card overflow-hidden">
      <CardContent className="p-0">
        {/* Header with name */}
        <div className="p-6 border-b border-border">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold mb-2">{name}</h1>
              <div className="flex items-center gap-2 flex-wrap">
                {isAdmin && (
                  <Badge className="bg-election-yellow text-election-yellow-foreground">
                    Admin
                  </Badge>
                )}
                {isVoter && (
                  <Badge className="bg-election-blue text-election-blue-foreground">
                    Eligible Voter
                  </Badge>
                )}
                {!isAdmin && !isVoter && (
                  <Badge variant="outline">Observer</Badge>
                )}
              </div>
            </div>

            {/* Share actions */}
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setShowQR(!showQR)}
                className={showQR ? 'bg-secondary' : ''}
              >
                <QrCode className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={handleCopy}
              >
                {copied ? (
                  <Check className="h-4 w-4 text-election-green" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>
        </div>

        {/* QR Code (collapsible) */}
        {showQR && (
          <div className="p-6 border-b border-border bg-secondary/50 animate-fade-in">
            <div className="flex flex-col items-center gap-4">
              <div className="p-3 bg-white rounded-xl">
                <QRCodeSVG
                  value={electionUrl}
                  size={160}
                  level="M"
                  includeMargin={false}
                />
              </div>
              <p className="text-sm text-muted-foreground">
                Scan to access this election
              </p>
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-2 divide-x divide-border border-b border-border">
          <div className="p-4 text-center">
            <div className="flex items-center justify-center gap-2 text-muted-foreground mb-1">
              <Vote className="h-4 w-4" />
              <span className="text-sm">Candidates</span>
            </div>
            <span className="text-2xl font-bold">{candidateCount}</span>
          </div>
          <div className="p-4 text-center">
            <div className="flex items-center justify-center gap-2 text-muted-foreground mb-1">
              <Users className="h-4 w-4" />
              <span className="text-sm">Voters</span>
            </div>
            <span className="text-2xl font-bold">{voterCount}</span>
          </div>
        </div>

        {/* Contract info */}
        <div className="p-4 space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Contract</span>
            <div className="flex items-center gap-2">
              <code className="text-xs font-mono bg-secondary px-2 py-1 rounded">
                {address.slice(0, 6)}...{address.slice(-4)}
              </code>
              {explorerUrl && (
                <a
                  href={explorerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Admin</span>
            <code className="text-xs font-mono bg-secondary px-2 py-1 rounded">
              {admin.slice(0, 6)}...{admin.slice(-4)}
            </code>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
