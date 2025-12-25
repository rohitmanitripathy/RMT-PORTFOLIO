import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react' // 1. Added React plugin
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),      // 2. Added react() here
    tailwindcss() 
  ],
})