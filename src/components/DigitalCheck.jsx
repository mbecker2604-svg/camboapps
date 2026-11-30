import { useEffect, useMemo, useRef, useState } from 'react'
import Icon from './Icon.jsx'
import { digitalCheck as dc, industries, offerOptions, launchOffer } from '../content.js'
import { offerOpen } from './Sections.jsx'
import { href } from '../router.js'
import { prefillContact } from '../prefill.js'

const answers = [
  { id: 'yes', label: 'Ja', score: 2 },
  { id: 'partly', label: 'Teilweise', score: 1 },
  { id: 'no', label: 'Nein', score: 0 },
  { id: 'na', label: 'Brauchen wir nicht', score: null },
]

const STEPS = ['Branche', 'Ist-Zustand', 'Ihre Wünsche', 'Ergebnis']

function Steps({ step }) {
  return (
    <ol className="dc-steps">
      {STEPS.map((s, i) => (
        <li key={s} className={i === step ? 'is-on' : i < step ? 'is-done' : ''}>
          <span>{i < step ? '✓' : i + 1}</span>
          {s}
        </li>
      ))}
    </ol>
  )
}

export default function DigitalCheck({ page = false }) {
  const [step, setStep] = useState(0)
  const [industry, setIndustry] = useState(null)
  const [size, setSize] = useState(null)
  const [ans, setAns] = useState({})
  const [wishes, setWishes] = useState({})
  const boxRef = useRef(null)
  const first = useRef(true)

  // Bei jedem Schritt an den Anfang des Checks scrollen (wichtig auf dem Handy)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    const el = boxRef.current
    if (el && el.getBoundingClientRect().top < 0) {
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 90, behavior: 'smooth' })
    }
  }, [step])

  const answered = dc.questions.filter((q) => ans[q.id]).length
  const ind = industries.find((i) => i.id === industry) || industries[industries.length - 1]

  const result = useMemo(() => {
    let sum = 0
    let max = 0
    const prio = {}
    const add = (id, p) => (prio[id] = Math.max(prio[id] || 0, p))
    dc.questions.forEach((q) => {
      const a = answers.find((x) => x.id === ans[q.id])
      if (!a || a.score === null) return
      sum += a.score
      max += 2
      if (a.score === 0) add(q.gap, 2)
      if (a.score === 1) add(q.gap, 1)
    })
    Object.keys(wishes).forEach((w) => wishes[w] && w !== 'unsure' && add(w, 3))
    // App enthält Termine, News und Bestellungen → doppelte Empfehlungen zusammenfassen
    if (prio.siteapp) {
      ;['site', 'booking'].forEach((k) => delete prio[k])
    }
    let list = Object.entries(prio)
      .sort((a, b) => b[1] - a[1])
      .map(([id, p]) => ({ id, p, ...offerOptions[id] }))
      .filter((o) => o.title)
    if (list.length === 0) list = [{ id: 'care', p: 1, ...offerOptions.care }]
    const pct = max ? Math.round((sum / max) * 100) : 0
    const level = pct >= 70 ? 'Digital gut aufgestellt' : pct >= 35 ? 'Gute Basis mit Potenzial' : 'Viel Luft nach oben'
    const transactional = ['booking', 'shop', 'siteapp'].some((k) => prio[k])
    const bfsgRelevant = transactional || prio.a11y
    const fundable = size !== 'mid' && list.some((o) => ['jobs', 'portal', 'ai', 'siteapp'].includes(o.id))
    return { pct, level, list: list.slice(0, 5), bfsgRelevant, transactional, fundable }
  }, [ans, wishes, size])

  const summary = () => {
    const w = dc.wishes.filter((x) => wishes[x.id]).map((x) => x.label)
    return (
      `Hallo Herr Becker,\n\nich habe den Digital-Check gemacht:\n` +
      `- Branche: ${ind.label}${size ? `, ${dc.sizes.find((s) => s.id === size).label}` : ''}\n` +
      `- Ergebnis: ${result.pct} % (${result.level})\n` +
      (w.length ? `- Wünsche: ${w.join(', ')}\n` : '') +
      `- Empfehlungen: ${result.list.map((o) => o.title).join(', ')}\n` +
      (offerOpen() ? `\nIch interessiere mich für das Startangebot inkl. Digital-Check-Gespräch.\n` : '') +
      `\nGerne möchte ich das Ergebnis besprechen.\n`
    )
  }

  const reset = () => {
    setStep(0)
    setAns({})
    setWishes({})
    setIndustry(null)
    setSize(null)
  }

  return (
    <section className="section" id="digital-check">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">Digital-Check</p>
          {page ? <h1>Wie digital ist Ihr Betrieb?</h1> : <h2>Wie digital ist Ihr Betrieb?</h2>}
          <p className="section-lead">
            In drei Minuten zur ehrlichen Einschätzung: wo Sie stehen, was Sie brauchen und welche Lösung zu Ihrem
            Betrieb passt. Kostenlos und ohne Anmeldung.
          </p>
        </div>

        <div className="dc reveal" ref={boxRef}>
          <Steps step={step} />

          {step === 0 && (
            <div className="dc-panel" key="s0">
              <h3>In welcher Branche sind Sie tätig?</h3>
              <div className="dc-grid">
                {industries.map((i) => (
                  <button key={i.id} className={`dc-opt ${industry === i.id ? 'is-on' : ''}`} onClick={() => setIndustry(i.id)}>
                    {i.label}
                  </button>
                ))}
              </div>
              <h3>Wie groß ist Ihr Betrieb?</h3>
              <div className="dc-grid dc-grid-3">
                {dc.sizes.map((s) => (
                  <button key={s.id} className={`dc-opt ${size === s.id ? 'is-on' : ''}`} onClick={() => setSize(s.id)}>
                    {s.label}
                  </button>
                ))}
              </div>
              <div className="dc-nav">
                <span />
                <button className="btn" disabled={!industry || !size} onClick={() => setStep(1)}>
                  Weiter <Icon name="arrow" size={18} />
                </button>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="dc-panel" key="s1">
              <h3>Wo steht Ihr Betrieb heute?</h3>
              <div className="dc-progress" aria-hidden="true">
                <span style={{ width: `${(answered / dc.questions.length) * 100}%` }} />
              </div>
              <ul className="dc-questions">
                {dc.questions.map((q) => (
                  <li key={q.id} className={ans[q.id] ? 'is-answered' : ''}>
                    <p>{q.q}</p>
                    <div className="dc-answers" role="radiogroup" aria-label={q.q}>
                      {answers
                        .filter((a) => a.id !== 'na' || q.optional)
                        .map((a) => (
                          <button
                            key={a.id}
                            role="radio"
                            aria-checked={ans[q.id] === a.id}
                            className={`dc-ans a-${a.id} ${ans[q.id] === a.id ? 'is-on' : ''}`}
                            onClick={() => setAns({ ...ans, [q.id]: a.id })}
                          >
                            {a.label}
                          </button>
                        ))}
                    </div>
                  </li>
                ))}
              </ul>
              <div className="dc-nav">
                <button className="btn btn-ghost" onClick={() => setStep(0)}>
                  Zurück
                </button>
                <button className="btn" disabled={answered < dc.questions.length} onClick={() => setStep(2)}>
                  {answered < dc.questions.length ? `Noch ${dc.questions.length - answered} Fragen` : 'Weiter'} <Icon name="arrow" size={18} />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="dc-panel" key="s2">
              <h3>Was glauben Sie, was Ihr Betrieb braucht?</h3>
              <p className="dc-sub">Mehrfachauswahl. Kein Problem, wenn Sie es noch nicht wissen.</p>
              <div className="dc-grid dc-wishes">
                {dc.wishes.map((w) => (
                  <button
                    key={w.id}
                    className={`dc-opt dc-wish ${wishes[w.id] ? 'is-on' : ''}`}
                    onClick={() => setWishes({ ...wishes, [w.id]: !wishes[w.id] })}
                    aria-pressed={!!wishes[w.id]}
                  >
                    <span className="dc-box">{wishes[w.id] ? '✓' : ''}</span>
                    {w.label}
                  </button>
                ))}
              </div>
              <div className="dc-nav">
                <button className="btn btn-ghost" onClick={() => setStep(1)}>
                  Zurück
                </button>
                <button className="btn" onClick={() => setStep(3)}>
                  Ergebnis anzeigen <Icon name="arrow" size={18} />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="dc-panel dc-result" key="s3">
              <div className="dc-score">
                <div className="dc-gauge" style={{ '--p': result.pct }}>
                  <span>{result.pct}%</span>
                </div>
                <div>
                  <p className="eyebrow">Ihr Ergebnis · {ind.label}</p>
                  <h3>{result.level}</h3>
                  <p className="dc-sub">
                    {result.pct >= 70
                      ? 'Sie sind schon gut unterwegs. Mit ein paar gezielten Schritten holen Sie noch mehr heraus.'
                      : result.pct >= 35
                        ? 'Die Grundlage steht. Diese Lösungen würden Ihnen im Alltag am meisten bringen:'
                        : 'Hier steckt viel Potenzial. Schon wenige Schritte machen einen spürbaren Unterschied:'}
                  </p>
                </div>
              </div>

              <h4 className="dc-h4">Unsere Empfehlungen für Sie</h4>
              <div className="dc-recos">
                {result.list.map((o, i) => (
                  <article key={o.id} className={`dc-reco ${i === 0 ? 'is-top' : ''}`} style={{ animationDelay: `${i * 90}ms` }}>
                    {i === 0 && <span className="plan-flag">Top-Empfehlung</span>}
                    <div className="dc-reco-icon">
                      <Icon name={o.icon} size={22} />
                    </div>
                    <div>
                      <strong>{o.title}</strong>
                      <p>{o.text}</p>
                      <span className="dc-price">{o.price}</span>
                    </div>
                  </article>
                ))}
              </div>
              {wishes.site && wishes.siteapp && (
                <p className="dc-note">
                  <strong>Website oder Website + App?</strong> Für die meisten Betriebe reicht zum Start eine gute Website. Eine
                  App lohnt sich, wenn Kunden regelmäßig wiederkommen, z. B. für Vorbestellungen, Termine oder Neuigkeiten.
                </p>
              )}

              <h4 className="dc-h4">Ideen für {ind.label === 'Andere Branche' ? 'Ihren Betrieb' : ind.label}</h4>
              <div className="dc-ideas">
                {ind.ideas.map((idea) => (
                  <div key={idea.title} className="dc-idea">
                    <Icon name={idea.icon} size={18} />
                    <div>
                      <strong>{idea.title}</strong>
                      <p>{idea.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              {(result.bfsgRelevant || result.fundable) && (
                <div className="dc-infos">
                  {result.bfsgRelevant && (
                    <div className="dc-info dc-info-a11y">
                      <strong>Barrierefreiheit beachten</strong>
                      <p>
                        {result.transactional
                          ? 'Mit Online-Terminen, Bestellungen oder einer App bieten Sie Verbrauchern Dienstleistungen im elektronischen Geschäftsverkehr an. Dafür gilt seit 28. Juni 2025 das Barrierefreiheitsstärkungsgesetz. '
                          : 'Seit 28. Juni 2025 gilt das Barrierefreiheitsstärkungsgesetz für viele Online-Angebote. '}
                        {size === 'micro'
                          ? 'Als Kleinstunternehmen (unter 10 Beschäftigte, max. 2 Mio. € Umsatz) sind Sie bei Dienstleistungen in der Regel ausgenommen, barrierefrei lohnt sich trotzdem.'
                          : 'Ihr Betrieb ist größer als ein Kleinstunternehmen, die Ausnahme greift daher nicht.'}
                      </p>
                    </div>
                  )}
                  {result.fundable && (
                    <div className="dc-info dc-info-fund">
                      <strong>Förderung möglich</strong>
                      <p>Digitalisierungsprojekte ab 4.000 € können über den Digitalbonus.Bayern mit bis zu 50 % gefördert werden.</p>
                    </div>
                  )}
                </div>
              )}

              <div className="dc-cta">
                <a className="btn btn-large" href={href('/#kontakt')} onClick={(e) => prefillContact(summary(), 'Digital-Check', e)}>
                  Ergebnis kostenlos besprechen <Icon name="arrow" size={18} />
                </a>
                {offerOpen() && (
                  <span className="dc-offer">
                    <Icon name="spark" size={16} /> Startangebot: {launchOffer.discount} % auf das erste Projekt
                  </span>
                )}
                <button className="dc-restart" onClick={reset}>
                  Check neu starten
                </button>
              </div>
              <p className="dc-disclaimer">Unverbindliche Einschätzung, keine Rechtsberatung.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
