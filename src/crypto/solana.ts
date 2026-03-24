import { derivePath } from 'ed25519-hd-key'
import nacl from 'tweetnacl'
import bs58 from 'bs58'

export interface SolanaWallet {
  publicKey: string
  privateKey: string  // base58 encoded 64-byte secret key
  path: string
  index: number
}

export function deriveSolanaWallet(seed: Buffer, index = 0): SolanaWallet {
  const path = `m/44'/501'/${index}'/0'`
  const { key } = derivePath(path, seed.toString('hex'))
  const keypair = nacl.sign.keyPair.fromSeed(key)

  return {
    publicKey: bs58.encode(Buffer.from(keypair.publicKey)),
    privateKey: bs58.encode(Buffer.from(keypair.secretKey)),
    path,
    index,
  }
}

export function deriveSolanaWallets(seed: Buffer, count: number): SolanaWallet[] {
  return Array.from({ length: count }, (_, i) => deriveSolanaWallet(seed, i))
}
