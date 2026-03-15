import { createUmi }              from '@metaplex-foundation/umi-bundle-defaults';
import {
  fetchDigitalAsset,
  mplTokenMetadata,
}                                  from '@metaplex-foundation/mpl-token-metadata';
import { publicKey as umiPublicKey } from '@metaplex-foundation/umi';

const MINT_ADDRESS = '4ffso79nM7xVZDYtiU5JpDSQfrLLoFfGSVt7dsXS9qdk';
const RPC          = 'https://api.devnet.solana.com';

async function main() {
  const umi   = createUmi(RPC).use(mplTokenMetadata());
  const mint  = umiPublicKey(MINT_ADDRESS);
  const asset = await fetchDigitalAsset(umi, mint);

  console.log('\n── LUMINA Token ─────────────────────────');
  console.log('Name:    ', asset.metadata.name);
  console.log('Symbol:  ', asset.metadata.symbol);
  console.log('URI:     ', asset.metadata.uri);
  console.log('Mutable: ', asset.metadata.isMutable);
  console.log('Mint:    ', MINT_ADDRESS);
  console.log('─────────────────────────────────────────\n');
}

main().catch(console.error);
