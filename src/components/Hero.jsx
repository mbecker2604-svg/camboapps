import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Icon from './Icon.jsx'
import { rotatingWords, launchOffer } from '../content.js'
import { offerOpen } from './Sections.jsx'
import { href } from '../router.js'

// Deterministischer Zufall, damit die Sterne bei jedem Laden gleich liegen
function seeded(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}
const rnd = seeded(42)
const stars = Array.from({ length: 56 }, () => ({
  x: Math.round(rnd() * 1440),
  y: Math.round(rnd() * 300),
  s: rnd() > 0.85 ? 5 : rnd() > 0.5 ? 3.5 : 2.5,
  d: (rnd() * 5).toFixed(2),
  c: rnd() > 0.9 ? '#FF6B4A' : rnd() > 0.75 ? '#4FD1C5' : '#F5F7FB',
}))

// Der Netzwerk-Grat der mittleren Bergkette
// Hauptgipfel (MAIN) liegt bewusst rechts, damit er nicht hinter dem Text verschwindet.
const ridge = [
  [0, 500], [130, 450], [240, 475], [360, 410], [480, 445], [610, 370],
  [730, 420], [850, 330], [970, 390], [1150, 215], [1280, 340], [1370, 300], [1440, 350],
]
const MAIN = 9
const ridgePoints = ridge.map((p) => p.join(',')).join(' ')
const peakIdx = [5, 7, 9, 11]

function snowCap([x, y], w = 34, h = 40) {
  return `M${x} ${y} L${x - w * 0.62} ${y + h} L${x - w * 0.3} ${y + h * 0.8} L${x - w * 0.05} ${y + h * 1.02} L${x + w * 0.22} ${y + h * 0.78} L${x + w * 0.5} ${y + h * 0.95}Z`
}

// Sternbild-Verbindungen von Gipfeln zu Sternen
const constellation = [
  [9, 1230, 95], [9, 1060, 120], [7, 900, 190], [11, 1390, 180], [5, 640, 250],
]

