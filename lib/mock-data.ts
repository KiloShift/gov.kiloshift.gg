import { VoteResults, UserVotingPower } from "./vote-results";
import { LAMPORTS_PER_SOL } from "./constants";

/**
 * Mock data for development/demo purposes
 * Replaces RPC calls when USE_MOCK_DATA environment variable is set
 */

// Mock vote results - realistic data for SIMD-326
export const MOCK_VOTE_RESULTS: VoteResults = {
  yesVotes: BigInt(450000000000000), // 450M tokens voted YES
  noVotes: BigInt(80000000000000), // 80M tokens voted NO
  abstainVotes: BigInt(20000000000000), // 20M tokens abstained
  totalVotes: BigInt(550000000000000), // 550M total voted
  totalSupply: BigInt(1000000000000000), // 1B total supply
  totalClaimed: BigInt(850000000000000), // 850M claimed
  distributorBalance: BigInt(150000000000000), // 150M remaining
  participationRate: 55.0, // 55% participation
  claimRate: 85.0, // 85% claimed
  lastUpdated: Date.now(),
};

// Mock epoch info - simulate current epoch around voting period
export const MOCK_EPOCH_INFO = {
  epoch: 841, // Between VOTING_START_EPOCH (840) and VOTING_END_EPOCH (842)
  absoluteSlot: 365280000, // Approximate slot
  slotIndex: 216000, // Middle of epoch
  slotsInEpoch: 432000, // BLOCKS_PER_EPOCH
};

// Mock claim status - assumes user hasn't claimed yet (can be overridden)
export const MOCK_CLAIM_STATUS = false;

// Mock user token balance - can be set based on user allocation
export const getMockUserTokenBalance = (userAllocation?: bigint): bigint => {
  // If user has allocation, return claimed amount (80% of allocation)
  if (userAllocation) {
    return BigInt(Math.floor(Number(userAllocation) * 0.8));
  }
  // Default mock balance
  return BigInt(50000000000); // 50 tokens
};

// Mock user voting power - calculate from allocation
export const getMockUserVotingPower = (
  userAllocation: bigint,
  totalSupply: bigint
): UserVotingPower => {
  if (totalSupply === BigInt(0)) {
    return {
      userAllocation,
      votingPowerPercentage: 0,
      isSignificantVoter: false,
    };
  }

  const percentage =
    Number((userAllocation * BigInt(1000000)) / totalSupply) / 10000;
  const isSignificantVoter = percentage >= 0.1;

  return {
    userAllocation,
    votingPowerPercentage: percentage,
    isSignificantVoter,
  };
};

// Check if mock mode is enabled
// Default to true to prevent RPC 403 errors (set to "false" to disable)
export const USE_MOCK_DATA = process.env.NEXT_PUBLIC_USE_MOCK_DATA !== "false";

