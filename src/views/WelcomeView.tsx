import Logo from '../components/Logo'

interface Props {
  onGenerate: () => void
  onImport: () => void
}

export default function WelcomeView({ onGenerate, onImport }: Props) {
  return (
    <div className="min-h-screen vault-grid flex flex-col items-center justify-center px-6" style={{ position: 'relative' }}>
      <div
        style={{
          position: 'absolute',
          width: 600, height: 600,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,212,255,0.04) 0%, transparent 70%)',
          top: '50%', left: '50%',
          transform: 'translate(-50%,-50%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ position: 'relative', textAlign: 'center', maxWidth: 420, width: '100%' }}>
        {/* Logo */}
        <div className="anim-fade-up" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginBottom: 32 }}>
          <Logo size={48} />
          <span className="gradient-text" style={{ fontSize: 40, fontWeight: 900, letterSpacing: '-0.03em' }}>VaultX</span>
        </div>

        <p className="anim-fade-up stagger-1" style={{ color: '#94a3b8', fontSize: 18, marginBottom: 8 }}>
          Your sovereign Web3 wallet
        </p>
        <p className="anim-fade-up stagger-2" style={{ color: '#475569', fontSize: 14, marginBottom: 48, lineHeight: 1.6 }}>
          Generate keys for Solana, Ethereum & Bitcoin — all from one seed phrase.<br />
          Your keys never leave your browser.
        </p>

        {/* Chain badges */}
        <div className="anim-fade-up stagger-3" style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 48 }}>
          {[
            { label: 'Solana', color: '#14f195', icon: '◎' },
            { label: 'Ethereum', color: '#818cf8', icon: 'Ξ' },
            { label: 'Bitcoin', color: '#f59e0b', icon: '₿' },
          ].map(c => (
            <span key={c.label} style={{
              display: 'flex', alignItems: 'center', gap: 6,
              fontSize: 12, fontWeight: 600, padding: '6px 12px',
              borderRadius: 100,
              background: `${c.color}12`,
              border: `1px solid ${c.color}30`,
              color: c.color,
            }}>
              {c.icon} {c.label}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="anim-fade-up stagger-4" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <button className="btn-primary" onClick={onGenerate}>✦ Generate New Wallet</button>
          <button className="btn-secondary" onClick={onImport}>Import Existing Seed Phrase</button>
        </div>

        <p className="anim-fade-up stagger-5" style={{ color: '#1e293b', fontSize: 12, marginTop: 32 }}>
          Open source · No servers · Keys stay in your browser
        </p>
      </div>
    </div>
  )
}