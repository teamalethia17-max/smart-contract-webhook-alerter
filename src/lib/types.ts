export type ChainId = 1 | 137 | 42161 | 10 | 8453;

export interface MonitoredContract {
  id: string;
  address: string;
  name: string;
  chainId: ChainId;
  events: string[];
  createdAt: string;
  active: boolean;
}

export interface WebhookEndpoint {
  id: string;
  name: string;
  url: string;
  secret: string;
  events: string[];
  createdAt: string;
  lastTriggered?: string;
  successCount: number;
  failCount: number;
}

export interface SettlementAlert {
  id: string;
  name: string;
  contractId: string;
  condition: "large_transfer" | "liquidation" | "custom_event" | "threshold";
  threshold?: number;
  eventSignature?: string;
  channels: ("email" | "discord" | "slack" | "webhook")[];
  active: boolean;
  createdAt: string;
}

export interface ChainEvent {
  id: string;
  txHash: string;
  blockNumber: number;
  contractAddress: string;
  eventName: string;
  from?: string;
  to?: string;
  value?: string;
  timestamp: string;
  chainId: ChainId;
  isSettlement?: boolean;
  alertTriggered?: boolean;
}

export const CHAIN_NAMES: Record<ChainId, string> = {
  1: "Ethereum",
  137: "Polygon",
  42161: "Arbitrum",
  10: "Optimism",
  8453: "Base",
};

export const SAMPLE_CONTRACTS: MonitoredContract[] = [
  {
    id: "1",
    address: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
    name: "USDC",
    chainId: 1,
    events: ["Transfer", "Approval"],
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    active: true,
  },
  {
    id: "2",
    address: "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2",
    name: "WETH",
    chainId: 1,
    events: ["Transfer", "Deposit", "Withdrawal"],
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    active: true,
  },
  {
    id: "3",
    address: "0x7Fc66500c84A76Ad7e9c93437bFc5Ac33E2DDaE9",
    name: "AAVE",
    chainId: 1,
    events: ["Transfer", "Approval"],
    createdAt: new Date(Date.now() - 86400000 * 1).toISOString(),
    active: true,
  },
];

export const SAMPLE_EVENTS: ChainEvent[] = [
  {
    id: "e1",
    txHash: "0x8f3a2b1c9d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a",
    blockNumber: 21234567,
    contractAddress: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
    eventName: "Transfer",
    from: "0x1111111111111111111111111111111111111111",
    to: "0x2222222222222222222222222222222222222222",
    value: "2500000.00",
    timestamp: new Date(Date.now() - 120000).toISOString(),
    chainId: 1,
    isSettlement: true,
    alertTriggered: true,
  },
  {
    id: "e2",
    txHash: "0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b",
    blockNumber: 21234560,
    contractAddress: "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2",
    eventName: "Deposit",
    to: "0x3333333333333333333333333333333333333333",
    value: "42.5",
    timestamp: new Date(Date.now() - 300000).toISOString(),
    chainId: 1,
  },
  {
    id: "e3",
    txHash: "0x9f8e7d6c5b4a3928170615243b2a1908f7e6d5c4b3a291807f6e5d4c3b2a1908",
    blockNumber: 21234550,
    contractAddress: "0x7Fc66500c84A76Ad7e9c93437bFc5Ac33E2DDaE9",
    eventName: "Transfer",
    from: "0x4444444444444444444444444444444444444444",
    to: "0x5555555555555555555555555555555555555555",
    value: "15000",
    timestamp: new Date(Date.now() - 600000).toISOString(),
    chainId: 1,
    isSettlement: true,
  },
];
