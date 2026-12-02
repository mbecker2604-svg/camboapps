import { faq } from '../content.js'
import Icon from './Icon.jsx'

export default function Faq() {
  return (
    <section className="section section-alt" id="faq">
      <div className="container faq-grid">
        <div className="section-head reveal">
          <p className="eyebrow">Häufige Fragen</p>
          <h2>Gut zu wissen</h2>
          <p className="section-lead">Die Antworten auf das, was Selbstständige und kleine Unternehmen mich am häufigsten fragen. Ihre Frage ist nicht dabei? Schreiben Sie mir einfach.</p>
        </div>
        <div className="faq reveal">
          {faq.map((f, i) => (
            <details key={f.q} className="faq-item" open={i === 0}>
              <summary>
                <span>{f.q}</span>
                <span className="faq-icon" aria-hidden="true">
                  <Icon name="plus" size={18} />
                </span>
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
