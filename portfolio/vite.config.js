// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite' // <— add this

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwind(), // <— and include it here
  ],
})