import { secp256k1 } from '@noble/curves/secp256k1'
import { sha256 } from '@noble/hashes/sha256'
import { ripemd160 } from '@noble/hashes/ripemd160'
import { ethers } from 'ethers'
import bs58 from 'bs58'

export interface BitcoinWallet {
  address: string   // P2PKH mainnet
  privateKey: string // WIF encoded
  publicKey: string  // compressed hex
  path: string
  index: number
}

function hash160(data: Uint8Array): Uint8Array {
  return ripemd160(sha256(data))
}

function base58check(payload: Uint8Array): string {
  const checksum = sha256(sha256(payload)).slice(0, 4)
  const full = new Uint8Array(payload.length + 4)
  full.set(payload)
  full.set(checksum, payload.length)
  return bs58.encode(Buffer.from(full))
}

function toWIF(privKeyHex: string): string {
  const privBytes = Buffer.from(privKeyHex.replace('0x', ''), 'hex')
  // version(0x80) + key(32) + compressed_flag(0x01) = 34 bytes
  const payload = new Uint8Array(34)
  payload[0] = 0x80
  payload.set(privBytes, 1)
  payload[33] = 0x01
  return base58check(payload)
}

export function deriveBitcoinWallet(mnemonic: string, index = 0): BitcoinWallet {
  const path = `m/44'/0'/0'/0/${index}`
  const hdWallet = ethers.HDNodeWallet.fromMnemonic(
    ethers.Mnemonic.fromPhrase(mnemonic),
    path
  )

  const privKeyHex = hdWallet.privateKey.replace('0x', '')
  const privKeyBytes = Buffer.from(privKeyHex, 'hex')

  // Get compressed public key via noble/curves
  const compressedPubKey = secp256k1.getPublicKey(privKeyBytes, true)

  // P2PKH address: 0x00 + hash160(pubkey)
  const addrPayload = new Uint8Array(21)
  addrPayload[0] = 0x00
  addrPayload.set(hash160(compressedPubKey), 1)

  return {
    address: base58check(addrPayload),
    privateKey: toWIF(hdWallet.privateKey),
    publicKey: Buffer.from(compressedPubKey).toString('hex'),
    path,
    index,
  }
}

export function deriveBitcoinWallets(mnemonic: string, count: number): BitcoinWallet[] {
  return Array.from({ length: count }, (_, i) => deriveBitcoinWallet(mnemonic, i))
}
