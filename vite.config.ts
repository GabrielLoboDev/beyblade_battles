import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Beyblade Battles RPG',
        short_name: 'Beyblade Battles',
        description: '',
        lang: 'pt-BR',
        display: 'standalone',
        orientation: 'landscape',
        theme_color: '#000D31',
        background_color: '#000D31',
        icons: [
          { src: 'favicon-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'favicon-512x512.png', sizes: '512x512', type: 'image/png' }
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,png,svg,glb}'],
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024, // 5 MB.
      }
    })
  ],
})
