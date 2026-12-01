import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig, loadEnv, type Plugin } from 'vite'

const PLACEHOLDER_SITE_URL = 'https://404coffeenotfound.example'

function normalizeBase(value: string): string {
  const trimmed = value.replace(/^\/+|\/+$/g, '')
  return trimmed ? `/${trimmed}/` : '/'
}

/** Emits robots.txt and sitemap.xml from the configured site URL and base path. */
function seoFiles(siteUrl: string, base: string): Plugin {
  const pageUrl = `${siteUrl}${base}`
  return {
    name: '404coffeenotfound:seo-files',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${pageUrl}sitemap.xml\n`,
      })
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
          '  <url>',
          `    <loc>${pageUrl}</loc>`,
          `    <xhtml:link rel="alternate" hreflang="pt-BR" href="${pageUrl}"/>`,
          `    <xhtml:link rel="alternate" hreflang="en" href="${pageUrl}?lang=en"/>`,
          `    <xhtml:link rel="alternate" hreflang="x-default" href="${pageUrl}"/>`,
          `    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>`,
          '    <changefreq>monthly</changefreq>',
          '    <priority>1.0</priority>',
          '  </url>',
          '</urlset>',
          '',
        ].join('\n'),
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const siteUrl = (env.VITE_SITE_URL || PLACEHOLDER_SITE_URL).replace(/\/+$/, '')
  const base = normalizeBase(env.VITE_BASE || '/')

  return {
    base,
    // Keep every illustration a real file: cacheable, and never bundled into the JavaScript.
    build: { assetsInlineLimit: 0 },
    plugins: [react(), tailwindcss(), seoFiles(siteUrl, base)],
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
  }
})
