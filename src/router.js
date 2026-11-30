// Kleiner Router ohne zusätzliche Abhängigkeit.
// Auf dem Webserver: echte Adressen (/ueber-mich/, /wissen/…), gut für Google.
// In der Vorschau (Datei per Doppelklick geöffnet) automatisch mit #, z. B. #/ueber-mich/.

const hasWindow = typeof window !== 'undefined'
export const isFileMode = () => hasWindow && window.location.protocol === 'file:'

// Link-Ziel für ein <a href>. Pfade immer mit Schrägstrich am Ende, z. B. '/ueber-mich/' oder '/#preise'.
export function href(to) {
  return isFileMode() ? `#${to}` : to
}

// Bilder & Dateien aus public/ – absolut auf dem Server, relativ in der Vorschau
export function asset(p) {
  const clean = p.replace(/^\//, '')
  return isFileMode() ? clean : `/${clean}`
}

export function normalize(path) {
  let p = path || '/'
  if (!p.startsWith('/')) p = `/${p}`
  if (!p.endsWith('/')) p = `${p}/`
  return p.replace(/\/{2,}/g, '/')
}

// '/wissen/ki/#abschnitt' → { path: '/wissen/ki/', anchor: 'abschnitt' }
export function parse(full) {
  const [p, anchor = ''] = (full || '/').split('#')
  return { path: normalize(p), anchor }
}

export function currentLocation() {
  if (!hasWindow) return { path: '/', anchor: '' }
  if (isFileMode()) return parse(window.location.hash.slice(1) || '/')
  return parse(window.location.pathname + window.location.hash)
}

export function navigate(to) {
  if (isFileMode()) {
    window.location.hash = to
    return
  }
  window.history.pushState(null, '', to)
  window.dispatchEvent(new Event('cambo:navigate'))
}
