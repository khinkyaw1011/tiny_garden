import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  server: { port: 5183, strictPort: true },
  // three.js alone is ~700 kB before gzip, so the default warning is just noise.
  build: { chunkSizeWarningLimit: 1400 },
})
