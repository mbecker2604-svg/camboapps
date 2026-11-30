// Erzeugt nach `vite build` für jede Seite fertiges HTML (gut für Google und schnelle erste Anzeige),
// dazu sitemap.xml, robots.txt und 404.html. Wird automatisch von `npm run build` aufgerufen.
import { build } from 'esbuild'
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = process.cwd()
const dist = path.join(root, 'dist')
const tmp = path.join(root, 'node_modules', '.cache', 'prerender')
const entryOut = path.join(tmp, 'entry-server.mjs')

if (!fs.existsSync(path.join(dist, 'index.html'))) {
  console.error('dist/index.html fehlt – bitte zuerst `vite build` ausführen.')
  process.exit(1)
}

// 1) Server-Version der App bündeln
await build({
  entryPoints: [path.join(root, 'src/entry-server.jsx')],
  bundle: true,
  platform: 'node',
  format: 'esm',
  target: 'node18',
  outfile: entryOut,
  jsx: 'automatic',
  loader: { '.js': 'jsx' },
  nodePaths: process.env.NODE_PATH ? process.env.NODE_PATH.split(path.delimiter) : [],
  logLevel: 'warning',
  define: { 'process.env.NODE_ENV': '"production"' },
  // CommonJS-Pakete (react) brauchen in ESM ein require
  banner: { js: "import { createRequire } from 'node:module'; const require = createRequire(import.meta.url);" },
})
const { render, pages, notFoundPage, SITE, OG_IMAGE } = await import(pathToFileURL(entryOut).href + `?t=${Date.now()}`)

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const setAttr = (html, re, value) => html.replace(re, (m, a, _old, b) => `${a}${esc(value)}${b}`)

function pageHtml(page) {
  let html = template
  html = html.replace('<div id="root"></div>', `<div id="root">${render(page.path)}</div>`)
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(page.title)}</title>`)
  html = setAttr(html, /(<meta name="description" content=")([^"]*)(")/, page.description)
  html = setAttr(html, /(<meta property="og:title" content=")([^"]*)(")/, page.title)
  html = setAttr(html, /(<meta property="og:description" content=")([^"]*)(")/, page.description)
  html = setAttr(html, /(<meta property="og:url" content=")([^"]*)(")/, SITE + page.path)
  html = setAttr(html, /(<link rel="canonical" href=")([^"]*)(")/, SITE + page.path)
  html = setAttr(html, /(<meta property="og:image" content=")([^"]*)(")/, OG_IMAGE)
  if (page.type === 'article') html = setAttr(html, /(<meta property="og:type" content=")([^"]*)(")/, 'article')
  if (page.noindex) html = setAttr(html, /(<meta name="robots" content=")([^"]*)(")/, 'noindex, follow')
  const ld = (page.jsonld || [])
    .map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`)
    .join('\n    ')
  html = html.replace('<!--JSONLD-->', '').replace('</head>', ld ? `  ${ld}\n  </head>` : '</head>')
  return html
}

// 2) Seiten schreiben
for (const page of pages) {
  const file = page.path === '/' ? path.join(dist, 'index.html') : path.join(dist, page.path, 'index.html')
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, pageHtml(page))
  console.log('  ✓', page.path)
}
fs.writeFileSync(path.join(dist, '404.html'), pageHtml(notFoundPage))
console.log('  ✓ /404.html')

// 3) Sitemap & robots.txt
const today = new Date().toISOString().slice(0, 10)
const sitemap =
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  pages
    .map((p) => `  <url><loc>${SITE}${p.path}</loc><lastmod>${today}</lastmod><priority>${p.priority || '0.5'}</priority></url>`)
    .join('\n') +
  '\n</urlset>\n'
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap)
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /kontakt.php\n\nSitemap: ${SITE}/sitemap.xml\n`)
console.log('  ✓ sitemap.xml, robots.txt')

fs.rmSync(tmp, { recursive: true, force: true })
console.log(`Fertig: ${pages.length} Seiten vorab erzeugt.`)
