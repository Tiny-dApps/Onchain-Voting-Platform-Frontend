/**
 * Hook for interacting with the ElectionFactory contract
 */

import { useState, useCallback } from 'react';
import { useAccount, useWriteContract, usePublicClient } from 'wagmi';
import { parseEventLogs } from 'viem';
import { ELECTION_FACTORY_ABI } from '@/config/contracts';
import { activeNetwork } from '@/config/networks';

export function useElectionFactory() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const { address, isConnected } = useAccount();
  const publicClient = usePublicClient();
  const { writeContractAsync } = useWriteContract();

  const createElection = useCallback(async (name: string): Promise<string | null> => {
    if (!address || !isConnected) { setError('Wallet not connected'); return null; }
    if (!name.trim()) { setError('Election name is required'); return null; }

    setIsLoading(true);
    setError(null);

    try {
      const factoryAddress = activeNetwork.electionFactoryAddress as `0x${string}`;
      const hash = await (writeContractAsync as any)({
        address: factoryAddress,
        abi: ELECTION_FACTORY_ABI,
        functionName: 'createElection',
        args: [name.trim()],
      });

      const receipt = await publicClient?.waitForTransactionReceipt({ hash });
      if (!receipt) { setError('Failed to get receipt'); return null; }

      const logs = parseEventLogs({ abi: ELECTION_FACTORY_ABI, logs: receipt.logs, eventName: 'ElectionCreated' });
      if (logs.length > 0) return logs[0].args.electionAddress;

      setError('Failed to parse event');
      return null;
    } catch (err: any) {
      setError(err.shortMessage || err.message || 'Failed to create election');
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [address, isConnected, writeContractAsync, publicClient]);

  return { createElection, isLoading, error };
}
