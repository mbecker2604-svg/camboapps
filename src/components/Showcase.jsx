import { useEffect, useRef, useState } from 'react'
import Icon from './Icon.jsx'
import { href } from '../router.js'
import { prefillContact } from '../prefill.js'

// Fiktive Beispielprojekte – klar als Beispiel gekennzeichnet, keine echten Kunden.
// Sobald echte Projekte da sind, können sie hier ergänzt oder ersetzt werden.

/* ---------- Demo 1: Handwerker-Website (Mini-Website zum Durchklicken) ---------- */

// Kleine Holz-Illustrationen statt Fotos (bei echten Kunden: echte Fotos!)
function Illu({ kind, tone = 0 }) {
  const w = ['#c49a6c', '#b07d4f', '#d9b991'][tone % 3]
  const d = ['#6d4423', '#4a2f17', '#8a5a2b'][tone % 3]
  return (
    <svg className="illu" viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style={tone === 2 ? { transform: "scaleX(-1)" } : undefined}>
      <rect width="160" height="100" fill="#f3e7d8" />
      <rect y="78" width="160" height="22" fill="#e3d0b8" />
      {kind === 'kuechen' && (
        <>
          <rect x="18" y="14" width="40" height="26" rx="2" fill="#cfe6f5" stroke="#fff" strokeWidth="2" />
          <rect x="70" y="12" width="74" height="22" rx="2" fill={w} />
          <path d="M107 12v22" stroke={d} strokeWidth="1.5" />
          <rect x="12" y="52" width="136" height="6" fill={d} />
          <rect x="14" y="58" width="132" height="22" fill={w} />
          {[14, 47, 80, 113].map((x) => (
            <g key={x}>
              <rect x={x + 2} y="61" width="29" height="16" rx="1.5" fill="none" stroke={d} strokeWidth="1.2" />
              <rect x={x + 13} y="64" width="7" height="1.6" rx=".8" fill={d} />
            </g>
          ))}
          <rect x="92" y="44" width="16" height="8" rx="1" fill="#9aa7b4" />
          <path d="M100 44v-6h6" fill="none" stroke="#9aa7b4" strokeWidth="2" />
        </>
      )}
      {kind === 'treppen' && (
        <>
          <rect x="128" y="8" width="6" height="72" fill={d} />
          {Array.from({ length: 7 }, (_, i) => (
            <rect key={i} x={22 + i * 15} y={70 - i * 9} width="22" height="5" rx="1" fill={w} stroke={d} strokeWidth=".8" />
          ))}
          <path d="M24 46 L130 -12" stroke={d} strokeWidth="2.5" />
          {Array.from({ length: 7 }, (_, i) => (
            <path key={i} d={`M${30 + i * 15} ${70 - i * 9} v-${22}`} stroke={d} strokeWidth="1.2" />
          ))}
        </>
      )}
      {kind === 'innenausbau' && (
        <>
          {Array.from({ length: 9 }, (_, i) => (
            <rect key={i} x={8 + i * 16} y="8" width="14" height="70" fill={i % 2 ? w : d} opacity={i % 2 ? 1 : 0.85} />
          ))}
          <rect x="52" y="30" width="56" height="5" fill="#f3e7d8" />
          <rect x="52" y="52" width="56" height="5" fill="#f3e7d8" />
          <rect x="58" y="20" width="8" height="10" fill="#7aa07a" />
          <rect x="70" y="22" width="14" height="8" fill="#f0c987" />
          <rect x="90" y="42" width="10" height="10" fill="#9aa7b4" />
        </>
      )}
      {kind === 'moebel' && (
        <>
          <rect x="30" y="40" width="100" height="6" rx="2" fill={w} stroke={d} />
          <rect x="38" y="46" width="5" height="32" fill={d} />
          <rect x="117" y="46" width="5" height="32" fill={d} />
          <rect x="50" y="26" width="18" height="14" rx="2" fill="#7aa07a" />
          <circle cx="98" cy="34" r="6" fill="#f0c987" />
        </>
      )}
    </svg>
  )
}

