import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'vendor-motion',
              test: /node_modules[\\/](motion|framer-motion)/,
            },
            {
              name: 'vendor-scroll',
              test: /node_modules[\\/](gsap|lenis)/,
            },
            {
              name: 'vendor-react',
              test: /node_modules[\\/](react|react-dom|react-router)/,
            },
          ],
        },
      },
    },
  },
})
