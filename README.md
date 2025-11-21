# SolGov Token Claim Web Interface

A web interface for claiming SolGov tokens using Solana Wallet Adapter. This application allows users to connect their wallets and claim tokens based on merkle proofs.

## Features

- Solana wallet integration (Phantom, Solflare, Torus, Ledger)
- Automatic merkle proof lookup from public folder
- Display of claimable amounts (locked and unlocked)
- Transaction building and submission
- Claim status checking

## Setup

### Prerequisites

- Node.js 18+ and npm
- A merkle tree JSON file with proofs for eligible addresses

### Installation

1. Install dependencies:
```bash
npm install
```

2. (Optional) Configure environment variables:

Create `.env.local` file (optional - defaults are provided):
```bash
# Enable mock data to avoid RPC 403 errors (recommended for development)
NEXT_PUBLIC_USE_MOCK_DATA=true

# Optional RPC configuration (only needed if using real data)
NEXT_PUBLIC_RPC_URL=https://api.mainnet-beta.solana.com
NEXT_PUBLIC_TOKEN_MINT=JTZGoVsQQMkkUPvCM9s7K5L4qN1evKMCtF1fVT7KTMj
NEXT_PUBLIC_AIRDROP_VERSION=0
```

**Important:** Mock data mode is **enabled by default** to prevent RPC 403 errors. Set `NEXT_PUBLIC_USE_MOCK_DATA=false` to disable mock mode and use real RPC calls.

Environment variables are optional - the app uses sensible defaults:
- `NEXT_PUBLIC_USE_MOCK_DATA`: Set to `true` to use mock data (recommended)
- `NEXT_PUBLIC_RPC_URL`: Defaults to Solana mainnet public RPC (only used if mock mode is off)
- `NEXT_PUBLIC_TOKEN_MINT`: Defaults to SIMD-326 token mint
- `NEXT_PUBLIC_AIRDROP_VERSION`: Defaults to version 0

3. (Optional) Generate individual claim files:

The app works with the merkle tree file directly, but you can generate individual claim files for better performance:

```bash
node scripts/generate-individual-claims.js
```

This will create individual claim files in `public/simd326/` directory.

4. Check setup:

Run the setup check script to verify everything is configured correctly:

```bash
node scripts/setup-check.js
```

5. (Optional) Custom merkle tree file:

Place your merkle tree JSON file in the `public` folder. The default file `simd326-merkle-tree.json` is already included. This file should have the following structure:

```json
{
  "merkle_root": [...],
  "max_num_nodes": 1000,
  "max_total_claim": 1000000000000,
  "tree_nodes": [
    {
      "claimant": [...],
      "proof": [...],
      "total_unlocked_staker": 0,
      "total_locked_staker": 0,
      "total_unlocked_searcher": 0,
      "total_locked_searcher": 0,
      "total_unlocked_validator": 0,
      "total_locked_validator": 0
    }
  ]
}
```

### Quick Start (No Configuration Needed)

The app works out of the box with default values. Just run:

```bash
npm install
npm run dev
```

The app will use:
- Solana mainnet public RPC (can be slow - configure your own for better performance)
- Default token mint and airdrop version
- Existing merkle tree files in `public/`

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Production Build

Build for production:

```bash
npm run build
npm run start
```

## How It Works

1. **Merkle Tree Loading**: The application loads the merkle tree from `/public/merkle-tree.json`
2. **Wallet Connection**: Users connect their Solana wallet using the wallet adapter
3. **Eligibility Check**: The app searches for the connected wallet's address in the merkle tree
4. **Claim Status**: Checks on-chain if the user has already claimed
5. **Token Claiming**: Builds and sends a transaction to claim tokens with the merkle proof

## Security Notes

- The merkle tree file should be generated securely and verified before deployment
- Users should verify the program ID and mint address before claiming
- All transactions require user approval through their wallet

## Customization

### Changing the Merkle Tree Location

Update the URL in `components/ClaimInterface.tsx`:

```typescript
const data = await loadMerkleTree("/your-merkle-tree.json")
```

### Adding Priority Fees

Modify the priority fee in `components/ClaimInterface.tsx`:

```typescript
const transaction = await buildClaimTransaction(
  connection,
  publicKey,
  userNode,
  10000 // Priority fee in microlamports
)
```

## License

MIT