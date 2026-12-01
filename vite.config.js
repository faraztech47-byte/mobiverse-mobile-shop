import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// VITE_BASE lets the same build serve from a sub-path (GitHub Pages) or root (Railway/Vercel).
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
})
