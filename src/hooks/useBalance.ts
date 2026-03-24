import { useState, useEffect } from 'react'
import {
  getSolanaBalance, getEthereumBalance, getBitcoinBalance,
  type SolanaBalance, type EthereumBalance, type BitcoinBalance,
} from '../crypto/balances'

type Chain = 'solana' | 'ethereum' | 'bitcoin'
type Balance = SolanaBalance | EthereumBalance | BitcoinBalance | null

export function useBalance(chain: Chain, address: string) {
  const [balance, setBalance] = useState<Balance>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!address) return
    let cancelled = false

    async function fetch() {
      setLoading(true)
      setError(null)
      try {
        let b: Balance
        if (chain === 'solana') b = await getSolanaBalance(address)
        else if (chain === 'ethereum') b = await getEthereumBalance(address)
        else b = await getBitcoinBalance(address)
        if (!cancelled) setBalance(b)
      } catch (e) {
        if (!cancelled) setError('Failed to fetch balance')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    fetch()
    return () => { cancelled = true }
  }, [chain, address])

  return { balance, loading, error }
}