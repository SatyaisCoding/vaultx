import { useWallet } from './hooks/useWallet'
import WelcomeView from './views/WelcomeView'
import MnemonicView from './views/MnemonicView'
import WalletDashboard from './views/WalletDashboard'

function Toast({ message }: { message: string }) {
  return <div className="copy-toast">✓ {message} copied</div>
}

export default function App() {
  const {
    step, setStep,
    mnemonicMode, mnemonic,
    solWallets, ethWallets, btcWallets,
    toast, handleCopy,
    goGenerate, goImport,
    confirmMnemonic, addWallet,
  } = useWallet()

  return (
    <>
      {step === 'welcome' && (
        <WelcomeView onGenerate={goGenerate} onImport={goImport} />
      )}
      {step === 'mnemonic' && (
        <MnemonicView
          mnemonic={mnemonic}
          mode={mnemonicMode}
          onContinue={confirmMnemonic}
          onBack={() => setStep('welcome')}
        />
      )}
      {step === 'wallets' && (
        <WalletDashboard
          mnemonic={mnemonic}
          solWallets={solWallets}
          ethWallets={ethWallets}
          btcWallets={btcWallets}
          onAddWallet={addWallet}
          onBack={() => setStep('mnemonic')}
          onCopy={handleCopy}
        />
      )}
      {toast && <Toast message={toast} />}
    </>
  )
}