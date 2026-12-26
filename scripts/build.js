import { readFile, writeFile, rm } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'
import { escapeHtml, siteUrl } from './seo.js'

const base = process.env.VITE_BASE_PATH || '/'
const url = siteUrl(base)
const serverOutput = resolve('dist/.prerender')

await build()
try {
  await build({
    build: { ssr: 'src/entry-server.js', outDir: serverOutput, emptyOutDir: false },
  })
  const { render } = await import(pathToFileURL(resolve(serverOutput, 'entry-server.js')).href)
  const template = await readFile('dist/index.html', 'utf8')
  if (!template.includes('<!--app-html-->')) throw new Error('Prerender outlet missing.')
  await writeFile('dist/index.html', template.replace('<!--app-html-->', await render()))
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${escapeHtml(url)}</loc></url>\n</urlset>\n`)
  await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${url}sitemap.xml\n`)
} finally {
  await rm(serverOutput, { recursive: true, force: true })
}
