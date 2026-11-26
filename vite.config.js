import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'
import tradeInsApi from './server/tradeIns.js'
import testDrivesApi from './server/testDrives.js'

export default defineConfig({
  plugins: [vue(), tradeInsApi(), testDrivesApi()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})
