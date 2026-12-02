import Icon from './Icon.jsx'
import { articles } from '../articles.js'
import { about } from '../content.js'
import { href } from '../router.js'

const dateDe = (iso) => new Date(iso + 'T12:00:00').toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' })

function ArticleCard({ a, i }) {
  return (
    <a className="card article-card reveal" href={href(`/wissen/${a.slug}/`)} style={{ transitionDelay: `${i * 80}ms` }}>
      <span className="article-tag">{a.tag}</span>
      <h3>{a.title}</h3>
      <p>{a.description}</p>
      <span className="article-meta">
        {a.readingTime} Min. Lesezeit <Icon name="arrow" size={16} />
      </span>
    </a>
  )
}

// Teaser auf der Startseite
export function WissenTeaser() {
  return (
    <section className="section" id="wissen">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">Wissen</p>
          <h2>Fachartikel für kleine Unternehmen</h2>
          <p className="section-lead">Kurz, verständlich und ohne Werbesprech: was KI, Webseiten und Förderung für Selbstständige und kleine Unternehmen bedeuten.</p>
        </div>
        <div className="articles">
          {articles.slice(0, 3).map((a, i) => (
            <ArticleCard key={a.slug} a={a} i={i} />
          ))}
        </div>
        <p className="articles-more reveal">
          <a className="btn btn-ghost" href={href('/wissen/')}>
            Alle Artikel <Icon name="arrow" size={18} />
          </a>
        </p>
      </div>
    </section>
  )
}

export function WissenPage() {
  return (
    <main className="page">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow hero-in">Wissen</p>
          <h1 className="hero-in" style={{ animationDelay: '.1s' }}>
            Fachartikel für Selbstständige und kleine Unternehmen
          </h1>
          <p className="section-lead hero-in" style={{ animationDelay: '.2s' }}>
            Praxiswissen zu KI, Webseiten, Apps und Förderung, verständlich erklärt von {about.title}.
          </p>
        </div>
        <div className="articles">
          {articles.map((a, i) => (
            <ArticleCard key={a.slug} a={a} i={i} />
          ))}
        </div>
      </div>
    </main>
  )
}

export function ArticlePage({ slug }) {
  const a = articles.find((x) => x.slug === slug)
  if (!a) return null
  const others = articles.filter((x) => x.slug !== slug).slice(0, 2)
  return (
    <main className="page">
      <article className="container article">
        <a href={href('/wissen/')} className="legal-back">
          ← Alle Artikel
        </a>
        <span className="article-tag">{a.tag}</span>
        <h1>{a.title}</h1>
        <p className="article-byline">
          {about.title} · {dateDe(a.date)} · {a.readingTime} Min. Lesezeit
        </p>
        <p className="article-lead">{a.description}</p>
        {a.blocks.map((b, i) =>
          b.h2 ? (
            <h2 key={i}>{b.h2}</h2>
          ) : b.ul ? (
            <ul key={i}>
              {b.ul.map((li) => (
                <li key={li}>{li}</li>
              ))}
            </ul>
          ) : b.tip ? (
            <aside key={i} className="article-tip">
              <Icon name="spark" size={18} />
              <p>{b.tip}</p>
            </aside>
          ) : (
            <p key={i}>{b.p}</p>
          )
        )}
        <div className="article-cta">
          <h2>Fragen zu Ihrem Vorhaben?</h2>
          <p>Im kostenlosen Erstgespräch (30 Minuten) schauen wir gemeinsam, was sich bei Ihnen lohnt.</p>
          <a className="btn" href={href('/#kontakt')}>
            Erstgespräch anfragen <Icon name="arrow" size={18} />
          </a>
        </div>
        {others.length > 0 && (
          <div className="article-more">
            <p className="eyebrow">Weiterlesen</p>
            <div className="articles articles-2">
              {others.map((o, i) => (
                <ArticleCard key={o.slug} a={o} i={i} />
              ))}
            </div>
          </div>
        )}
      </article>
    </main>
  )
}

export function NotFound() {
  return (
    <main className="page">
      <div className="container notfound">
        <p className="eyebrow">Fehler 404</p>
        <h1>Hier geht’s nicht weiter.</h1>
        <p className="section-lead">Diese Seite gibt es nicht (mehr). Vielleicht hilft einer dieser Wege:</p>
        <div className="hero-actions">
          <a className="btn" href={href('/')}>
            Zur Startseite <Icon name="arrow" size={18} />
          </a>
          <a className="btn btn-ghost" href={href('/wissen/')}>
            Fachartikel
          </a>
        </div>
      </div>
    </main>
  )
}
