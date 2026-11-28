import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  base: '/electronic-anniversary-celeration/birthday-2026/',
  build: {
    outDir: '../docs/birthday-2026/',
    emptyOutDir: true,
  },
  plugins: [vue()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
})
