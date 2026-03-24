import { ethers } from 'ethers'

export interface EthereumWallet {
  address: string
  privateKey: string
  publicKey: string
  path: string
  index: number
}

export function deriveEthereumWallet(mnemonic: string, index = 0): EthereumWallet {
  const path = `m/44'/60'/0'/0/${index}`
  const wallet = ethers.HDNodeWallet.fromMnemonic(
    ethers.Mnemonic.fromPhrase(mnemonic),
    path
  )

  return {
    address: wallet.address,
    privateKey: wallet.privateKey,
    publicKey: wallet.publicKey,
    path,
    index,
  }
}

export function deriveEthereumWallets(mnemonic: string, count: number): EthereumWallet[] {
  return Array.from({ length: count }, (_, i) => deriveEthereumWallet(mnemonic, i))
}
