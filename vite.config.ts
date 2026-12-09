import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
  build: {
    rolldownOptions: {
      // @arkeytyp/valu-api lazily imports socket.io-client only for socket connections and does not
      // depend on it on purpose. This iframe app talks to Valu over postMessage, so never bundle it.
      external: ['socket.io-client'],
    },
  },
})
