import { useState, useEffect } from 'react'
import type { SolanaBalance, EthereumBalance, BitcoinBalance } from '../crypto/balances'
import { getSolanaBalance, getEthereumBalance, getBitcoinBalance } from '../crypto/balances'

interface WalletCardProps {
  chain: 'solana' | 'ethereum' | 'bitcoin'
  index: number
  address: string
  privateKey: string
  path: string
  onCopy: (text: string, label: string) => void
}

const CHAIN_CONFIG = {
  solana: {
    name: 'Solana',
    symbol: 'SOL',
    color: '#14f195',
    bg: 'rgba(20, 241, 149, 0.06)',
    border: 'rgba(20, 241, 149, 0.15)',
    icon: '◎',
  },
  ethereum: {
    name: 'Ethereum',
    symbol: 'ETH',
    color: '#818cf8',
    bg: 'rgba(99, 102, 241, 0.06)',
    border: 'rgba(99, 102, 241, 0.2)',
    icon: 'Ξ',
  },
  bitcoin: {
    name: 'Bitcoin',
    symbol: 'BTC',
    color: '#f59e0b',
    bg: 'rgba(245, 158, 11, 0.06)',
    border: 'rgba(245, 158, 11, 0.15)',
    icon: '₿',
  },
}

function truncate(str: string, front = 8, back = 8): string {
  if (str.length <= front + back + 3) return str
  return `${str.slice(0, front)}...${str.slice(-back)}`
}

function formatBalance(n: number, decimals = 4): string {
  if (n === 0) return '0'
  if (n < 0.0001) return '< 0.0001'
  return n.toFixed(decimals).replace(/\.?0+$/, '')
}

export default function WalletCard({ chain, index, address, privateKey, path, onCopy }: WalletCardProps) {
  const [showPk, setShowPk] = useState(false)
  const [balance, setBalance] = useState<SolanaBalance | EthereumBalance | BitcoinBalance | null>(null)
  const [loadingBal, setLoadingBal] = useState(false)
  const cfg = CHAIN_CONFIG[chain]

  useEffect(() => {
    let cancelled = false
    async function fetchBal() {
      setLoadingBal(true)
      try {
        let b
        if (chain === 'solana') b = await getSolanaBalance(address)
        else if (chain === 'ethereum') b = await getEthereumBalance(address)
        else b = await getBitcoinBalance(address)
        if (!cancelled) setBalance(b)
      } finally {
        if (!cancelled) setLoadingBal(false)
      }
    }
    fetchBal()
    return () => { cancelled = true }
  }, [address, chain])

  const solBal = balance as SolanaBalance
  const ethBal = balance as EthereumBalance
  const btcBal = balance as BitcoinBalance

  return (
    <div
      className="rounded-2xl p-5 anim-fade-up"
      style={{
        background: cfg.bg,
        border: `1px solid ${cfg.border}`,
        animationDelay: `${index * 0.08}s`,
        opacity: 0,
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-lg font-bold"
            style={{ background: `${cfg.color}18`, color: cfg.color, border: `1px solid ${cfg.color}30` }}
          >
            {cfg.icon}
          </div>
          <div>
            <div className="text-sm font-semibold" style={{ color: cfg.color }}>
              {cfg.name}
            </div>
            <div className="text-xs text-slate-500">Account {index}</div>
          </div>
        </div>

        {/* Balance badge */}
        <div className="text-right">
          {loadingBal ? (
            <div className="text-xs text-slate-600 animate-pulse">fetching...</div>
          ) : balance ? (
            <div>
              {chain === 'solana' && (
                <>
                  <div className="text-sm font-semibold text-slate-200">
                    {formatBalance(solBal.sol)} SOL
                  </div>
                  <div className="text-xs text-slate-500">
                    {formatBalance(solBal.usdc, 2)} USDC · {formatBalance(solBal.usdt, 2)} USDT
                  </div>
                </>
              )}
              {chain === 'ethereum' && (
                <>
                  <div className="text-sm font-semibold text-slate-200">
                    {formatBalance(ethBal.eth, 6)} ETH
                  </div>
                  <div className="text-xs text-slate-500">
                    {formatBalance(ethBal.usdc, 2)} USDC
                  </div>
                </>
              )}
              {chain === 'bitcoin' && (
                <div className="text-sm font-semibold text-slate-200">
                  {formatBalance(btcBal.btc, 8)} BTC
                </div>
              )}
            </div>
          ) : (
            <div className="text-xs text-slate-600">—</div>
          )}
        </div>
      </div>

      {/* Address */}
      <div className="mb-3">
        <div className="text-xs text-slate-500 mb-1 font-medium uppercase tracking-wide">Address</div>
        <div className="flex items-center gap-2">
          <span
            className="font-mono text-sm text-slate-300 flex-1 truncate"
            style={{ fontSize: '12px' }}
          >
            {address}
          </span>
          <button
            className="btn-ghost text-xs px-2 py-1 shrink-0"
            style={{ fontSize: '11px' }}
            onClick={() => onCopy(address, 'Address')}
          >
            Copy
          </button>
        </div>
      </div>

      {/* Private Key */}
      <div>
        <div className="flex items-center justify-between mb-1">
          <div className="text-xs text-slate-500 font-medium uppercase tracking-wide">Private Key</div>
          <button
            className="btn-ghost text-xs"
            style={{ fontSize: '11px', color: showPk ? '#ef4444' : '#64748b' }}
            onClick={() => setShowPk(v => !v)}
          >
            {showPk ? '🔒 Hide' : '👁 Reveal'}
          </button>
        </div>
        <div
          className={`font-mono text-xs text-slate-400 break-all rounded-lg p-3 transition-all duration-300 ${showPk ? '' : 'pk-blur'}`}
          style={{
            background: 'rgba(0,0,0,0.3)',
            fontSize: '11px',
            lineHeight: '1.6',
            border: showPk ? '1px solid rgba(239,68,68,0.2)' : '1px solid rgba(255,255,255,0.04)',
          }}
        >
          {privateKey}
        </div>
        {showPk && (
          <div className="flex justify-end mt-1">
            <button
              className="btn-ghost text-xs"
              style={{ fontSize: '11px', color: '#ef4444' }}
              onClick={() => onCopy(privateKey, 'Private Key')}
            >
              Copy Private Key
            </button>
          </div>
        )}
      </div>

      {/* Derivation path */}
      <div className="mt-3 text-xs text-slate-600 font-mono">{path}</div>
    </div>
  )
}
