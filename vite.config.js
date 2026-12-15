import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages needs /Mohsin-Portfolio/; Netlify/root hosts use /
const base = process.env.VITE_BASE || '/Mohsin-Portfolio/'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base,
})
