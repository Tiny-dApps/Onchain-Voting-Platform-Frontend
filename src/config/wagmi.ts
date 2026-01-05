/**
 * Wagmi and RainbowKit Configuration
 */

import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { mainnet, sepolia, hardhat } from 'wagmi/chains';
import { http } from 'wagmi';

// Define custom chain for local development
const localChain = {
  ...hardhat,
  id: 31337,
  name: 'Local Network',
  rpcUrls: {
    default: { http: ['http://127.0.0.1:8545'] },
  },
};

export const config = getDefaultConfig({
  appName: 'Decentralized Elections',
  projectId: '3a8170812b534d0ff9d794f19a901d64', // Demo WalletConnect project ID
  chains: [localChain, sepolia, mainnet],
  transports: {
    [localChain.id]: http('http://127.0.0.1:8545'),
    [sepolia.id]: http(),
    [mainnet.id]: http(),
  },
});

export { localChain };
