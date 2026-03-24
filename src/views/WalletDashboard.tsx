import { useState } from 'react'
import Logo from '../components/Logo'
import WalletCard from '../components/WalletCard'
import type { SolanaWallet } from '../crypto/solana'
import type { EthereumWallet } from '../crypto/ethereum'
import type { BitcoinWallet } from '../crypto/bitcoin'
import type { Chain } from '../hooks/useWallet'

interface Props {
  mnemonic: string
  solWallets: SolanaWallet[]
  ethWallets: EthereumWallet[]
  btcWallets: BitcoinWallet[]
  onAddWallet: (chain: Chain) => void
  onBack: () => void
  onCopy: (text: string, label: string) => void
}

const TABS = [
  { id: 'solana' as Chain, label: 'Solana', icon: '◎', activeClass: 'active-sol' },
  { id: 'ethereum' as Chain, label: 'Ethereum', icon: 'Ξ', activeClass: 'active-eth' },
  { id: 'bitcoin' as Chain, label: 'Bitcoin', icon: '₿', activeClass: 'active-btc' },
]

export default function WalletDashboard({
  mnemonic, solWallets, ethWallets, btcWallets, onAddWallet, onBack, onCopy
}: Props) {
  const [activeChain, setActiveChain] = useState<Chain>('solana')
  const words = mnemonic.split(' ')

  const countFor = (id: Chain) =>
    id === 'solana' ? solWallets.length : id === 'ethereum' ? ethWallets.length : btcWallets.length

  return (
    <div className="min-h-screen vault-grid">
      {/* Navbar */}
      <nav style={{
        position: 'sticky', top: 0, zIndex: 50,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '14px 24px',
        background: 'rgba(7,7,14,0.92)', backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(99,102,241,0.08)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Logo size={28} />
          <span className="gradient-text" style={{ fontSize: 18, fontWeight: 900, letterSpacing: '-0.02em' }}>VaultX</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{
            fontSize: 11, padding: '6px 12px', borderRadius: 100, fontFamily: 'JetBrains Mono, monospace',
            background: 'rgba(0,212,255,0.07)', border: '1px solid rgba(0,212,255,0.15)', color: '#00d4ff',
          }}>
            {words[0]} ··· {words[words.length - 1]}
          </span>
          <button className="btn-ghost" onClick={onBack} style={{ fontSize: 13 }}>← Seed</button>
        </div>
      </nav>

      <div style={{ maxWidth: 680, margin: '0 auto', padding: '32px 24px' }}>
        {/* Chain Tabs */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 32 }}>
          {TABS.map(tab => (
            <button
              key={tab.id}
              className={`chain-tab ${activeChain === tab.id ? tab.activeClass : ''}`}
              onClick={() => setActiveChain(tab.id)}
            >
              {tab.icon} {tab.label}
              <span style={{
                fontSize: 10, padding: '2px 6px', borderRadius: 100,
                background: 'rgba(255,255,255,0.06)', color: '#475569',
                fontFamily: 'JetBrains Mono, monospace',
              }}>
                {countFor(tab.id)}
              </span>
            </button>
          ))}
        </div>

        {/* Wallet Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {activeChain === 'solana' && solWallets.map(w => (
            <WalletCard key={w.path} chain="solana" index={w.index}
              address={w.publicKey} privateKey={w.privateKey} path={w.path} onCopy={onCopy} />
          ))}
          {activeChain === 'ethereum' && ethWallets.map(w => (
            <WalletCard key={w.path} chain="ethereum" index={w.index}
              address={w.address} privateKey={w.privateKey} path={w.path} onCopy={onCopy} />
          ))}
          {activeChain === 'bitcoin' && btcWallets.map(w => (
            <WalletCard key={w.path} chain="bitcoin" index={w.index}
              address={w.address} privateKey={w.privateKey} path={w.path} onCopy={onCopy} />
          ))}

          {/* Add Account */}
          <button
            onClick={() => onAddWallet(activeChain)}
            onMouseEnter={e => { (e.currentTarget.style.borderColor = 'rgba(0,212,255,0.3)'); (e.currentTarget.style.color = '#00d4ff') }}
            onMouseLeave={e => { (e.currentTarget.style.borderColor = 'rgba(99,102,241,0.2)'); (e.currentTarget.style.color = '#475569') }}
            style={{
              width: '100%', borderRadius: 16, padding: '16px',
              background: 'transparent', border: '1px dashed rgba(99,102,241,0.2)',
              color: '#475569', fontSize: 14, fontWeight: 600,
              cursor: 'pointer', transition: 'all 0.2s', fontFamily: 'Outfit, sans-serif',
            }}
          >
            + Add {activeChain.charAt(0).toUpperCase() + activeChain.slice(1)} Account
          </button>
        </div>

        <p style={{ textAlign: 'center', color: '#1e293b', fontSize: 12, marginTop: 40 }}>
          All keys derived locally · Nothing sent to any server
        </p>
      </div>
    </div>
  )
}