/**
 * Network Warning Banner
 * Displayed when wallet is connected to wrong network
 */

import { useNetworkValidation } from '@/hooks/useNetworkValidation';
import { AlertTriangle } from 'lucide-react';
import { useSwitchChain } from 'wagmi';
import { Button } from '@/components/ui/button';
import { activeNetwork } from '@/config/networks';

export function NetworkWarning() {
  const { isConnected, isCorrectNetwork, networkName } = useNetworkValidation();
  const { switchChain, isPending } = useSwitchChain();

  if (!isConnected || isCorrectNetwork) {
    return null;
  }

  const handleSwitchNetwork = () => {
    switchChain?.({ chainId: activeNetwork.chainId });
  };

  return (
    <div className="w-full bg-warning/10 border-b border-warning/20">
      <div className="container flex items-center justify-between py-3">
        <div className="flex items-center gap-3">
          <AlertTriangle className="h-5 w-5 text-warning" />
          <div>
            <p className="text-sm font-medium text-warning">
              Wrong Network Connected
            </p>
            <p className="text-xs text-muted-foreground">
              Please switch to {networkName} to use this application
            </p>
          </div>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={handleSwitchNetwork}
          disabled={isPending}
          className="border-warning/50 text-warning hover:bg-warning/10"
        >
          {isPending ? 'Switching...' : `Switch to ${networkName}`}
        </Button>
      </div>
    </div>
  );
}
