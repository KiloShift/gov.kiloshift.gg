import { Connection, PublicKey, AccountInfo, EpochInfo } from "@solana/web3.js";
import {
  MOCK_EPOCH_INFO,
  USE_MOCK_DATA,
} from "./mock-data";

/**
 * Mock RPC functions that return static data instead of making actual RPC calls
 * Use when NEXT_PUBLIC_USE_MOCK_DATA=true
 */

export async function mockGetAccountInfo(
  connection: Connection,
  pubkey: PublicKey
): Promise<AccountInfo<Buffer> | null> {
  if (!USE_MOCK_DATA) {
    return connection.getAccountInfo(pubkey);
  }

  // Return null to simulate account doesn't exist (not claimed)
  // In real scenario, you'd return account data if needed
  return null;
}

export async function mockGetMultipleAccountsInfo(
  connection: Connection,
  pubkeys: PublicKey[]
): Promise<(AccountInfo<Buffer> | null)[]> {
  if (!USE_MOCK_DATA) {
    return connection.getMultipleAccountsInfo(pubkeys);
  }

  // Return mock data based on account type
  // This is a simplified mock - in production you'd decode actual account data
  return pubkeys.map(() => null);
}

export async function mockGetEpochInfo(connection: Connection): Promise<EpochInfo> {
  if (!USE_MOCK_DATA) {
    return connection.getEpochInfo();
  }

  return MOCK_EPOCH_INFO as EpochInfo;
}

export async function mockGetLatestBlockhash(connection: Connection) {
  if (!USE_MOCK_DATA) {
    return connection.getLatestBlockhash();
  }

  // Return mock blockhash
  return {
    blockhash: "11111111111111111111111111111111",
    lastValidBlockHeight: 100000000,
  };
}

export async function mockSimulateTransaction(
  connection: Connection,
  transaction: any
) {
  if (!USE_MOCK_DATA) {
    return connection.simulateTransaction(transaction);
  }

  // Return successful simulation
  return {
    value: {
      err: null,
      logs: [],
      accounts: [],
      unitsConsumed: 0,
      returnData: null,
    },
    context: {
      slot: 0,
      apiVersion: "1.0.0",
    },
  };
}

