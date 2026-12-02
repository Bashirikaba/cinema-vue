import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  css: {
    preprocessorOptions: {
        scss: {
            quietDeps: true,
            silenceDeprecations: ['color-functions', 'global-bg-border', 'global-builtin', 'if-function', 'import', 'map-uses-to-for']
        }
    }
  }
})
