import { useEffect, useState } from 'react'
import Logo from './Logo.jsx'
import Icon from './Icon.jsx'
import { href } from '../router.js'

const links = [
  { href: '/#leistungen', label: 'Leistungen' },
  { href: '/#digital-check', label: 'Digital-Check' },
  { href: '/#beispiele', label: 'Beispiele' },
  { href: '/#preise', label: 'Preise' },
  { href: '/wissen/', label: 'Wissen' },
  { href: '/ueber-mich/', label: 'Über mich' },
]

export default function Header({ theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="container header-inner">
        <a href={href('/')} className="header-logo" aria-label="Cambo Apps Allgäu – Startseite" onClick={() => setOpen(false)}>
          <Logo size={38} />
        </a>
        <nav className="nav" aria-label="Hauptnavigation">
          {links.map((l) => (
            <a key={l.href} href={href(l.href)} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href={href('/#kontakt')} className="btn btn-small" onClick={() => setOpen(false)}>
            Kontakt
          </a>
        </nav>
        <button
          className="theme-toggle"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Helles Design einschalten' : 'Dunkles Design einschalten'}
          title={theme === 'dark' ? 'Helles Design' : 'Dunkles Design'}
        >
          <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={20} />
        </button>
        <button
          className="nav-toggle"
          aria-label={open ? 'Menü schließen' : 'Menü öffnen'}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <Icon name={open ? 'close' : 'menu'} />
        </button>
      </div>
    </header>
  )
}
