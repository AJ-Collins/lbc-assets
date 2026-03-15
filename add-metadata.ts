import { createUmi }                     from '@metaplex-foundation/umi-bundle-defaults';
import {
  createFungible,
  mplTokenMetadata,
}                                        from '@metaplex-foundation/mpl-token-metadata';
import {
  keypairIdentity,
  percentAmount,
  publicKey as umiPublicKey,
}                                        from '@metaplex-foundation/umi';
import { readFileSync }                  from 'fs';
import { homedir }                       from 'os';
import { join }                          from 'path';

// ── Config ────────────────────────────────────────────────────
const MINT_ADDRESS  = '4ffso79nM7xVZDYtiU5JpDSQfrLLoFfGSVt7dsXS9qdk';
const RPC           = 'https://api.devnet.solana.com';

// Metadata URI — for now we use a raw GitHub URL
// Before running: push lumina-metadata.json to your GitHub repo
// and replace this URL with the raw link
const METADATA_URI  = 'https://raw.githubusercontent.com/AJ-Collins/lbc-assets/main/lumina-metadata.json';

async function main() {
  // 1. Load your mint authority keypair
  const keypairPath = join(homedir(), '.config', 'solana', 'lumina-mint-authority.json');
  const keypairData = JSON.parse(readFileSync(keypairPath, 'utf-8')) as number[];

  // 2. Set up UMI with your keypair
  const umi = createUmi(RPC).use(mplTokenMetadata());
  const keypair = umi.eddsa.createKeypairFromSecretKey(new Uint8Array(keypairData));
  umi.use(keypairIdentity(keypair));

  console.log('Authority:', keypair.publicKey);
  console.log('Mint:     ', MINT_ADDRESS);
  console.log('Adding metadata...');

  // 3. Add metadata to existing mint
  const mint = umiPublicKey(MINT_ADDRESS);

  const tx = await createFungible(umi, {
    mint,
    name:                 'Lumina',
    symbol:               'LBC',
    uri:                  METADATA_URI,
    sellerFeeBasisPoints: percentAmount(0),
    decimals:             9,
    isMutable:            true,   // can update later
  }).sendAndConfirm(umi);

  console.log('\n✓ Metadata added successfully');
  console.log('Signature:', tx.signature);
  console.log('\nVerify on explorer:');
  console.log(`https://explorer.solana.com/address/${MINT_ADDRESS}?cluster=devnet`);
}

main().catch(err => {
  console.error('Error:', err.message);
  process.exit(1);
});
