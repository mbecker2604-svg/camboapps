import { useState } from 'react'
import Icon from './Icon.jsx'
import { about, contact } from '../content.js'
import { asset, href } from '../router.js'

// Rundes Porträt mit drehendem Farbring und „Netzwerk-Knoten“ wie im Logo.
// Foto: Datei als public/portrait.jpg ablegen. Fehlt sie, erscheinen die Initialen.
export function Portrait({ size = 320 }) {
  const [ok, setOk] = useState(true)
  return (
    <div className="portrait" style={{ '--size': `${size}px` }}>
      <div className="portrait-ring" aria-hidden="true" />
      <div className="portrait-orbit" aria-hidden="true">
        <span className="node n1" />
        <span className="node n2" />
        <span className="node n3" />
      </div>
      <div className="portrait-img">
        {ok ? (
          <img src={asset(about.photo)} alt={`Porträt von ${contact.name}`} onError={() => setOk(false)} />
        ) : (
          <span className="portrait-initials">MB</span>
        )}
      </div>
    </div>
  )
}

export default function AboutPage() {
  return (
    <main className="aboutpage">
      <section className="ap-hero">
        <div className="container ap-hero-inner">
          <div className="ap-photo hero-in" style={{ animationDelay: '.1s' }}>
            <Portrait size={340} />
          </div>
          <div className="ap-intro">
            <p className="eyebrow hero-in" style={{ animationDelay: '.15s' }}>
              Über mich
            </p>
            <h1 className="hero-in" style={{ animationDelay: '.25s' }}>
              Servus, ich bin {about.name}.
            </h1>
            <p className="ap-lead hero-in" style={{ animationDelay: '.4s' }}>
              {about.lead}
            </p>
            <div className="ap-tags hero-in" style={{ animationDelay: '.5s' }}>
              {about.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section ap-story">
        <div className="container ap-grid">
          <div className="ap-text reveal">
            {about.story.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <ol className="ap-path reveal">
            {about.path.map((s, i) => (
              <li key={s.title} style={{ transitionDelay: `${i * 90}ms` }}>
                <span className="ap-dot" />
                <span className="ap-when">{s.when}</span>
                <strong>{s.title}</strong>
                <span>{s.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head reveal">
            <p className="eyebrow">Was Sie davon haben</p>
            <h2>Professor im Hauptberuf, Praktiker aus Überzeugung</h2>
          </div>
          <div className="services">
            {about.values.map((v, i) => (
              <article key={v.title} className="card service reveal" style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="service-icon">
                  <Icon name={v.icon} size={26} />
                </div>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-box reveal">
            <div className="contact-glow" aria-hidden="true" />
            <p className="eyebrow">Kennenlernen</p>
            <h2>Auf einen Kaffee, digital oder in Kempten</h2>
            <p className="section-lead">Das Erstgespräch (30 Minuten) ist kostenlos und unverbindlich.</p>
            <a className="btn btn-large" href={href('/#kontakt')}>
              <Icon name="mail" size={20} /> Nachricht schreiben
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
