/**
 * Network Configuration System
 * Centralized configuration for all supported blockchain networks
 */

export type NetworkName = 'local' | 'sepolia' | 'mainnet';

export interface NetworkConfig {
  name: string;
  displayName: string;
  chainId: number;
  rpcUrl: string;
  blockExplorerUrl: string;
  electionFactoryAddress: string;
  nativeCurrency: {
    name: string;
    symbol: string;
    decimals: number;
  };
}

export const networks: Record<NetworkName, NetworkConfig> = {
  local: {
    name: 'local',
    displayName: 'Local Network',
    chainId: 31337,
    rpcUrl: 'http://127.0.0.1:8545',
    blockExplorerUrl: '',
    electionFactoryAddress: '0x5FbDB2315678afecb367f032d93F642f64180aa3',
    nativeCurrency: {
      name: 'Ether',
      symbol: 'ETH',
      decimals: 18,
    },
  },
  sepolia: {
    name: 'sepolia',
    displayName: 'Sepolia Testnet',
    chainId: 11155111,
    rpcUrl: 'https://rpc.sepolia.org',
    blockExplorerUrl: 'https://sepolia.etherscan.io',
    electionFactoryAddress: '0x0000000000000000000000000000000000000000', // Deploy and update
    nativeCurrency: {
      name: 'Sepolia Ether',
      symbol: 'SEP',
      decimals: 18,
    },
  },
  mainnet: {
    name: 'mainnet',
    displayName: 'Ethereum Mainnet',
    chainId: 1,
    rpcUrl: 'https://eth.llamarpc.com',
    blockExplorerUrl: 'https://etherscan.io',
    electionFactoryAddress: '0x0000000000000000000000000000000000000000', // Deploy and update
    nativeCurrency: {
      name: 'Ether',
      symbol: 'ETH',
      decimals: 18,
    },
  },
};

/**
 * Get the active network based on environment variable
 * Defaults to 'local' if not specified
 */
export function getActiveNetwork(): NetworkConfig {
  const networkName = (import.meta.env.VITE_NETWORK as NetworkName) || 'local';
  return networks[networkName] || networks.local;
}

/**
 * Get network config by chain ID
 */
export function getNetworkByChainId(chainId: number): NetworkConfig | undefined {
  return Object.values(networks).find((network) => network.chainId === chainId);
}

/**
 * Check if a chain ID is supported
 */
export function isSupportedChainId(chainId: number): boolean {
  return Object.values(networks).some((network) => network.chainId === chainId);
}

/**
 * Get block explorer URL for a transaction
 */
export function getTransactionUrl(txHash: string, chainId: number): string {
  const network = getNetworkByChainId(chainId);
  if (!network?.blockExplorerUrl) return '';
  return `${network.blockExplorerUrl}/tx/${txHash}`;
}

/**
 * Get block explorer URL for an address
 */
export function getAddressUrl(address: string, chainId: number): string {
  const network = getNetworkByChainId(chainId);
  if (!network?.blockExplorerUrl) return '';
  return `${network.blockExplorerUrl}/address/${address}`;
}

export const activeNetwork = getActiveNetwork();
