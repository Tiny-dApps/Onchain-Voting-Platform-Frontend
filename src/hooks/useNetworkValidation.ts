/**
 * Hook for network validation
 * Ensures wallet is connected to the correct network
 */

import { useAccount, useChainId } from 'wagmi';
import { activeNetwork, isSupportedChainId } from '@/config/networks';

interface UseNetworkValidationReturn {
  isConnected: boolean;
  isCorrectNetwork: boolean;
  currentChainId: number | undefined;
  expectedChainId: number;
  networkName: string;
  walletAddress: string | undefined;
}

export function useNetworkValidation(): UseNetworkValidationReturn {
  const { address, isConnected } = useAccount();
  const chainId = useChainId();

  const isCorrectNetwork = isConnected && chainId === activeNetwork.chainId;
  const isSupportedNetwork = chainId ? isSupportedChainId(chainId) : false;

  return {
    isConnected,
    isCorrectNetwork: isCorrectNetwork && isSupportedNetwork,
    currentChainId: chainId,
    expectedChainId: activeNetwork.chainId,
    networkName: activeNetwork.displayName,
    walletAddress: address,
  };
}
