
import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  server: {
    watch: {
      ignored: [
        '**/public/images/**',
        '**/public/music/**'
      ]
    }
  }
})
