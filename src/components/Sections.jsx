import { useRef, useState } from 'react'
import Icon from './Icon.jsx'
import { LogoMark } from './Logo.jsx'
import { Portrait } from './AboutPage.jsx'
import { services, apps, steps, contact, tradeUseCases, pricing, launchOffer, industries, offerOptions, bfsgInfo, eInvoiceInfo } from '../content.js'
import { href } from '../router.js'
import { prefillContact } from '../prefill.js'

function SectionHead({ eyebrow, title, text }) {
  return (
    <div className="section-head reveal">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {text && <p className="section-lead">{text}</p>}
    </div>
  )
}

export function Services() {
  return (
    <section className="section" id="leistungen">
      <div className="container">
        <SectionHead
          eyebrow="Leistungen"
          title="Alles Digitale aus einer Hand"
          text="Von der ersten Webseite bis zur KI im eigenen Betrieb: Ich unterstütze Sie dort, wo Sie gerade stehen, mit einem festen Ansprechpartner aus der Region."
        />
        <div className="services">
          {services.map((s, i) => (
            <article key={s.title} className="card service reveal" style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="service-icon">
                <Icon name={s.icon} size={26} />
              </div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

const allTrades = { id: 'alle', label: 'Alle Branchen' }

export function Trade() {
  const [active, setActive] = useState('alle')
  const ind = industries.find((x) => x.id === active)
  return (
    <section className="section section-alt" id="handwerk">
      <div className="container">
        <SectionHead
          eyebrow="Für Handwerksbetriebe"
          title="Weniger Zettel, mehr Zeit fürs Handwerk"
          text="Typische Lösungen, die Betrieben im Alltag spürbar Arbeit abnehmen, passend zur Größe Ihres Teams und ohne IT-Abteilung. Wählen Sie Ihre Branche für konkrete Ideen."
        />
        <div className="trade-tabs reveal" role="tablist" aria-label="Branche">
          {[allTrades, ...industries.filter((x) => x.id !== 'sonst')].map((t) => (
            <button key={t.id} role="tab" aria-selected={active === t.id} className={`trade-tab ${active === t.id ? 'is-on' : ''}`} onClick={() => setActive(t.id)}>
              {t.label}
            </button>
          ))}
        </div>
        {active === 'alle' ? (
          <div className="usecases" key="alle">
            {tradeUseCases.map((u) => (
              <article key={u.title} className="usecase">
                <div className="usecase-icon">
                  <Icon name={u.icon} size={22} />
                </div>
                <div>
                  <h3>{u.title}</h3>
                  <p>{u.text}</p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="trade-ideas" key={active}>
            {ind.ideas.map((idea, i) => (
              <article key={idea.title} className="card trade-idea" style={{ animationDelay: `${i * 80}ms` }}>
                <div className="usecase-icon">
                  <Icon name={idea.icon} size={22} />
                </div>
                <h3>{idea.title}</h3>
                <p>{idea.text}</p>
                <span className="trade-fit">
                  Passt zu: <strong>{offerOptions[idea.option].title}</strong> · {offerOptions[idea.option].price}
                </span>
              </article>
            ))}
          </div>
        )}
        <p className="trade-cta reveal">
          <a className="btn btn-ghost" href={href('/#digital-check')}>
            <Icon name="clipboard" size={18} /> Zum Digital-Check: Was passt zu meinem Betrieb?
          </a>
        </p>
        <div className="info-boxes">
          <div className="funding reveal">
            <div className="funding-badge">bis 50 %</div>
            <p>
              <strong>Förderung nutzen:</strong> Mit dem Digitalbonus.Bayern können kleine Betriebe Zuschüsse für
              Digitalisierungsprojekte ab 4.000 € erhalten, KI-Projekte eingeschlossen. Ich helfe bei der Einschätzung,
              ob Ihr Vorhaben passt. Den Antrag stellen Sie vor der Beauftragung, die Entscheidung trifft die
              Bezirksregierung.
            </p>
          </div>
          <div className="funding funding-a11y reveal">
            <div className="funding-badge">BFSG</div>
            <p>
              <strong>{bfsgInfo.title}:</strong> {bfsgInfo.text}{' '}
              <a href={href('/wissen/barrierefreiheit-bfsg/')}>Mehr dazu</a>. <em>{bfsgInfo.note}</em>
            </p>
          </div>
          <div className="funding funding-einv reveal">
            <div className="funding-badge">E-Rechnung</div>
            <p>
              <strong>{eInvoiceInfo.title}:</strong> {eInvoiceInfo.text} <em>{eInvoiceInfo.note}</em>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

const vatText = () =>
  pricing.vatMode === 'klein'
    ? 'Gemäß § 19 UStG wird keine Umsatzsteuer berechnet.'
    : 'Alle Preise netto zzgl. gesetzlicher Umsatzsteuer.'

// „ab 6.900 €“ → „ab 5.180 €“ (Rabatt, auf 10 € gerundet)
function discounted(price, pct) {
  const m = price.match(/([\d.]+)\s*€/)
  if (!m) return null
  const n = Number(m[1].replace(/\./g, ''))
  const d = Math.round((n * (100 - pct)) / 100 / 10) * 10
  return price.replace(m[0], `${d.toLocaleString('de-DE')} €`)
}

export const offerOpen = () => launchOffer.active && launchOffer.taken < launchOffer.total

function LaunchOffer() {
  if (!offerOpen()) return null
  const free = launchOffer.total - launchOffer.taken
  return (
    <div className="offer reveal" id="startangebot">
      <div className="offer-glow" aria-hidden="true" />
      <div className="offer-main">
        <span className="offer-badge">
          <Icon name="spark" size={16} /> Startangebot
        </span>
        <h3>{launchOffer.title}</h3>
        <p>{launchOffer.text}</p>
        <ul>
          {launchOffer.perks.map((p) => (
            <li key={p}>
              <Icon name="check" size={18} /> {p}
            </li>
          ))}
        </ul>
        <p className="offer-deal">{launchOffer.deal}</p>
      </div>
      <div className="offer-side">
        <div className="offer-pct">
          −{launchOffer.discount}
          <span>%</span>
        </div>
        <div className="seats" role="img" aria-label={`Noch ${free} von ${launchOffer.total} Plätzen frei`}>
          {Array.from({ length: launchOffer.total }, (_, i) => (
            <svg key={i} className={`seat ${i < launchOffer.taken ? 'is-taken' : ''}`} viewBox="0 0 32 24" style={{ animationDelay: `${i * 0.25}s` }}>
              <path d="M1 23 L11 7 L16 13 L22 3 L31 23Z" />
              <path className="seat-snow" d="M22 3 L19.2 8.2 L21 7.4 L22.4 9 L23.8 7.2 L25.2 8.6Z" />
            </svg>
          ))}
        </div>
        <p className="offer-free">
          Noch <strong>{free} von {launchOffer.total}</strong> Plätzen frei
        </p>
        <a
          className="btn"
          href={href('/#kontakt')}
          onClick={(e) => prefillContact('Hallo Herr Becker,\n\nich möchte mir einen Platz im Startangebot sichern. Es geht um:\n', 'Startangebot', e)}
        >
          Platz sichern <Icon name="arrow" size={18} />
        </a>
        <p className="offer-until">{launchOffer.until}</p>
      </div>
    </div>
  )
}

export function Pricing() {
  const [active, setActive] = useState(pricing.groups[0].id)
  const group = pricing.groups.find((g) => g.id === active)
  return (
    <section className="section section-alt" id="preise">
      <div className="container">
        <SectionHead
          eyebrow="Preise"
          title="Faire Festpreise statt Überraschungen"
          text="Transparente Einstiegspreise für typische Projekte. Was genau Sie brauchen, klären wir im kostenlosen Erstgespräch."
        />
        <LaunchOffer />
        <div className="pricing-top reveal">
          <div className="tabs" role="tablist" aria-label="Preiskategorien">
            {pricing.groups.map((g) => (
              <button
                key={g.id}
                role="tab"
                aria-selected={g.id === active}
                className={`tab ${g.id === active ? 'is-active' : ''}`}
                onClick={() => setActive(g.id)}
              >
                {g.label}
              </button>
            ))}
          </div>
          <span className="pricing-badge">
            <Icon name="spark" size={16} /> {pricing.badge}
          </span>
        </div>
        <div className="plans" key={active} role="tabpanel">
          {group.plans.map((p, i) => (
            <article
              key={p.name}
              className={`card plan ${p.highlight ? 'is-highlight' : ''}`}
              style={{ animationDelay: `${i * 90}ms` }}
            >
              {p.highlight && <span className="plan-flag">Beliebt</span>}
              <h3>{p.name}</h3>
              <p className="plan-price">
                {p.price}
                <span>{p.unit}</span>
              </p>
              {offerOpen() && (
                <p className="plan-offer">
                  {p.unit.includes('Monat')
                    ? 'Startkunden: 3 Monate gratis'
                    : `Startkunden: ${discounted(p.price, launchOffer.discount)}`}
                </p>
              )}
              <ul>
                {p.features.map((f) => (
                  <li key={f}>
                    <Icon name="check" size={18} /> {f}
                  </li>
                ))}
              </ul>
              <a
                className={`btn ${p.highlight ? '' : 'btn-ghost'} plan-btn`}
                href={href('/#kontakt')}
                onClick={(e) => prefillContact(`Hallo Herr Becker,\n\nich interessiere mich für das Paket „${p.name}“ (${p.price}).\n\nKurz zu meinem Betrieb:\n`, p.name, e)}
              >
                Anfragen
              </a>
            </article>
          ))}
        </div>
        {group.note && <p className="plans-note">{group.note}</p>}
        <p className="plans-calc">
          <a className="btn btn-ghost btn-small" href={href('/#preisrechner')}>
            <Icon name="tools" size={16} /> Zum Preisrechner: Ihr Projekt in einer Minute kalkulieren
          </a>
        </p>
        <p className="plans-vat">
          {vatText()} {pricing.audience} {pricing.hourly}.
        </p>
      </div>
    </section>
  )
}

function AppCard({ app, index }) {
  const ref = useRef(null)
  const onMove = (e) => {
    const el = ref.current
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--rx', `${(-y * 8).toFixed(2)}deg`)
    el.style.setProperty('--ry', `${(x * 10).toFixed(2)}deg`)
    el.style.setProperty('--gx', `${((x + 0.5) * 100).toFixed(0)}%`)
    el.style.setProperty('--gy', `${((y + 0.5) * 100).toFixed(0)}%`)
  }
  const onLeave = () => {
    const el = ref.current
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
  }
  return (
    <article
      ref={ref}
      className="card app-card reveal"
      style={{ '--accent': app.color, transitionDelay: `${index * 90}ms` }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <div className="phone">
        <div className="phone-notch" />
        {app.screenshot ? (
          <img src={app.screenshot} alt={`Screenshot ${app.name}`} loading="lazy" />
        ) : (
          <div className="phone-placeholder">
            <Icon name={app.icon} size={44} />
            <span>Screenshot folgt</span>
          </div>
        )}
      </div>
      <div className="app-body">
        <span className="app-tag">{app.tag}</span>
        <h3>{app.name}</h3>
        <p>{app.text}</p>
      </div>
    </article>
  )
}

// Derzeit nicht eingebunden (eigene Apps). Kann später für Referenzen wiederverwendet werden.
export function Apps() {
  return (
    <section className="section" id="apps">
      <div className="container">
        <SectionHead
          eyebrow="Eigene Apps"
          title="Gebaut in Kempten"
          text="Diese Apps sind bei Cambo Apps entstanden: zum Lernen, zum Rätseln und zum Spielen. Sie zeigen, was ich für Sie umsetzen kann."
        />
        <div className="apps">
          {apps.map((a, i) => (
            <AppCard key={a.id} app={a} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

export function Process() {
  return (
    <section className="section" id="ablauf">
      <div className="container">
        <SectionHead eyebrow="Ablauf" title="Schritt für Schritt zum Gipfel" text="Ein klarer Weg, ohne böse Überraschungen unterwegs." />
        <ol className="steps">
          {steps.map((s, i) => (
            <li key={s.title} className="step reveal" style={{ transitionDelay: `${i * 110}ms` }}>
              <span className="step-num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function About() {
  return (
    <section className="section section-alt" id="ueber">
      <div className="container about">
        <div className="about-visual reveal">
          <div className="about-badge">
            <LogoMark size={180} />
          </div>
          <div className="about-chip chip-a">Cambodunum · 15 v. Chr.</div>
          <div className="about-chip chip-b">Kempten · heute</div>
        </div>
        <div className="about-text reveal">
          <p className="eyebrow">Über Cambo Apps</p>
          <h2>Warum „Cambo“?</h2>
          <p>
            Kempten hieß zur Römerzeit <strong>Cambodunum</strong> und gilt als eine der ältesten Städte Deutschlands.
            Cambo Apps verbindet diese Wurzeln mit moderner Softwareentwicklung: bodenständig, ehrlich und mit
            Blick nach vorn.
          </p>
          <p>
            Hinter Cambo Apps steht <strong>{contact.name}</strong>, Professor für Informatik an der Hochschule
            Kempten. Mein Anspruch: Technik so erklären und umsetzen, dass sie im Betriebsalltag einfach
            funktioniert, ohne Fachchinesisch und mit einem Ansprechpartner, der erreichbar ist.
          </p>
          <div className="about-person">
            <Portrait size={64} />
            <a className="btn btn-ghost btn-small" href={href('/ueber-mich/')}>
              Mehr über mich <Icon name="arrow" size={16} />
            </a>
          </div>
          <ul className="about-facts">
            <li><span>Prof.</span> für Informatik</li>
            <li><span>Web · Apps · KI</span> Schwerpunkte</li>
            <li><span>Allgäu</span> Heimat</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
