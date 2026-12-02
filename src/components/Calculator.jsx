import { useMemo, useState } from 'react'
import Icon from './Icon.jsx'
import { calculator as c, launchOffer } from '../content.js'
import { offerOpen } from './Sections.jsx'
import { href } from '../router.js'

const eur = (n) => `${Math.round(n).toLocaleString('de-DE')} €`
const round10 = (n) => Math.round(n / 10) * 10

import { prefillContact } from '../prefill.js'

function Check({ checked, onChange, label, price, disabled, note }) {
  return (
    <label className={`calc-check ${checked ? 'is-on' : ''} ${disabled ? 'is-disabled' : ''}`}>
      <input type="checkbox" checked={checked} disabled={disabled} onChange={(e) => onChange(e.target.checked)} />
      <span className="calc-box" aria-hidden="true">
        <Icon name="check" size={14} />
      </span>
      <span className="calc-label">{label}</span>
      <span className="calc-price">{disabled ? 'inklusive' : note || price}</span>
    </label>
  )
}

function Levels({ items, value, onChange }) {
  return (
    <div className="calc-levels" role="radiogroup">
      {items.map((l) => (
        <button
          key={l.id}
          type="button"
          role="radio"
          aria-checked={value === l.id}
          className={`calc-level ${value === l.id ? 'is-on' : ''}`}
          onClick={() => onChange(l.id)}
        >
          <strong>{l.label}</strong>
          <span>{l.hint}</span>
          <em>ab {eur(l.price)}</em>
        </button>
      ))}
    </div>
  )
}

