import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // This forces the alias to the correct file
      'react-dom/client': 'react-dom/client'
    },
  },
})