import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: fileURLToPath(new URL('./daftar_tugas.html', import.meta.url)),
    },
  },
})
