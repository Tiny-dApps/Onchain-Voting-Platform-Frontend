/**
 * Header Component
 * Displays navigation, network status, and wallet connection
 */

import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useNetworkValidation } from '@/hooks/useNetworkValidation';
import { Link } from 'react-router-dom';
import { Vote, AlertTriangle } from 'lucide-react';
import { getActiveNetwork } from '@/config/networks';


export function Header() {
  const { isConnected, isCorrectNetwork, networkName } = useNetworkValidation();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <span className="text-lg font-semibold break-words max-w-[140px] sm:max-w-none">
            Decentralized Elections
          </span>
        </Link>

        {/* Right side: Network status + Wallet */}
        <div className="flex items-center gap-4">
          {/* Network indicator */}
          {isConnected && (
            <div className={`network-indicator ${isCorrectNetwork ? 'border-election-green/30' : 'border-warning/50'}`}>
              {isCorrectNetwork ? (
                <>
                  <span className="h-2 w-2 rounded-full bg-election-green animate-pulse-soft" />
                  <span>{networkName}</span>
                </>
              ) : (
                <>
                  <AlertTriangle className="h-3.5 w-3.5 text-warning" />
                  <span className="text-warning">Wrong Network</span>
                </>
              )}
            </div>
          )}

          {/* RainbowKit Connect Button */}
          <ConnectButton 
            showBalance={false}
            chainStatus="none"
            accountStatus={{
              smallScreen: 'avatar',
              largeScreen: 'full',
            }}
          />
        </div>
      </div>
    </header>
  );
}
