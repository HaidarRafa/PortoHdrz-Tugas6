import { fileURLToPath } from 'node:url'
import { defineConfig, type Plugin } from 'vite'

const entryHtml = '/daftar_tugas.html'

function rootKeEntry(): Plugin {
  const alihkanRoot = (
    req: { url?: string },
    _res: unknown,
    next: () => void,
  ): void => {
    if (req.url === '/') req.url = entryHtml
    next()
  }

  return {
    name: 'root-ke-daftar-tugas',
    configureServer(server) {
      server.middlewares.use(alihkanRoot)
    },
    configurePreviewServer(server) {
      server.middlewares.use(alihkanRoot)
    },
  }
}

export default defineConfig({
  base: '/',
  plugins: [rootKeEntry()],
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: fileURLToPath(new URL('./daftar_tugas.html', import.meta.url)),
    },
  },
})