export default function Calculator() {
  const [type, setType] = useState('web')
  const [pages, setPages] = useState(5)
  const [web, setWeb] = useState({ texts: false, cms: false, booking: false, lang: false, move: false })
  const [tool, setTool] = useState('m')
  const [toolX, setToolX] = useState({})
  const [app, setApp] = useState('start')
  const [appX, setAppX] = useState({})
  const [ki, setKi] = useState({ workshop: true, local: true })
  const [care, setCare] = useState('plus')

  const careOptions = c.care.filter((o) => !o.for || o.for.includes(type))
  const careSel = careOptions.find((o) => o.id === care) || careOptions.find((o) => o.price) || careOptions[0]

  const result = useMemo(() => {
    const lines = []
    if (type === 'web') {
      const base = c.webBase(pages)
      lines.push([`${base.name} (${pages} ${pages === 1 ? 'Seite' : 'Seiten'})`, base.price])
      c.webExtras.forEach((x) => {
        if (!web[x.id]) return
        if (x.includedFrom && pages >= x.includedFrom) return
        lines.push([x.label, x.perPage ? x.perPage * pages : x.price])
      })
    }
    if (type === 'tool') {
      const l = c.toolLevels.find((x) => x.id === tool)
      lines.push([l.label, l.price])
      c.toolExtras.forEach((x) => toolX[x.id] && lines.push([x.label, x.price]))
    }
    if (type === 'app') {
      const l = c.appLevels.find((x) => x.id === app)
      lines.push([l.label, l.price])
      c.appExtras.forEach((x) => appX[x.id] && x.includedIn !== app && lines.push([x.label, x.price]))
    }
    if (type === 'ki') {
      c.kiOptions.forEach((x) => ki[x.id] && lines.push([x.label, x.price]))
    }
    const total = lines.reduce((s, [, p]) => s + p, 0)
    return { lines, total, isFrom: type !== 'web' }
  }, [type, pages, web, tool, toolX, app, appX, ki])

  const offer = offerOpen()
  const startPrice = round10((result.total * (100 - launchOffer.discount)) / 100)
  const fundable = type !== 'web' && result.total >= c.fundingThreshold
  const hardware = type === 'ki' && ki.local

  const summary = () => {
    const typeLabel = c.types.find((t) => t.id === type).label
    const rows = result.lines.map(([l, p]) => `- ${l}: ${eur(p)}`).join('\n')
    return (
      `Hallo Herr Becker,\n\nich interessiere mich für folgendes Projekt (${typeLabel}):\n${rows}\n` +
      `Richtpreis laut Preisrechner: ${result.isFrom ? 'ab ' : ''}${eur(result.total)}` +
      (careSel.price ? `\nBetreuung: ${careSel.label} (${eur(careSel.price)}/Monat)` : '') +
      (offer ? `\nIch interessiere mich für das Startangebot.` : '') +
      `\n\nKurz zu mir und meinem Unternehmen:\n`
    )
  }

  return (
    <section className="section" id="preisrechner">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">Preisrechner</p>
          <h2>Was kostet mein Projekt?</h2>
          <p className="section-lead">
            In einer Minute zum Richtpreis. Unverbindlich, ohne Anmeldung, und das Ergebnis können Sie direkt als
            Anfrage schicken.
          </p>
        </div>

        <div className="calc reveal">
          <div className="calc-form">
            <div className="calc-types" role="tablist" aria-label="Projektart">
              {c.types.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={type === t.id}
                  className={`calc-type ${type === t.id ? 'is-on' : ''}`}
                  onClick={() => setType(t.id)}
                >
                  <Icon name={t.icon} size={22} />
                  {t.label}
                </button>
              ))}
            </div>

            <div className="calc-panel" key={type}>
              {type === 'web' && (
                <>
                  <label className="calc-range">
                    <span>
                      Wie viele Seiten? <strong>{pages}</strong>
                    </span>
                    <input type="range" min="1" max="20" value={pages} onChange={(e) => setPages(Number(e.target.value))} />
                    <small>Startseite, Leistungen, Über uns, Referenzen, Kontakt … jede Seite zählt einzeln.</small>
                  </label>
                  <p className="calc-tip">
                    <Icon name="spark" size={15} /> Tipp für den schnellen Start: Die fertige Website <strong>„Website Start“</strong> mit Domain und
                    E-Mail-Adresse gibt es schon für <strong>299 €</strong> + 29 €/Monat.
                  </p>
                  <p className="calc-sub">Extras</p>
                  {c.webExtras.map((x) => (
                    <Check
                      key={x.id}
                      label={x.label}
                      price={x.perPage ? `${eur(x.perPage)} / Seite` : `+ ${eur(x.price)}`}
                      checked={!!web[x.id] || (x.includedFrom && pages >= x.includedFrom)}
                      disabled={x.includedFrom && pages >= x.includedFrom}
                      onChange={(v) => setWeb({ ...web, [x.id]: v })}
                    />
                  ))}
                </>
              )}
              {type === 'tool' && (
                <>
                  <Levels items={c.toolLevels} value={tool} onChange={setTool} />
                  <p className="calc-sub">Extras</p>
                  {c.toolExtras.map((x) => (
                    <Check key={x.id} label={x.label} price={`+ ${eur(x.price)}`} checked={!!toolX[x.id]} onChange={(v) => setToolX({ ...toolX, [x.id]: v })} />
                  ))}
                </>
              )}
              {type === 'app' && (
                <>
                  <Levels items={c.appLevels} value={app} onChange={setApp} />
                  <p className="calc-sub">Extras</p>
                  {c.appExtras.map((x) => (
                    <Check
                      key={x.id}
                      label={x.label}
                      price={`+ ${eur(x.price)}`}
                      checked={!!appX[x.id] || x.includedIn === app}
                      disabled={x.includedIn === app}
                      onChange={(v) => setAppX({ ...appX, [x.id]: v })}
                    />
                  ))}
                </>
              )}
              {type === 'ki' && (
                <>
                  <p className="calc-sub">Was darf es sein? (Mehrfachauswahl)</p>
                  {c.kiOptions.map((x) => (
                    <Check key={x.id} label={x.label} price={eur(x.price)} checked={!!ki[x.id]} onChange={(v) => setKi({ ...ki, [x.id]: v })} />
                  ))}
                </>
              )}

              <p className="calc-sub">Betreuung danach</p>
              <div className="calc-care">
                {careOptions.map((o) => (
                  <button
                    key={o.id}
                    type="button"
                    className={`calc-pill ${careSel.id === o.id ? 'is-on' : ''}`}
                    onClick={() => setCare(o.id)}
                  >
                    {o.label}
                    {o.price ? <span>{eur(o.price)}/Monat</span> : null}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <aside className="calc-result" aria-live="polite">
            <p className="calc-result-label">Ihr Richtpreis</p>
            <p className="calc-total">
              {result.total ? (
                <>
                  {result.isFrom && <small>ab </small>}
                  {eur(result.total)}
                </>
              ) : (
                '–'
              )}
            </p>
            <p className="calc-once">einmalig{hardware ? ', zzgl. Hardware' : ''}</p>

            {offer && result.total > 0 && (
              <div className="calc-offer">
                <Icon name="spark" size={16} />
                <span>
                  Als Startkunde: <strong>{result.isFrom ? 'ab ' : ''}{eur(startPrice)}</strong>
                  {careSel.price ? ' + 3 Monate Betreuung gratis' : ''}
                </span>
              </div>
            )}

            {careSel.price > 0 && (
              <p className="calc-monthly">
                + <strong>{eur(careSel.price)}</strong> pro Monat ({careSel.label})
              </p>
            )}

            {result.lines.length > 0 && (
              <ul className="calc-lines">
                {result.lines.map(([l, p]) => (
                  <li key={l}>
                    <span>{l}</span>
                    <span>{eur(p)}</span>
                  </li>
                ))}
              </ul>
            )}

            {fundable && (
              <p className="calc-funding">
                <strong>Möglicherweise förderfähig:</strong> Mit dem Digitalbonus.Bayern sind bis zu 50 % Zuschuss
                möglich.
              </p>
            )}

            <a
              className="btn calc-btn"
              href={href('/#kontakt')}
              onClick={(e) => prefillContact(summary(), 'Anfrage über den Preisrechner', e)}
            >
              Unverbindlich anfragen <Icon name="arrow" size={18} />
            </a>
            <p className="calc-note">Unverbindliche Schätzung. Den genauen Festpreis erhalten Sie nach dem kostenlosen Erstgespräch.</p>
          </aside>
        </div>
      </div>
    </section>
  )
}
