import { useState } from 'react'
import Logo from '../components/Logo'
import { generateMnemonic, validateMnemonic } from '../crypto/mnemonic'

type WordCount = 12 | 24

interface Props {
  mnemonic: string
  mode: 'generate' | 'import'
  onContinue: (m: string) => void
  onBack: () => void
}

export default function MnemonicView({ mnemonic, mode, onContinue, onBack }: Props) {
  const [input, setInput] = useState(mnemonic)
  const [wordCount, setWordCount] = useState<WordCount>(12)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const [revealed, setRevealed] = useState(mode === 'import')

  const words = input.trim().split(/\s+/).filter(Boolean)

  function handleGenerate(wc = wordCount) {
    const m = generateMnemonic(wc)
    setInput(m)
    setError('')
    setRevealed(false)
  }

  function handleCopy() {
    navigator.clipboard.writeText(input)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  function handleContinue() {
    const trimmed = input.trim()
    if (!validateMnemonic(trimmed)) {
      setError('Invalid seed phrase. Check spelling and word count (12 or 24 words).')
      return
    }
    onContinue(trimmed)
  }

  return (
    <div className="min-h-screen vault-grid" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '48px 24px' }}>
      <div style={{ width: '100%', maxWidth: 560 }}>

        <button className="btn-ghost" onClick={onBack} style={{ marginBottom: 32, display: 'flex', alignItems: 'center', gap: 8 }}>
          ← Back
        </button>

        <div className="anim-fade-up" style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
          <Logo size={28} />
          <span className="gradient-text" style={{ fontSize: 20, fontWeight: 700 }}>VaultX</span>
        </div>

        <h1 className="anim-fade-up stagger-1" style={{ fontSize: 30, fontWeight: 900, color: '#f1f5f9', marginBottom: 8, letterSpacing: '-0.02em' }}>
          {mode === 'generate' ? 'Your Recovery Phrase' : 'Import Recovery Phrase'}
        </h1>
        <p className="anim-fade-up stagger-2" style={{ color: '#64748b', fontSize: 14, marginBottom: 32 }}>
          {mode === 'generate'
            ? 'Write these words down and store them safely. Anyone with this phrase controls your wallets.'
            : 'Enter your 12 or 24 word BIP39 recovery phrase below.'}
        </p>

        {/* Word count toggle */}
        {mode === 'generate' && (
          <div className="anim-fade-up stagger-2" style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 24 }}>
            <span style={{ color: '#475569', fontSize: 12 }}>Word count:</span>
            {([12, 24] as WordCount[]).map(n => (
              <button key={n} onClick={() => { setWordCount(n); handleGenerate(n) }}
                style={{
                  fontSize: 12, padding: '6px 14px', borderRadius: 8, fontWeight: 600,
                  cursor: 'pointer', transition: 'all 0.2s',
                  background: wordCount === n ? 'rgba(0,212,255,0.12)' : 'transparent',
                  border: wordCount === n ? '1px solid rgba(0,212,255,0.3)' : '1px solid rgba(255,255,255,0.06)',
                  color: wordCount === n ? '#00d4ff' : '#475569',
                }}>
                {n} words
              </button>
            ))}
          </div>
        )}

        {/* Word grid or textarea */}
        {mode === 'generate' ? (
          <div className="anim-fade-up stagger-3" style={{
            position: 'relative', borderRadius: 16, padding: 20, marginBottom: 16,
            background: 'rgba(13,13,28,0.9)', border: '1px solid rgba(99,102,241,0.12)',
          }}>
            {!revealed && (
              <div onClick={() => setRevealed(true)} style={{
                position: 'absolute', inset: 0, borderRadius: 16,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'rgba(7,7,14,0.85)', backdropFilter: 'blur(8px)',
                cursor: 'pointer', zIndex: 10,
              }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 32, marginBottom: 8 }}>🔒</div>
                  <div style={{ color: '#cbd5e1', fontWeight: 600, fontSize: 14 }}>Click to reveal</div>
                  <div style={{ color: '#475569', fontSize: 12, marginTop: 4 }}>Make sure no one is watching</div>
                </div>
              </div>
            )}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
              {words.map((word, i) => (
                <div key={i} className="word-chip">
                  <span className="num">{i + 1}</span>
                  <span>{word}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <textarea
            className="vault-input anim-fade-up stagger-3"
            rows={4}
            placeholder="Enter your 12 or 24 word seed phrase, separated by spaces..."
            value={input}
            onChange={e => { setInput(e.target.value); setError('') }}
            style={{ marginBottom: 16 }}
          />
        )}

        {error && <div style={{ color: '#f87171', fontSize: 12, marginBottom: 16, paddingLeft: 4 }}>{error}</div>}

        {/* Warning box */}
        <div className="anim-fade-up stagger-4" style={{
          borderRadius: 12, padding: '12px 16px', marginBottom: 24,
          display: 'flex', alignItems: 'flex-start', gap: 12,
          background: 'rgba(245,158,11,0.07)', border: '1px solid rgba(245,158,11,0.2)',
        }}>
          <span style={{ color: '#f59e0b', fontSize: 18, marginTop: 2 }}>⚠</span>
          <span style={{ color: '#92400e', fontSize: 12, lineHeight: 1.6 }}>
            Never share your seed phrase. VaultX never sends your phrase to any server.
            All key derivation happens locally in your browser.
          </span>
        </div>

        {/* Action buttons */}
        <div className="anim-fade-up stagger-5" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <button className="btn-primary" onClick={handleContinue}>Continue to Wallets →</button>
          <div style={{ display: 'flex', gap: 10 }}>
            {mode === 'generate' && (
              <button className="btn-secondary" style={{ flex: 1 }} onClick={() => handleGenerate()}>↻ Regenerate</button>
            )}
            {mode === 'generate' && revealed && (
              <button className="btn-secondary" style={{ flex: 1 }} onClick={handleCopy}>
                {copied ? '✓ Copied!' : '⎘ Copy phrase'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}