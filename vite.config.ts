import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],

  server: {
    proxy: {
      '/sap': {
        target: 'https://npsap01.namdhariseeds.com:44310',
        changeOrigin: true,
        secure: false
      }
    }
  }
})