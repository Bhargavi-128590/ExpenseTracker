import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),

    VitePWA({
      registerType: 'autoUpdate',

      manifest: {
        name: 'SpendWise - Expense Tracker',
        short_name: 'SpendWise',
        description: 'Track your income, expenses and budgets with SpendWise.',
        theme_color: '#715CF6',
        background_color: '#ffffff',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '/',
        scope: '/',

        icons: [
          {
            src: '/icons/spendwise-192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: '/icons/spendwise-512.png',
            sizes: '512x512',
            type: 'image/png'
          },
          {
            src: '/icons/spendwise-maskable-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable'
          }
        ]
      },

      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}']
      }
    })
  ]
});