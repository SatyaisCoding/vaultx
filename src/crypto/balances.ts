// ── Solana ────────────────────────────────────────────────────────────────────
const SOLANA_RPC = 'https://api.mainnet-beta.solana.com'
const USDC_MINT_SOL = 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v'
const USDT_MINT_SOL = 'Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB'

// ── Ethereum ──────────────────────────────────────────────────────────────────
const ETH_RPC = 'https://cloudflare-eth.com'
// ERC-20 balanceOf selector: 0x70a08231
const ERC20_USDC_ETH = '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48'

export interface SolanaBalance {
  sol: number
  usdc: number
  usdt: number
}

export interface EthereumBalance {
  eth: number
  usdc: number
}

export interface BitcoinBalance {
  btc: number
}

// ─────────────────────────────────────────────────────────────────────────────

async function solRpc<T = unknown>(method: string, params: unknown[]): Promise<T> {
  const res = await fetch(SOLANA_RPC, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
  })
  const json = await res.json()
  return json.result as T
}

export async function getSolanaBalance(pubkey: string): Promise<SolanaBalance> {
  try {
    const [balResult, usdcResult, usdtResult] = await Promise.all([
      solRpc<{ value: number }>('getBalance', [pubkey]),
      solRpc<{ value: Array<{ account: { data: { parsed: { info: { tokenAmount: { uiAmount: number } } } } } }> }>(
        'getTokenAccountsByOwner',
        [pubkey, { mint: USDC_MINT_SOL }, { encoding: 'jsonParsed' }]
      ),
      solRpc<{ value: Array<{ account: { data: { parsed: { info: { tokenAmount: { uiAmount: number } } } } } }> }>(
        'getTokenAccountsByOwner',
        [pubkey, { mint: USDT_MINT_SOL }, { encoding: 'jsonParsed' }]
      ),
    ])

    return {
      sol: (balResult?.value ?? 0) / 1e9,
      usdc: usdcResult?.value?.[0]?.account?.data?.parsed?.info?.tokenAmount?.uiAmount ?? 0,
      usdt: usdtResult?.value?.[0]?.account?.data?.parsed?.info?.tokenAmount?.uiAmount ?? 0,
    }
  } catch {
    return { sol: 0, usdc: 0, usdt: 0 }
  }
}

// ─────────────────────────────────────────────────────────────────────────────

async function ethRpc<T = unknown>(method: string, params: unknown[]): Promise<T> {
  const res = await fetch(ETH_RPC, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', method, params, id: 1 }),
  })
  const json = await res.json()
  return json.result as T
}

function padHex(addr: string, size = 32): string {
  return addr.replace('0x', '').padStart(size * 2, '0')
}

export async function getEthereumBalance(address: string): Promise<EthereumBalance> {
  try {
    const [ethHex, usdcHex] = await Promise.all([
      ethRpc<string>('eth_getBalance', [address, 'latest']),
      // call balanceOf(address) on USDC contract
      ethRpc<string>('eth_call', [
        {
          to: ERC20_USDC_ETH,
          data: '0x70a08231' + padHex(address),
        },
        'latest',
      ]),
    ])

    return {
      eth: parseInt(ethHex ?? '0x0', 16) / 1e18,
      usdc: parseInt(usdcHex ?? '0x0', 16) / 1e6, // USDC has 6 decimals
    }
  } catch {
    return { eth: 0, usdc: 0 }
  }
}

// ─────────────────────────────────────────────────────────────────────────────

export async function getBitcoinBalance(address: string): Promise<BitcoinBalance> {
  try {
    // BlockCypher public API — no key required for basic queries
    const res = await fetch(`https://api.blockcypher.com/v1/btc/main/addrs/${address}/balance`)
    const json = await res.json()
    return { btc: (json.balance ?? 0) / 1e8 }
  } catch {
    return { btc: 0 }
  }
}
