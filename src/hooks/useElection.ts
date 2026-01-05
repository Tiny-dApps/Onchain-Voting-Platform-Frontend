/**
 * Hook for interacting with an Election contract
 */

import { useState, useCallback, useEffect } from 'react';
import { useAccount, useReadContract, useWriteContract } from 'wagmi';
import { ELECTION_ABI, Candidate } from '@/config/contracts';

function isValidAddress(address: string): boolean {
  return /^0x[a-fA-F0-9]{40}$/.test(address);
}

interface ElectionState {
  name: string;
  admin: string;
  candidates: Candidate[];
  voters: string[];
  isAdmin: boolean;
  isVoter: boolean;
  hasVoted: boolean;
}

export function useElection(electionAddress: string) {
  const [error, setError] = useState<string | null>(null);
  const { address: userAddress } = useAccount();
  const contractAddress = electionAddress as `0x${string}`;
  const validAddress = isValidAddress(electionAddress);

  const { writeContractAsync, isPending: isWritePending } = useWriteContract();

  const { data: electionName, isLoading: nameLoading, refetch: refetchName } = useReadContract({
    address: contractAddress,
    abi: ELECTION_ABI,
    functionName: 'electionName',
    query: { enabled: validAddress },
  });

  const { data: admin, refetch: refetchAdmin } = useReadContract({
    address: contractAddress,
    abi: ELECTION_ABI,
    functionName: 'admin',
    query: { enabled: validAddress },
  });

  const { data: candidates, refetch: refetchCandidates } = useReadContract({
    address: contractAddress,
    abi: ELECTION_ABI,
    functionName: 'viewResults',
    query: { enabled: validAddress },
  });

  const { data: voters, refetch: refetchVoters } = useReadContract({
    address: contractAddress,
    abi: ELECTION_ABI,
    functionName: 'viewEligibleVoters',
    query: { enabled: validAddress },
  });

  const { data: isAdmin, refetch: refetchIsAdmin } = useReadContract({
    address: contractAddress,
    abi: ELECTION_ABI,
    functionName: 'isAdmin',
    args: userAddress ? [userAddress] : undefined,
    query: { enabled: validAddress && !!userAddress },
  });

  const { data: isVoter, refetch: refetchIsVoter } = useReadContract({
    address: contractAddress,
    abi: ELECTION_ABI,
    functionName: 'isVoter',
    args: userAddress ? [userAddress] : undefined,
    query: { enabled: validAddress && !!userAddress },
  });

  const { data: hasVoted, refetch: refetchHasVoted } = useReadContract({
    address: contractAddress,
    abi: ELECTION_ABI,
    functionName: 'hasVoted',
    args: userAddress ? [userAddress] : undefined,
    query: { enabled: validAddress && !!userAddress },
  });

  const isLoading = nameLoading;

  const election: ElectionState | null = !validAddress || isLoading ? null : {
    name: (electionName as string) || '',
    admin: (admin as string) || '',
    candidates: ((candidates as any[]) || []).map((c: any) => ({ name: c.name, voteCount: c.voteCount })),
    voters: (voters as string[]) || [],
    isAdmin: Boolean(isAdmin),
    isVoter: Boolean(isVoter),
    hasVoted: Boolean(hasVoted),
  };

  const refetch = useCallback(() => {
    refetchName(); refetchAdmin(); refetchCandidates(); refetchVoters();
    refetchIsAdmin(); refetchIsVoter(); refetchHasVoted();
  }, [refetchName, refetchAdmin, refetchCandidates, refetchVoters, refetchIsAdmin, refetchIsVoter, refetchHasVoted]);

  const addCandidate = useCallback(async (name: string): Promise<boolean> => {
    if (!userAddress || !name.trim()) { setError('Invalid input'); return false; }
    setError(null);
    try {
      await (writeContractAsync as any)({ address: contractAddress, abi: ELECTION_ABI, functionName: 'addCandidate', args: [name.trim()] });
      setTimeout(refetch, 1000);
      return true;
    } catch (err: any) { setError(err.shortMessage || 'Failed'); return false; }
  }, [userAddress, contractAddress, writeContractAsync, refetch]);

  const addVoter = useCallback(async (address: string): Promise<boolean> => {
    if (!userAddress || !isValidAddress(address)) { setError('Invalid input'); return false; }
    setError(null);
    try {
      await (writeContractAsync as any)({ address: contractAddress, abi: ELECTION_ABI, functionName: 'addEligibleAddressForVote', args: [address] });
      setTimeout(refetch, 1000);
      return true;
    } catch (err: any) { setError(err.shortMessage || 'Failed'); return false; }
  }, [userAddress, contractAddress, writeContractAsync, refetch]);

  const addVoters = useCallback(async (addresses: string[]): Promise<boolean> => {
    const valid = addresses.filter(isValidAddress);
    if (!userAddress || !valid.length) { setError('Invalid input'); return false; }
    setError(null);
    try {
      await (writeContractAsync as any)({ address: contractAddress, abi: ELECTION_ABI, functionName: 'addVoters', args: [valid] });
      setTimeout(refetch, 1000);
      return true;
    } catch (err: any) { setError(err.shortMessage || 'Failed'); return false; }
  }, [userAddress, contractAddress, writeContractAsync, refetch]);

  const vote = useCallback(async (candidateIndex: number): Promise<boolean> => {
    if (!userAddress) { setError('Not connected'); return false; }
    setError(null);
    try {
      await (writeContractAsync as any)({ address: contractAddress, abi: ELECTION_ABI, functionName: 'vote', args: [BigInt(candidateIndex)] });
      setTimeout(refetch, 1000);
      return true;
    } catch (err: any) { setError(err.shortMessage || 'Failed'); return false; }
  }, [userAddress, contractAddress, writeContractAsync, refetch]);

  return { election, isLoading, error, refetch, addCandidate, addVoter, addVoters, vote, isPending: isWritePending };
}
