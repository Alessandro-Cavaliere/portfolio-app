import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { imagetools } from 'vite-imagetools'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), imagetools()],
  // `--mode ipfs` -> relative paths, so the build works from any IPFS gateway
  // (eth.limo root, ipfs.io/ipfs/<cid>/ sub-path, local node...).
  base: mode === 'ipfs' ? './' : '/',
  build: {
    target: 'es2020',
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom'],
          motion: ['framer-motion'],
          particles: ['react-tsparticles', 'tsparticles-slim'],
        },
      },
    },
  },
}))