const services = {
  kuechen: {
    title: 'Küchen nach Maß',
    lead: 'Jede Küche ein Einzelstück: geplant für Ihren Raum, gebaut in unserer Werkstatt in Sonthofen.',
    points: ['Planung vor Ort mit 3D-Entwurf', 'Massivholz oder furniert, Fronten in Wunschfarbe', 'Einbau inkl. Geräte und Arbeitsplatten'],
  },
  treppen: {
    title: 'Treppen & Geländer',
    lead: 'Vom klassischen Holzstieg bis zur freitragenden Wangentreppe, sicher, langlebig und schön.',
    points: ['Neubau und Renovierung alter Treppen', 'Eiche, Esche, Buche oder Lärche', 'Geländer aus Holz, Edelstahl oder Glas'],
  },
  innenausbau: {
    title: 'Innenausbau',
    lead: 'Wandverkleidungen, Einbauschränke und Türen, die Ihre Räume wärmer und praktischer machen.',
    points: ['Einbauschränke unter Dachschrägen', 'Wand- und Deckenverkleidungen', 'Innentüren und Zargen'],
  },
  moebel: {
    title: 'Möbel & Reparatur',
    lead: 'Tische, Bänke und Lieblingsstücke, neu gebaut oder liebevoll restauriert.',
    points: ['Esstische aus heimischem Holz', 'Restaurierung alter Möbel', 'Kleinreparaturen schnell erledigt'],
  },
}

const refs = [
  { kind: 'kuechen', tone: 0, title: 'Landhausküche in Eiche', place: 'Wertach' },
  { kind: 'treppen', tone: 1, title: 'Wangentreppe Esche', place: 'Immenstadt' },
  { kind: 'innenausbau', tone: 2, title: 'Wohnwand mit Regal', place: 'Kempten' },
  { kind: 'kuechen', tone: 2, title: 'Moderne Grifflos-Küche', place: 'Oberstdorf' },
  { kind: 'moebel', tone: 0, title: 'Esstisch Altholz', place: 'Sonthofen' },
  { kind: 'treppen', tone: 0, title: 'Treppe mit Glasgeländer', place: 'Fischen' },
]

const NAV = [
  ['start', 'Start'],
  ['leistungen', 'Leistungen'],
  ['referenzen', 'Referenzen'],
  ['ueber', 'Über uns'],
  ['kontakt', 'Kontakt'],
]

