import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Project site: https://vacarov.github.io/me/
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? '/me/' : '/',
}))