// Wechselnde Wörter: ruhiges Aus- und Einblenden, Breite gleitet mit
function Rotator({ words }) {
  const [i, setI] = useState(0)
  const [visible, setVisible] = useState(true)
  const [width, setWidth] = useState(null)
  const measure = useRef([])

  useEffect(() => {
    let t1, t2
    const loop = () => {
      t1 = setTimeout(() => {
        setVisible(false)
        t2 = setTimeout(() => {
          setI((x) => (x + 1) % words.length)
          setVisible(true)
          loop()
        }, 650)
      }, 3800)
    }
    loop()
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [words.length])

  useLayoutEffect(() => {
    const update = () => {
      const el = measure.current[i]
      if (el) setWidth(el.getBoundingClientRect().width)
    }
    update()
    window.addEventListener('resize', update)
    document.fonts?.ready?.then(update)
    return () => window.removeEventListener('resize', update)
  }, [i])

  return (
    <span className="rotator" style={width ? { width: `${width}px` } : undefined}>
      <span className={`rotator-word ${visible ? 'is-in' : 'is-out'}`} aria-live="polite">
        {words[i]}
      </span>
      <span className="rotator-measure" aria-hidden="true">
        {words.map((w, k) => (
          <span key={w} ref={(el) => (measure.current[k] = el)}>
            {w}
          </span>
        ))}
      </span>
    </span>
  )
}

export default function Hero() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    let raf = 0
    const onMove = (e) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect()
        el.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3))
        el.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3))
      })
    }
    const onScroll = () => {
      el.style.setProperty('--sy', Math.min(window.scrollY, 900).toFixed(0))
    }
    el.addEventListener('pointermove', onMove)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      el.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section className="hero" ref={ref} id="top">
      <div className="hero-sky" aria-hidden="true">
        <div className="hero-glow" />
      </div>

      {/* Sterne */}
      <svg className="hero-layer layer-stars" viewBox="0 0 1440 640" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        {stars.map((s, i) => (
          <rect
            key={i}
            className="star"
            x={s.x}
            y={s.y}
            width={s.s}
            height={s.s}
            rx={s.s / 5}
            fill={s.c}
            style={{ animationDelay: `${s.d}s` }}
          />
        ))}
      </svg>

      {/* Hintere Kette */}
      <svg className="hero-layer layer-far" viewBox="0 0 1440 640" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <path
          d="M0 440 L120 400 L230 425 L360 360 L470 390 L600 320 L720 360 L850 290 L980 330 L1080 270 L1230 300 L1340 260 L1440 300 V640 H0Z"
          style={{ fill: 'var(--m-far)' }}
        />
      </svg>

      {/* Mittlere Kette mit Netzwerk-Grat */}
      <svg className="hero-layer layer-mid" viewBox="0 0 1440 640" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <defs>
          <linearGradient id="h-mid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={{ stopColor: 'var(--m-mid-top)' }} />
            <stop offset="0.7" style={{ stopColor: 'var(--m-mid-bot)' }} />
          </linearGradient>
        </defs>
        <path d={`M${ridgePoints.replace(/ /g, ' L')} V640 H0Z`} fill="url(#h-mid)" />
        {/* Sendemast auf dem Hauptgipfel (wie auf dem Grünten): Fuß steckt im Berg, Schnee und Grat liegen darüber */}
        <g className="mast">
          <path d="M1144 226 L1156 226 L1151.6 174 L1148.4 174Z" style={{ fill: 'var(--mast)' }} />
          <path d="M1145.5 210 L1154.5 198 M1154.5 210 L1145.5 198 M1146.5 194 L1153.5 184 M1153.5 194 L1146.5 184" style={{ stroke: 'var(--mast-line)' }} strokeWidth="1.2" />
          <rect x="1144.5" y="186" width="11" height="3.6" rx="1" style={{ fill: 'var(--mast)' }} />
          <path d="M1150 174 V162" style={{ stroke: 'var(--mast)' }} strokeWidth="2" strokeLinecap="round" />
          <circle className="mast-tip" cx="1150" cy="157" r="4" fill="#FF6B4A" />
          {[
            'M1157.66 150.57A10 10 0 0 1 1157.66 163.43 M1142.34 150.57A10 10 0 0 0 1142.34 163.43',
            'M1164.55 144.79A19 19 0 0 1 1164.55 169.21 M1135.45 144.79A19 19 0 0 0 1135.45 169.21',
            'M1171.45 139.00A28 28 0 0 1 1171.45 175.00 M1128.55 139.00A28 28 0 0 0 1128.55 175.00',
          ].map((d, i) => (
            <path key={i} className="signal-wave" d={d} fill="none" stroke="#FF6B4A" strokeWidth="2.4" strokeLinecap="round" style={{ animationDelay: `${2.2 + i * 0.35}s` }} />
          ))}
        </g>
        {peakIdx.map((i) => (
          <path key={i} d={snowCap(ridge[i], i === MAIN ? 50 : 32, i === MAIN ? 62 : 38)} fill="#F5F7FB" opacity={i === MAIN ? 0.95 : 0.8} />
        ))}
        {constellation.map(([i, x, y], k) => (
          <g key={k} className="constellation" style={{ animationDelay: `${1.6 + k * 0.25}s` }}>
            <line x1={ridge[i][0]} y1={ridge[i][1]} x2={x} y2={y} style={{ stroke: 'var(--ridge)' }} strokeWidth="1.2" strokeDasharray="4 6" opacity=".55" />
            <rect x={x - 3} y={y - 3} width="6" height="6" rx="1.2" style={{ fill: 'var(--ridge)' }} />
          </g>
        ))}
        <polyline className="ridge-line" points={ridgePoints} fill="none" style={{ stroke: 'var(--ridge)' }} strokeWidth="2.5" strokeLinejoin="round" />
        {ridge.slice(1, -1).map(([x, y], i) => i + 1 === MAIN ? null : (
          <circle
            key={i}
            className="ridge-node"
            cx={x}
            cy={y}
            r={i + 1 === MAIN ? 7 : 5.5}
            strokeWidth="2"
            style={{
              fill: i + 1 === MAIN ? '#FF6B4A' : 'var(--node-fill)',
              stroke: 'var(--node-stroke)',
              animationDelay: `${0.3 + i * 0.12}s`,
            }}
          />
        ))}
      </svg>

      {/* Vordergrund mit Kempten-Silhouette und Iller */}
      <svg className="hero-layer layer-near" viewBox="0 0 1440 640" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <defs>
          <linearGradient id="h-near" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={{ stopColor: 'var(--near-top)' }} />
            <stop offset="1" style={{ stopColor: 'var(--bg)' }} />
          </linearGradient>
        </defs>
        <path d="M0 545 C200 495 380 515 520 535 C700 560 820 500 1000 515 C1180 530 1300 495 1440 512 V640 H0Z" fill="url(#h-near)" />
        {/* St. Lorenz (stilisiert) */}
        <g className="city" strokeWidth="1.5">
          <path d="M268 528 V470 Q278 452 288 470 V528Z" />
          <path d="M318 528 V470 Q328 452 338 470 V528Z" />
          <path d="M288 528 V490 L303 476 L318 490 V528Z" />
          <rect x="276.5" y="440" width="3" height="14" />
          <rect x="326.5" y="440" width="3" height="14" />
          <rect x="196" y="508" width="40" height="22" />
          <path d="M196 508 L216 492 L236 508" />
          <rect x="356" y="502" width="56" height="28" />
          <path d="M356 502 L384 484 L412 502" />
        </g>
        <g className="windows" fill="#FFB547">
          <rect x="276" y="490" width="4" height="6" rx="1" />
          <rect x="326" y="498" width="4" height="6" rx="1" />
          <rect x="370" y="512" width="5" height="6" rx="1" />
          <rect x="392" y="512" width="5" height="6" rx="1" />
          <rect x="210" y="516" width="5" height="6" rx="1" />
        </g>
        <path className="river" d="M0 600 C120 585 240 615 360 600 S600 585 720 600 S960 615 1080 600 S1320 585 1440 600" fill="none" style={{ stroke: 'var(--ridge)' }} strokeWidth="3" strokeLinecap="round" opacity=".55" />
      </svg>

      <div className="hero-scrim" aria-hidden="true" />

      <div className="container hero-content">
        {offerOpen() && (
          <a href={href('/#startangebot')} className="hero-pill hero-in" style={{ animationDelay: '.05s' }}>
            <span>Neu</span> Startangebot: {launchOffer.discount} % für die ersten {launchOffer.total} Kunden
            <Icon name="arrow" size={15} />
          </a>
        )}
        <p className="eyebrow hero-in" style={{ animationDelay: '.1s' }}>
          <Icon name="pin" size={16} /> Webseiten · Apps · KI aus Kempten
        </p>
        <h1 className="hero-title hero-in" style={{ animationDelay: '.25s' }}>
          Digitale Lösungen aus dem Allgäu,
          <br />
          die <Rotator words={rotatingWords} />.
        </h1>
        <p className="hero-lead hero-in" style={{ animationDelay: '.4s' }}>
          Für Selbstständige und kleine Unternehmen: von der fertigen Website ab 299 € bis zu Apps und KI-Beratung,
          persönlich, verständlich und zu fairen Festpreisen.
        </p>
        <div className="hero-actions hero-in" style={{ animationDelay: '.55s' }}>
          <a className="btn" href={href('/#kontakt')}>
            Kostenloses Erstgespräch <Icon name="arrow" size={18} />
          </a>
          <a className="btn btn-ghost" href={href('/#preise')}>
            Preise ansehen
          </a>
        </div>
      </div>

      <a href={href('/#leistungen')} className="scroll-hint" aria-label="Weiter nach unten">
        <span />
      </a>
    </section>
  )
}
