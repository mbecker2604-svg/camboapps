// Füllt das Kontaktformular vor (z. B. aus dem Preisrechner, Digital-Check oder von einer Preiskarte).
// Gibt es auf der aktuellen Seite schon ein Formular, wird nur dorthin gescrollt statt die Seite zu wechseln.
export function prefillContact(message, subject, event) {
  if (typeof window === 'undefined') return
  const detail = { message, subject, t: Date.now() }
  window.__camboPrefill = detail // falls das Formular erst noch geladen wird (andere Seite)
  window.dispatchEvent(new CustomEvent('cambo:prefill', { detail }))
  const form = document.getElementById('kontakt')
  if (form && event) {
    event.preventDefault()
    form.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
