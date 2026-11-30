import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import { Services, Trade, Pricing, Apps, Process, About } from './components/Sections.jsx'
import Calculator from './components/Calculator.jsx'
import Faq from './components/Faq.jsx'
import Showcase from './components/Showcase.jsx'
import DigitalCheck from './components/DigitalCheck.jsx'
import ContactForm from './components/ContactForm.jsx'
import { WissenTeaser, WissenPage, ArticlePage, NotFound } from './components/Wissen.jsx'
import Footer from './components/Footer.jsx'
import { Impressum, Datenschutz } from './components/Legal.jsx'
import AboutPage from './components/AboutPage.jsx'
import useReveal from './useReveal.js'
import { currentLocation, navigate, parse, isFileMode } from './router.js'
import { findPage, SITE } from './seo.js'
import { articles } from './articles.js'

// Dunkles Design ist Standard; die Wahl wird im Browser gemerkt.
function readTheme() {
  try {
    return localStorage.getItem('cambo-theme-choice') === 'light' ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}

function Page({ path }) {
  if (path === '/')
    return (
      <main>
        <Hero />
        <Services />
        <Trade />
        <DigitalCheck />
        <Showcase />
        <Process />
        <Pricing />
        <Calculator />
        <Apps />
        <Faq />
        <WissenTeaser />
        <About />
        <ContactForm />
      </main>
    )
  if (path === '/preisrechner/')
    return (
      <main className="page page-calc">
        <Calculator />
        <ContactForm />
      </main>
    )
  if (path === '/digital-check/')
    return (
      <main className="page page-calc">
        <DigitalCheck page />
        <ContactForm />
      </main>
    )
  if (path === '/beispiele/')
    return (
      <main className="page page-calc">
        <Showcase page />
        <ContactForm />
      </main>
    )
  if (path === '/ueber-mich/') return <AboutPage />
  if (path === '/impressum/') return <Impressum />
  if (path === '/datenschutz/') return <Datenschutz />
  if (path === '/wissen/') return <WissenPage />
  const m = path.match(/^\/wissen\/([^/]+)\/$/)
  if (m && articles.some((a) => a.slug === m[1])) return <ArticlePage slug={m[1]} />
  return <NotFound />
}

// Setzt Titel & Beschreibung beim Seitenwechsel im Browser (beim Build stehen sie schon im HTML)
function useMeta(path) {
  useEffect(() => {
    const p = findPage(path)
    document.title = p.title
    const set = (sel, attr, val) => document.querySelector(sel)?.setAttribute(attr, val)
    set('meta[name="description"]', 'content', p.description)
    set('meta[property="og:title"]', 'content', p.title)
    set('meta[property="og:description"]', 'content', p.description)
    set('meta[property="og:url"]', 'content', SITE + p.path)
    set('link[rel="canonical"]', 'href', SITE + p.path)
  }, [path])
}

export default function App({ initialPath }) {
  const [route, setRoute] = useState(() => (initialPath ? parse(initialPath) : currentLocation()))
  const [theme, setTheme] = useState(readTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0B1426' : '#F6F8FC')
  }, [theme])

  // Nur eine bewusste Wahl über den Knopf wird gemerkt
  const toggleTheme = () =>
    setTheme((t) => {
      const next = t === 'dark' ? 'light' : 'dark'
      try {
        localStorage.setItem('cambo-theme-choice', next)
      } catch {
        /* z. B. privater Modus – dann eben ohne Merken */
      }
      return next
    })

  // Navigation: Zurück-Knopf, Hash-Wechsel (Vorschau) und interne Links ohne Neuladen
  useEffect(() => {
    const update = () => setRoute({ ...currentLocation(), n: Date.now() })
    window.addEventListener('popstate', update)
    window.addEventListener('hashchange', update)
    window.addEventListener('cambo:navigate', update)
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = e.target.closest?.('a')
      if (!a || a.target || a.hasAttribute('download')) return
      const to = a.getAttribute('href') || ''
      if (isFileMode()) {
        // Vorschau: #/… Links laufen über hashchange; gleicher Link nochmals → trotzdem scrollen
        if (to.startsWith('#/') && to === window.location.hash) update()
        return
      }
      if (!to.startsWith('/') || to.startsWith('//') || /\.(php|xml|txt|png|jpe?g|svg|pdf)$/i.test(to)) return
      e.preventDefault()
      navigate(to)
    }
    document.addEventListener('click', onClick)
    return () => {
      window.removeEventListener('popstate', update)
      window.removeEventListener('hashchange', update)
      window.removeEventListener('cambo:navigate', update)
      document.removeEventListener('click', onClick)
    }
  }, [])

  // Nach Seitenwechsel: zum Abschnitt springen oder nach oben
  useEffect(() => {
    if (route.anchor) {
      const go = () => {
        const el = document.getElementById(route.anchor)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
      requestAnimationFrame(() => requestAnimationFrame(go))
      return
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [route])

  useMeta(route.path)
  useReveal([route.path])

  return (
    <>
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <Page path={route.path} />
      <Footer />
    </>
  )
}
