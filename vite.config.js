import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { seoPlugin } from './seo/kit.mjs'
import site from './seo/site.mjs'

// base relativo: o build funciona na raiz do domínio ou em qualquer subpasta
export default defineConfig({
  base: './',
  // seoPlugin: metadados, JSON-LD, texto sem JavaScript, páginas internas, Markdown, robots, sitemap e llms.txt (seo/)
  plugins: [react(), seoPlugin(site)],
})
