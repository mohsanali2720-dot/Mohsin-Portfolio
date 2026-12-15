import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Netlify (mohsinaliportfolio0.netlify.app) serves from site root.
// Override with VITE_BASE=/Mohsin-Portfolio/ only for GitHub Pages builds.
const base = process.env.VITE_BASE || '/'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base,
})
