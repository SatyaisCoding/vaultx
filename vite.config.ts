import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { nodePolyfills } from 'vite-plugin-node-polyfills'

export default defineConfig({
  plugins: [
    nodePolyfills({
      include: ['buffer', 'process', 'stream', 'crypto', 'util', 'events'],
      globals: { Buffer: true, global: true, process: true },
    }),
    react(),
    tailwindcss(),
  ],
})