function WebsiteDemo() {
  const [view, setView] = useState('desktop')
  const [hist, setHist] = useState(['start'])
  const [menu, setMenu] = useState(false)
  const [filter, setFilter] = useState('alle')
  const [lightbox, setLightbox] = useState(null)
  const [call, setCall] = useState(false)
  const [form, setForm] = useState({ name: '', topic: 'Küchen nach Maß', msg: '' })
  const [sent, setSent] = useState(false)
  const scrollRef = useRef(null)
  const page = hist[hist.length - 1]

  const go = (p, extra) => {
    setHist((h) => [...h, p])
    setMenu(false)
    setLightbox(null)
    if (extra?.topic) setForm((f) => ({ ...f, topic: extra.topic }))
    if (p === 'kontakt') setSent(false)
    scrollRef.current?.scrollTo({ top: 0 })
  }
  const back = () => {
    if (hist.length > 1) {
      setHist((h) => h.slice(0, -1))
      scrollRef.current?.scrollTo({ top: 0 })
    }
  }
  const url = `beispiel.camboapps.de/schreinerei${page === 'start' ? '' : '/' + page.replace('svc-', '')}`
  const svcKey = page.startsWith('svc-') ? page.slice(4) : null
  const svc = svcKey && services[svcKey]
  const active = svcKey ? 'leistungen' : page
  const shown = refs.filter((r) => filter === 'alle' || r.kind === filter)

  return (
    <div className="demo-web-wrap">
      <div className="demo-switch" role="tablist" aria-label="Ansicht">
        <button className={view === 'desktop' ? 'is-on' : ''} onClick={() => setView('desktop')} aria-selected={view === 'desktop'} role="tab">
          Computer
        </button>
        <button className={view === 'mobile' ? 'is-on' : ''} onClick={() => setView('mobile')} aria-selected={view === 'mobile'} role="tab">
          Handy
        </button>
      </div>
      <div className={`browser is-${view}`}>
        <div className="browser-bar">
          <span />
          <span />
          <span />
          <button className="browser-back" onClick={back} disabled={hist.length < 2} aria-label="Zurück">
            ‹
          </button>
          <div className="browser-url" key={url}>
            🔒 {url}
          </div>
        </div>
        <div className="ws" ref={scrollRef}>
          <header className="ws-head">
            <button className="ws-brand" onClick={() => go('start')}>
              <span className="ws-logo">A</span>
              <span>
                Schreinerei Alpholz
                <small>Meisterbetrieb · Oberallgäu</small>
              </span>
            </button>
            <nav className={menu ? 'is-open' : ''}>
              {NAV.map(([id, label]) => (
                <button key={id} className={active === id ? 'is-on' : ''} onClick={() => go(id)}>
                  {label}
                </button>
              ))}
            </nav>
            <button className="ws-burger" onClick={() => setMenu((m) => !m)} aria-label="Menü">
              {menu ? '✕' : '☰'}
            </button>
          </header>

          <div className="ws-page" key={page + filter}>
            {page === 'start' && (
              <>
                <div className="ws-hero">
                  <Illu kind="kuechen" tone={1} />
                  <div className="ws-hero-text">
                    <p>Meisterbetrieb im Oberallgäu seit drei Generationen</p>
                    <h4>Möbel nach Maß, gebaut für Generationen.</h4>
                    <div className="ws-btns">
                      <button className="ws-btn" onClick={() => setCall(true)}>
                        📞 Jetzt anrufen
                      </button>
                      <button className="ws-btn ws-btn-ghost" onClick={() => go('kontakt')}>
                        Angebot anfragen
                      </button>
                    </div>
                  </div>
                </div>
                <p className="ws-kicker">Was wir für Sie bauen</p>
                <div className="ws-tiles">
                  {Object.entries(services).map(([k, s], i) => (
                    <button key={k} className="ws-tile" onClick={() => go(`svc-${k}`)}>
                      <Illu kind={k} tone={i} />
                      <span>{s.title} ›</span>
                    </button>
                  ))}
                </div>
                <div className="ws-usp">
                  <span>🌲 Holz aus der Region</span>
                  <span>📐 Planung vor Ort</span>
                  <span>🛠️ Eigene Werkstatt</span>
                </div>
                <p className="ws-area">Im Einsatz zwischen Oberstdorf, Sonthofen und Kempten</p>
              </>
            )}

            {page === 'leistungen' && (
              <>
                <h4>Unsere Leistungen</h4>
                <div className="ws-list-cards">
                  {Object.entries(services).map(([k, s], i) => (
                    <button key={k} className="ws-list-card" onClick={() => go(`svc-${k}`)}>
                      <Illu kind={k} tone={i} />
                      <span>
                        <strong>{s.title}</strong>
                        <small>{s.lead}</small>
                      </span>
                      <em>›</em>
                    </button>
                  ))}
                </div>
              </>
            )}

            {svc && (
              <>
                <button className="ws-crumb" onClick={() => go('leistungen')}>
                  ‹ Alle Leistungen
                </button>
                <div className="ws-detail-hero">
                  <Illu kind={svcKey} tone={1} />
                </div>
                <h4>{svc.title}</h4>
                <p className="ws-lead">{svc.lead}</p>
                <ul className="ws-checks">
                  {svc.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <p className="ws-kicker">Passende Referenzen</p>
                <div className="ws-gallery ws-gallery-sm">
                  {refs
                    .filter((r) => r.kind === svcKey)
                    .map((r) => (
                      <button key={r.title} onClick={() => setLightbox(r)}>
                        <Illu kind={r.kind} tone={r.tone} />
                      </button>
                    ))}
                </div>
                <button className="ws-btn ws-btn-solid" onClick={() => go('kontakt', { topic: svc.title })}>
                  Angebot für {svc.title} anfragen
                </button>
              </>
            )}

            {page === 'referenzen' && (
              <>
                <h4>Referenzen</h4>
                <div className="ws-chips">
                  {[['alle', 'Alle'], ['kuechen', 'Küchen'], ['treppen', 'Treppen'], ['innenausbau', 'Innenausbau'], ['moebel', 'Möbel']].map(([k, l]) => (
                    <button key={k} className={filter === k ? 'is-on' : ''} onClick={() => setFilter(k)}>
                      {l}
                    </button>
                  ))}
                </div>
                <div className="ws-gallery">
                  {shown.map((r) => (
                    <button key={r.title} onClick={() => setLightbox(r)}>
                      <Illu kind={r.kind} tone={r.tone} />
                      <span>
                        {r.title}
                        <small>{r.place}</small>
                      </span>
                    </button>
                  ))}
                </div>
              </>
            )}

            {page === 'ueber' && (
              <>
                <h4>Über uns</h4>
                <p className="ws-lead">
                  Seit drei Generationen bauen wir in Sonthofen Möbel, Küchen und Treppen, mit Holz aus den Wäldern der
                  Region und einem Team aus sechs Schreinerinnen und Schreinern.
                </p>
                <div className="ws-team">
                  {['Meister', 'Gesellin', 'Geselle', 'Azubi'].map((r, i) => (
                    <div key={r}>
                      <span className={`ws-avatar a${i}`}>{['JA', 'LB', 'TK', 'MS'][i]}</span>
                      <small>{r}</small>
                    </div>
                  ))}
                </div>
                <div className="ws-hours">
                  <strong>Öffnungszeiten Werkstatt</strong>
                  <span>Mo–Do 7:00–17:00 · Fr 7:00–13:00</span>
                </div>
                <div className="ws-map">
                  <span>📍</span>
                  <small>Kartenausschnitt (in der echten Website mit Anfahrtsbeschreibung)</small>
                </div>
              </>
            )}

            {page === 'kontakt' && (
              <>
                <h4>Anfrage stellen</h4>
                {sent ? (
                  <div className="ws-sent">
                    <span>✓</span>
                    <strong>Danke{form.name ? `, ${form.name}` : ''}!</strong>
                    <small>Ihre Anfrage zu „{form.topic}“ ist angekommen. Wir melden uns meist am nächsten Werktag.</small>
                    <button className="ws-btn ws-btn-solid" onClick={() => go('start')}>
                      Zur Startseite
                    </button>
                  </div>
                ) : (
                  <form
                    className="ws-form"
                    onSubmit={(e) => {
                      e.preventDefault()
                      setSent(true)
                    }}
                  >
                    <input placeholder="Ihr Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                    <select value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })}>
                      {Object.values(services).map((s) => (
                        <option key={s.title}>{s.title}</option>
                      ))}
                    </select>
                    <textarea placeholder="Was dürfen wir für Sie bauen?" rows={3} value={form.msg} onChange={(e) => setForm({ ...form, msg: e.target.value })} />
                    <button className="ws-btn ws-btn-solid" type="submit">
                      Anfrage senden
                    </button>
                    <small className="ws-demo-note">Demo – es wird nichts verschickt.</small>
                  </form>
                )}
              </>
            )}
          </div>

          <footer className="ws-foot">
            <span>Schreinerei Alpholz · Sonthofen</span>
            <span>Impressum · Datenschutz</span>
          </footer>

        </div>
          {lightbox && (
          <div className="ws-overlay" onClick={() => setLightbox(null)}>
            <div className="ws-lightbox" onClick={(e) => e.stopPropagation()}>
              <Illu kind={lightbox.kind} tone={lightbox.tone} />
              <p>
                <strong>{lightbox.title}</strong> · {lightbox.place}
              </p>
              <button className="ws-btn ws-btn-solid" onClick={() => go('kontakt', { topic: services[lightbox.kind].title })}>
                So etwas möchte ich auch
              </button>
              <button className="ws-close" onClick={() => setLightbox(null)} aria-label="Schließen">
                ✕
              </button>
            </div>
          </div>
        )}
        {call && (
          <div className="ws-overlay" onClick={() => setCall(false)}>
            <div className="ws-lightbox ws-call" onClick={(e) => e.stopPropagation()}>
              <span className="ws-ring">📞</span>
              <strong>Anruf bei Schreinerei Alpholz</strong>
              <small>Auf dem Handy startet jetzt direkt der Anruf. (Demo)</small>
              <button className="ws-btn ws-btn-solid" onClick={() => setCall(false)}>
                Schließen
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

/* ---------- Demo 2: Digitaler Auftragszettel ---------- */
const jobs = [
  { id: 1, time: '08:00', title: 'Steckdosen erweitern', place: 'Musterweg 3, Kempten', tasks: ['3 Steckdosen Küche setzen', 'Leitung prüfen', 'Abdeckungen montieren'] },
  { id: 2, time: '10:30', title: 'Wallbox installieren', place: 'Beispielstraße 12, Waltenhofen', tasks: ['Zuleitung legen', 'Wallbox montieren', 'Messprotokoll erstellen'] },
  { id: 3, time: '14:00', title: 'E-Check Büro', place: 'Testgasse 7, Kempten', tasks: ['Sichtprüfung', 'Messung aller Stromkreise', 'Prüfplakette anbringen'] },
]

function JobDemo() {
  const [open, setOpen] = useState(null)
  const [done, setDone] = useState({})
  const [checked, setChecked] = useState({})
  const [signed, setSigned] = useState(false)
  const [photo, setPhoto] = useState(false)
  const job = jobs.find((j) => j.id === open)
  const allChecked = job && job.tasks.every((_, i) => checked[`${job.id}-${i}`])

  const close = () => {
    setOpen(null)
    setSigned(false)
    setPhoto(false)
  }

  return (
    <div className="phone demo-phone">
      <div className="phone-notch" />
      <div className="app">
        {!job ? (
          <div className="app-screen" key="list">
            <div className="app-top">
              <small>Elektro Funkenflug</small>
              <strong>Heute · {jobs.length - Object.keys(done).length} offen</strong>
            </div>
            {jobs.map((j) => (
              <button key={j.id} className={`app-job ${done[j.id] ? 'is-done' : ''}`} onClick={() => setOpen(j.id)}>
                <span className="app-time">{j.time}</span>
                <span>
                  <strong>{j.title}</strong>
                  <small>{j.place}</small>
                </span>
                <span className="app-status">{done[j.id] ? '✓' : '›'}</span>
              </button>
            ))}
            <p className="app-hint">Tippen Sie auf einen Auftrag</p>
          </div>
        ) : done[job.id] ? (
          <div className="app-screen app-done" key="done">
            <div className="app-done-icon">
              <Icon name="check" size={30} />
            </div>
            <strong>Auftrag erledigt</strong>
            <small>Bericht als PDF ans Büro gesendet</small>
            <button className="app-btn" onClick={close}>
              Zurück zur Übersicht
            </button>
          </div>
        ) : (
          <div className="app-screen" key={`job-${job.id}`}>
            <button className="app-back" onClick={close}>
              ‹ Aufträge
            </button>
            <div className="app-top">
              <small>
                {job.time} · {job.place}
              </small>
              <strong>{job.title}</strong>
            </div>
            {job.tasks.map((t, i) => {
              const k = `${job.id}-${i}`
              return (
                <button key={k} className={`app-task ${checked[k] ? 'is-on' : ''}`} onClick={() => setChecked({ ...checked, [k]: !checked[k] })}>
                  <span className="app-box">{checked[k] ? '✓' : ''}</span>
                  {t}
                </button>
              )
            })}
            <div className="app-row">
              <button className={`app-chip ${photo ? 'is-on' : ''}`} onClick={() => setPhoto(true)}>
                📷 {photo ? '2 Fotos' : 'Foto'}
              </button>
              <button className={`app-chip ${signed ? 'is-on' : ''}`} onClick={() => setSigned(true)}>
                ✍️ Unterschrift
              </button>
            </div>
            <div className={`app-sign ${signed ? 'is-on' : ''}`}>
              <svg viewBox="0 0 200 50" aria-hidden="true">
                <path d="M8 36 C 22 10, 30 44, 44 24 S 62 12, 70 30 S 92 40, 100 20 C 106 8, 118 40, 130 26 S 150 18, 160 30 L 190 28" />
              </svg>
              {!signed && <span>Kunde unterschreibt hier</span>}
            </div>
            <button className="app-btn" disabled={!allChecked || !signed} onClick={() => setDone({ ...done, [job.id]: true })}>
              {allChecked && signed ? 'Auftrag abschließen' : 'Aufgaben abhaken & unterschreiben'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

/* ---------- Demo 3: Lokaler KI-Assistent ---------- */
const chat = [
  {
    q: 'Was kostet bei uns die Wartung einer Gastherme?',
    a: 'Laut Preisliste 2026 (Seite 4) berechnen wir für die Wartung einer Gastherme pauschal 149 € netto, inklusive Abgasmessung. Ersatzteile werden zusätzlich nach Verbrauch abgerechnet.',
    src: 'Preisliste_2026.pdf, S. 4',
  },
  {
    q: 'Schreib Frau Berger eine Antwort: Termin am Donnerstag muss auf Montag verschoben werden.',
    a: 'Sehr geehrte Frau Berger, leider müssen wir den Termin am Donnerstag verschieben. Wir würden gern am Montag um 9:00 Uhr zu Ihnen kommen. Passt Ihnen das? Wir bitten um Entschuldigung für die Umstände. Freundliche Grüße, Ihr Team von Sanitär Quellklar',
    src: 'Entwurf, bitte vor dem Senden prüfen',
  },
  {
    q: 'Haben wir noch Kartuschen für die Küchenarmatur auf Lager?',
    a: 'Ja. Laut Lagerliste vom Montag sind 6 Stück der 35-mm-Kartusche vorrätig, Lagerplatz Regal B3. Mindestbestand ist 4 Stück.',
    src: 'Lagerliste_KW49.xlsx',
  },
]

function AiDemo() {
  const [msgs, setMsgs] = useState([])
  const [typing, setTyping] = useState(null)
  const boxRef = useRef(null)
  const timer = useRef(null)

  useEffect(() => () => clearInterval(timer.current), [])
  useEffect(() => {
    boxRef.current?.scrollTo({ top: boxRef.current.scrollHeight, behavior: 'smooth' })
  }, [msgs, typing])

  const ask = (item) => {
    if (typing) return
    setMsgs((m) => [...m, { role: 'user', text: item.q }])
    let i = 0
    setTyping({ text: '', src: item.src })
    clearInterval(timer.current)
    setTimeout(() => {
      timer.current = setInterval(() => {
        i += 3
        setTyping({ text: item.a.slice(0, i), src: item.src })
        if (i >= item.a.length) {
          clearInterval(timer.current)
          setTyping(null)
          setMsgs((m) => [...m, { role: 'ai', text: item.a, src: item.src }])
        }
      }, 18)
    }, 500)
  }

  const asked = new Set(msgs.filter((m) => m.role === 'user').map((m) => m.text))

  return (
    <div className="ai">
      <div className="ai-head">
        <span className="ai-dot" />
        <strong>Büro-Assistent</strong>
        <span className="ai-local">🔒 läuft lokal im Betrieb</span>
      </div>
      <div className="ai-body" ref={boxRef}>
        {msgs.length === 0 && !typing && <p className="ai-empty">Wählen Sie unten eine Frage, die Mitarbeitende typischerweise stellen.</p>}
        {msgs.map((m, i) => (
          <div key={i} className={`ai-msg ${m.role}`}>
            <p>{m.text}</p>
            {m.src && <small>📄 {m.src}</small>}
          </div>
        ))}
        {typing && (
          <div className="ai-msg ai">
            <p>
              {typing.text || <span className="ai-dots">…</span>}
              <span className="ai-caret" />
            </p>
          </div>
        )}
      </div>
      <div className="ai-chips">
        {chat.map((c) => (
          <button key={c.q} disabled={!!typing || asked.has(c.q)} onClick={() => ask(c)}>
            {c.q}
          </button>
        ))}
        {asked.size === chat.length && !typing && (
          <button className="ai-reset" onClick={() => setMsgs([])}>
            Neu starten
          </button>
        )}
      </div>
    </div>
  )
}

const examples = [
  {
    id: 'website',
    tab: 'Handwerker-Website',
    company: 'Schreinerei Alpholz',
    kind: 'Webseite',
    title: 'Eine Website, die Anrufe bringt',
    situation: 'Ein Schreinerbetrieb mit sechs Mitarbeitenden wird online kaum gefunden, die alte Seite ist auf dem Handy nicht lesbar.',
    solution: 'Klare Startseite mit Anruf-Knopf, eigene Seiten pro Leistung, Referenz-Galerie mit Filter und Großansicht, „Über uns“ mit Team und Öffnungszeiten und ein Anfrageformular, das die gewünschte Leistung gleich mitnimmt. Perfekt auf dem Handy.',
    package: 'Paket „Handwerk Standard“',
    price: '1.490 €',
    benefit: 'Mehr Anfragen aus der Region, weniger Erklärungsbedarf am Telefon.',
    Demo: WebsiteDemo,
  },
  {
    id: 'auftrag',
    tab: 'Digitaler Auftragszettel',
    company: 'Elektro Funkenflug',
    kind: 'Web-App',
    title: 'Schluss mit Zettelwirtschaft',
    situation: 'Ein Elektrobetrieb schreibt Aufträge auf Papier. Zettel gehen verloren, abends wird alles noch einmal abgetippt.',
    solution: 'Eine Web-App fürs Handy: Aufträge des Tages, Aufgaben abhaken, Fotos, Unterschrift des Kunden, und der Bericht geht automatisch als PDF ans Büro.',
    package: 'Paket „Web-App Start“',
    price: 'ab 6.900 €',
    benefit: 'Spart pro Monteur täglich Schreibarbeit, nichts geht mehr verloren. Möglicherweise förderfähig über den Digitalbonus.',
    Demo: JobDemo,
  },
  {
    id: 'ki',
    tab: 'KI-Assistent',
    company: 'Sanitär Quellklar',
    kind: 'Lokale KI',
    title: 'Das Betriebswissen auf Knopfdruck',
    situation: 'Im Büro wird ständig nach Preisen, Lagerbeständen und Vorlagen gesucht. Kundendaten sollen aber nicht in fremde Clouds.',
    solution: 'Ein lokaler KI-Assistent, der Preislisten, Lagerlisten und Vorlagen kennt, Fragen beantwortet, die Quelle nennt und Antwort-E-Mails entwirft.',
    package: 'Paket „KI-Assistent mit Ihren Dokumenten“',
    price: 'ab 3.900 €',
    benefit: 'Schnelle Antworten im Büroalltag, und die Daten bleiben im Haus. KI-Projekte sind oft förderfähig.',
    Demo: AiDemo,
  },
]

export default function Showcase({ page = false }) {
  const [active, setActive] = useState(examples[0].id)
  const ex = examples.find((e) => e.id === active)
  const Demo = ex.Demo
  return (
    <section className={`section ${page ? 'page-showcase' : ''}`} id="beispiele">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">Beispiele</p>
          {page ? <h1>So könnte Ihr Projekt aussehen</h1> : <h2>So könnte Ihr Projekt aussehen</h2>}
          <p className="section-lead">
            Drei typische Projekte für Betriebe aus der Region, zum Ausprobieren. Die Firmen sind erfunden, die Lösungen
            sind genau so umsetzbar.
          </p>
        </div>

        <div className="ex-tabs reveal" role="tablist" aria-label="Beispielprojekte">
          {examples.map((e) => (
            <button key={e.id} role="tab" aria-selected={active === e.id} className={`ex-tab ${active === e.id ? 'is-on' : ''}`} onClick={() => setActive(e.id)}>
              <small>{e.kind}</small>
              {e.tab}
            </button>
          ))}
        </div>

        <div className="ex" key={ex.id}>
          <div className="ex-text">
            <span className="ex-badge">Fiktives Beispiel · {ex.company}</span>
            <h3>{ex.title}</h3>
            <dl>
              <dt>Ausgangslage</dt>
              <dd>{ex.situation}</dd>
              <dt>Lösung</dt>
              <dd>{ex.solution}</dd>
              <dt>Nutzen</dt>
              <dd>{ex.benefit}</dd>
            </dl>
            <p className="ex-price">
              {ex.package}: <strong>{ex.price}</strong>
            </p>
            <a
              className="btn"
              href={href('/#kontakt')}
              onClick={(e) => prefillContact(`Hallo Herr Becker,\n\nich habe das Beispiel „${ex.tab}“ gesehen. So etwas könnte ich mir für meinen Betrieb vorstellen.\n\nKurz zu meinem Betrieb:\n`, ex.tab, e)}
            >
              So etwas für meinen Betrieb <Icon name="arrow" size={18} />
            </a>
          </div>
          <div className="ex-demo">
            <Demo />
            <p className="ex-try">
              <Icon name="spark" size={14} /> Zum Ausprobieren: einfach klicken
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
