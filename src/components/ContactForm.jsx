import { useEffect, useRef, useState } from 'react'
import Icon from './Icon.jsx'
import { contact, launchOffer } from '../content.js'
import { offerOpen } from './Sections.jsx'
import { href, isFileMode } from '../router.js'

const topics = ['Webseite', 'Web-App / digitales Werkzeug', 'Mobile App', 'KI-Beratung / lokale KI', 'Betreuung', 'Etwas anderes']

// Das Formular schickt an /kontakt.php (liegt in public/ und läuft auf jedem Webspace mit PHP).
// Ohne PHP (Vorschau, npm run dev) bietet es stattdessen den Versand per E-Mail-Programm an.
export default function ContactForm() {
  const [status, setStatus] = useState('idle') // idle | sending | ok | error
  const [message, setMessage] = useState('')
  const [topic, setTopic] = useState(topics[0])
  const [startOffer, setStartOffer] = useState(false)
  const [errorText, setErrorText] = useState('')
  const [noServer, setNoServer] = useState(false) // kein PHP erreichbar (lokal / statisches Hosting)
  const lastData = useRef(null)
  const started = useRef(0)
  const formRef = useRef(null)

  useEffect(() => {
    started.current = Date.now()
    const apply = (d) => {
      if (!d || Date.now() - (d.t || 0) > 15000) return
      setMessage(d.message || '')
      if (/Startangebot/.test(d.message || '') || /Startangebot/.test(d.subject || '')) setStartOffer(true)
      setStatus('idle')
      setTimeout(() => formRef.current?.querySelector('textarea')?.focus({ preventScroll: true }), 600)
    }
    apply(window.__camboPrefill)
    const onPrefill = (e) => apply(e.detail)
    window.addEventListener('cambo:prefill', onPrefill)
    return () => window.removeEventListener('cambo:prefill', onPrefill)
  }, [])

  const mailtoFallback = (data) => {
    const body = `${data.get('message')}\n\n${data.get('name')}${data.get('company') ? ', ' + data.get('company') : ''}\n${data.get('phone') || ''}`
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent('Anfrage: ' + data.get('topic'))}&body=${encodeURIComponent(body)}`
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    data.set('elapsed', String(Math.round((Date.now() - started.current) / 1000)))
    if (isFileMode()) {
      mailtoFallback(data)
      return
    }
    lastData.current = data
    setStatus('sending')
    try {
      const res = await fetch('/kontakt.php', { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      const json = await res.json().catch(() => null)
      if (res.ok && json?.ok) {
        setStatus('ok')
        e.target.reset?.()
        setMessage('')
      } else if (!json) {
        // Antwort ist kein JSON → kontakt.php läuft hier nicht (kein PHP, z. B. npm run dev/preview)
        setNoServer(true)
        setErrorText('Das Formular kann hier gerade nicht direkt senden.')
        setStatus('error')
      } else {
        setNoServer(false)
        setErrorText(json.error || 'Die Nachricht konnte nicht gesendet werden.')
        setStatus('error')
      }
    } catch {
      setNoServer(true)
      setErrorText('Das Formular ist hier gerade nicht erreichbar.')
      setStatus('error')
    }
  }

  return (
    <section className="section contact" id="kontakt">
      <div className="container">
        <div className="contact-box contact-grid reveal">
          <div className="contact-glow" aria-hidden="true" />
          <div className="contact-intro">
            <p className="eyebrow">Kontakt</p>
            <h2>Lassen Sie uns reden</h2>
            <p className="section-lead">
              Erzählen Sie mir, wo es in Ihrem Betrieb hakt oder welche Idee Sie haben, ob fertig durchdacht oder nur
              eine Skizze auf dem Bierdeckel. Das Erstgespräch (30 Minuten) ist kostenlos.
            </p>
            <ul className="contact-facts">
              <li>
                <Icon name="clock" size={18} /> Kostenloses Erstgespräch, 30 Minuten
              </li>
              <li>
                <Icon name="pin" size={18} /> Kempten im Allgäu, gern auch per Video
              </li>
              <li>
                <Icon name="mail" size={18} /> <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
              {contact.phone && (
                <li>
                  <Icon name="phone" size={18} /> <a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a>
                </li>
              )}
            </ul>
          </div>

          {status === 'ok' ? (
            <div className="form-success" role="status">
              <div className="form-success-icon">
                <Icon name="check" size={32} />
              </div>
              <h3>Vielen Dank!</h3>
              <p>Ihre Nachricht ist angekommen. Ich melde mich so schnell wie möglich bei Ihnen.</p>
              <button type="button" className="btn btn-ghost" onClick={() => setStatus('idle')}>
                Weitere Nachricht schreiben
              </button>
            </div>
          ) : (
            <form className="form" ref={formRef} onSubmit={onSubmit} noValidate={false}>
              <div className="form-row">
                <label>
                  <span>Name *</span>
                  <input name="name" required maxLength={100} autoComplete="name" />
                </label>
                <label>
                  <span>Betrieb / Firma</span>
                  <input name="company" maxLength={120} autoComplete="organization" />
                </label>
              </div>
              <div className="form-row">
                <label>
                  <span>E-Mail *</span>
                  <input name="email" type="email" required maxLength={150} autoComplete="email" />
                </label>
                <label>
                  <span>Telefon (für Rückruf)</span>
                  <input name="phone" type="tel" maxLength={40} autoComplete="tel" />
                </label>
              </div>
              <label>
                <span>Worum geht es?</span>
                <select name="topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
                  {topics.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
              <label>
                <span>Ihre Nachricht *</span>
                <textarea
                  name="message"
                  required
                  rows={6}
                  maxLength={5000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </label>
              {offerOpen() && (
                <label className="form-check">
                  <input type="checkbox" name="startoffer" checked={startOffer} onChange={(e) => setStartOffer(e.target.checked)} />
                  <span>
                    Ich interessiere mich für das Startangebot ({launchOffer.discount} % für die ersten {launchOffer.total} Kunden).
                  </span>
                </label>
              )}
              {/* Falle für Spam-Bots – für Menschen unsichtbar */}
              <label className="form-hp" aria-hidden="true">
                Website
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
              <p className="form-privacy">
                Mit dem Absenden werden Ihre Angaben zur Bearbeitung der Anfrage verwendet. Mehr dazu in der{' '}
                <a href={href('/datenschutz/')}>Datenschutzerklärung</a>.
              </p>
              {status === 'error' && (
                <div className="form-error" role="alert">
                  <p>
                    {errorText} {noServer ? 'Sie können Ihre Nachricht aber mit einem Klick über Ihr E-Mail-Programm senden.' : 'Bitte versuchen Sie es erneut oder schreiben Sie mir direkt.'}
                  </p>
                  <button type="button" className="btn btn-small" onClick={() => lastData.current && mailtoFallback(lastData.current)}>
                    <Icon name="mail" size={16} /> Mit E-Mail-Programm senden
                  </button>
                </div>
              )}
              <button className="btn btn-large form-submit" type="submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Wird gesendet …' : 'Nachricht senden'} <Icon name="arrow" size={18} />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
