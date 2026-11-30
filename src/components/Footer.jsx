import Logo from './Logo.jsx'
import { contact } from '../content.js'
import { href } from '../router.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <a href={href('/')} aria-label="Zur Startseite">
          <Logo size={32} />
        </a>
        <p className="footer-meta">
          © {new Date().getFullYear()} {contact.company} · Kempten im Allgäu
        </p>
        <nav className="footer-nav" aria-label="Rechtliches">
          <a href={href('/digital-check/')}>Digital-Check</a>
          <a href={href('/beispiele/')}>Beispiele</a>
          <a href={href('/preisrechner/')}>Preisrechner</a>
          <a href={href('/wissen/')}>Wissen</a>
          <a href={href('/#faq')}>FAQ</a>
          <a href={href('/ueber-mich/')}>Über mich</a>
          <a href={href('/impressum/')}>Impressum</a>
          <a href={href('/datenschutz/')}>Datenschutz</a>
        </nav>
      </div>
    </footer>
  )
}
