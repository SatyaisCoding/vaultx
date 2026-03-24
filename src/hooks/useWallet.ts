import { useState, useCallback } from 'react'
import { generateMnemonic, validateMnemonic, mnemonicToSeed } from '../crypto/mnemonic'
import { deriveSolanaWallet, deriveSolanaWallets, type SolanaWallet } from '../crypto/solana'
import { deriveEthereumWallet, deriveEthereumWallets, type EthereumWallet } from '../crypto/ethereum'
import { deriveBitcoinWallet, deriveBitcoinWallets, type BitcoinWallet } from '../crypto/bitcoin'

export type Chain = 'solana' | 'ethereum' | 'bitcoin'
export type Step = 'welcome' | 'mnemonic' | 'wallets'

export function useWallet() {
  const [step, setStep] = useState<Step>('welcome')
  const [mnemonicMode, setMnemonicMode] = useState<'generate' | 'import'>('generate')
  const [mnemonic, setMnemonic] = useState('')
  const [solWallets, setSolWallets] = useState<SolanaWallet[]>([])
  const [ethWallets, setEthWallets] = useState<EthereumWallet[]>([])
  const [btcWallets, setBtcWallets] = useState<BitcoinWallet[]>([])
  const [toast, setToast] = useState('')

  const showToast = useCallback((label: string) => {
    setToast(label)
    setTimeout(() => setToast(''), 2200)
  }, [])

  const handleCopy = useCallback((text: string, label: string) => {
    navigator.clipboard.writeText(text).then(() => showToast(label))
  }, [showToast])

  function goGenerate() {
    const m = generateMnemonic(12)
    setMnemonic(m)
    setMnemonicMode('generate')
    setStep('mnemonic')
  }

  function goImport() {
    setMnemonic('')
    setMnemonicMode('import')
    setStep('mnemonic')
  }

  async function confirmMnemonic(m: string) {
    if (!validateMnemonic(m)) return false
    const seed = await mnemonicToSeed(m)
    setSolWallets(deriveSolanaWallets(seed, 1))
    setEthWallets(deriveEthereumWallets(m, 1))
    setBtcWallets(deriveBitcoinWallets(m, 1))
    setMnemonic(m)
    setStep('wallets')
    return true
  }

  async function addWallet(chain: Chain) {
    if (chain === 'solana') {
      const seed = await mnemonicToSeed(mnemonic)
      setSolWallets(prev => [...prev, deriveSolanaWallet(seed, prev.length)])
    } else if (chain === 'ethereum') {
      setEthWallets(prev => [...prev, deriveEthereumWallet(mnemonic, prev.length)])
    } else {
      setBtcWallets(prev => [...prev, deriveBitcoinWallet(mnemonic, prev.length)])
    }
  }

  return {
    step, setStep,
    mnemonicMode,
    mnemonic,
    solWallets, ethWallets, btcWallets,
    toast,
    handleCopy,
    goGenerate, goImport,
    confirmMnemonic,
    addWallet,
  }
}