#!/usr/bin/env node

/**
 * Setup check script for simd-governance
 * Checks if all required files and data are present
 */

const fs = require('fs');
const path = require('path');

const requiredFiles = [
  'public/merkle-tree.json',
  'public/simd326-merkle-tree.json',
  'public/logo.svg',
];

const optionalEnvVars = [
  'NEXT_PUBLIC_RPC_URL',
  'NEXT_PUBLIC_TOKEN_MINT',
  'NEXT_PUBLIC_AIRDROP_VERSION',
];

console.log('🔍 Checking simd-governance setup...\n');

let hasErrors = false;
let hasWarnings = false;

// Check required files
console.log('📁 Checking required files:');
requiredFiles.forEach(file => {
  const filePath = path.join(__dirname, '..', file);
  if (fs.existsSync(filePath)) {
    const stats = fs.statSync(filePath);
    console.log(`  ✅ ${file} (${(stats.size / 1024).toFixed(2)} KB)`);
  } else {
    console.log(`  ❌ ${file} - MISSING`);
    hasErrors = true;
  }
});

// Check .env file
console.log('\n🔐 Checking environment variables:');
const envPath = path.join(__dirname, '..', '.env.local');
const envExamplePath = path.join(__dirname, '..', '.env.example');

if (fs.existsSync(envPath)) {
  console.log('  ✅ .env.local found');
  const envContent = fs.readFileSync(envPath, 'utf8');
  optionalEnvVars.forEach(varName => {
    if (envContent.includes(varName)) {
      console.log(`  ✅ ${varName} is set`);
    } else {
      console.log(`  ⚠️  ${varName} not found (will use default)`);
      hasWarnings = true;
    }
  });
} else {
  console.log('  ⚠️  .env.local not found (will use default values)');
  if (fs.existsSync(envExamplePath)) {
    console.log(`  💡 Copy .env.example to .env.local: cp .env.example .env.local`);
  }
  hasWarnings = true;
}

// Check if individual claims directory exists
console.log('\n📂 Checking individual claims directory:');
const claimsDir = path.join(__dirname, '..', 'public', 'simd326');
if (fs.existsSync(claimsDir)) {
  const files = fs.readdirSync(claimsDir);
  console.log(`  ✅ simd326/ directory exists (${files.length} claim files)`);
} else {
  console.log('  ⚠️  simd326/ directory not found');
  console.log('  💡 Run: node scripts/generate-individual-claims.js');
  hasWarnings = true;
}

// Summary
console.log('\n' + '='.repeat(50));
if (hasErrors) {
  console.log('❌ Setup incomplete - please fix errors above');
  process.exit(1);
} else if (hasWarnings) {
  console.log('⚠️  Setup complete with warnings - app should still work');
  console.log('💡 Consider running: node scripts/generate-individual-claims.js');
  process.exit(0);
} else {
  console.log('✅ Setup complete - all checks passed!');
  process.exit(0);
}

