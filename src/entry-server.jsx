// Wird nur beim Build benutzt (scripts/prerender.mjs): erzeugt fertiges HTML pro Seite für Google.
import { renderToString } from 'react-dom/server'
import App from './App.jsx'

export { pages, notFoundPage, SITE, OG_IMAGE } from './seo.js'

export function render(path) {
  return renderToString(<App initialPath={path} />)
}
