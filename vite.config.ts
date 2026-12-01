import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages serves a project site from /<repo-name>/.
// The deploy workflow sets VITE_BASE to that path. Locally it stays "/".
export default defineConfig({
  base: process.env.VITE_BASE ?? '/',
  plugins: [react(), tailwindcss()],
  // index.html is the static home page in public/ (built with the taste kit in public/assets).
  // The React demo (fan app, agent backend, partner view) lives at app.html.
  build: {
    assetsDir: '_app',
    rollupOptions: { input: 'app.html' },
  },
})
