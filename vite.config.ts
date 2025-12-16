import { wayfinder } from '@laravel/vite-plugin-wayfinder'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import laravel from 'laravel-vite-plugin'
import { defineConfig } from 'vite'

import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  base: './',
  resolve: {
    alias: {
      '~': fileURLToPath( new URL('./resources', import.meta.url) ),
    }
  },
  plugins: [
    laravel({
      input: [
        'resources/css/app.css',
        'resources/scripts/app.ts'
      ],
      ssr: 'resources/scripts/ssr.ts',
      refresh: true,
    }),
    tailwindcss(),
    vue({
      template: {
        transformAssetUrls: {
          base: null,
          includeAbsolute: false,
        },
      },
    }),
    wayfinder({
      actions: true,
      routes: false,
    }),
  ],
})
