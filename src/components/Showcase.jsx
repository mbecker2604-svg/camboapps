import { useEffect, useId, useRef, useState } from 'react'
import Icon from './Icon.jsx'
import { href } from '../router.js'
import { prefillContact } from '../prefill.js'

// Fiktive Beispielprojekte – klar als Beispiel gekennzeichnet, keine echten Kunden.
// Sobald echte Projekte da sind, können sie hier ergänzt oder ersetzt werden.

/* ---------- Demo 1: Handwerker-Website (Mini-Website zum Durchklicken) ---------- */

// Kleine Holz-Illustrationen statt Fotos (bei echten Kunden: echte Fotos!)
// Holztöne: 0 = Eiche hell, 1 = Schwarz matt (mit Gold), 2 = Nussbaum
const WOODS = [
  { a: '#e2c79c', b: '#cba574', c: '#a47d4f', line: '#7d5a33' },
  { a: '#38383b', b: '#262628', c: '#151517', line: '#000000' },
  { a: '#946446', b: '#744a31', c: '#51321f', line: '#2e1a0e' },
]

// Fluchtpunkt-Linien für den Dielenboden
const PLANKS = Array.from({ length: 15 }, (_, i) => -176 + i * 48)

function Illu({ kind, tone = 0 }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const id = (n) => `${n}${uid}`
  const u = (n) => `url(#${n}${uid})`
  const t = tone % 3
  const W = WOODS[t]
  const handle = t === 0 ? '#1b1b1d' : u('gold')
  const metal = t === 0 ? u('steel') : u('gold')
  const seam = { fill: 'none', stroke: '#000', strokeOpacity: t === 1 ? 0.6 : 0.28, strokeWidth: 0.8 }
  const hi = t === 1 ? 0.06 : 0.12

  return (
    <svg className="illu" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={id('wall')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--illu-wall-top)' }} />
          <stop offset="1" style={{ stopColor: 'var(--illu-wall)' }} />
        </linearGradient>
        <radialGradient id={id('sun')} cx="0.18" cy="0.4" r="0.7">
          <stop offset="0" stopColor="#fff" stopOpacity="0.28" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id('floor')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--illu-floor-d)' }} />
          <stop offset="1" style={{ stopColor: 'var(--illu-floor)' }} />
        </linearGradient>
        <linearGradient id={id('wood')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={W.a} />
          <stop offset="0.55" stopColor={W.b} />
          <stop offset="1" stopColor={W.c} />
        </linearGradient>
        <linearGradient id={id('woodV')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={W.b} />
          <stop offset="1" stopColor={W.c} />
        </linearGradient>
        <pattern id={id('grain')} width="64" height="7" patternUnits="userSpaceOnUse">
          <path d="M0 2 Q16 0.6 32 2.2 T64 2 M0 5.4 Q22 4.2 40 5.8 T64 5.2" fill="none" stroke={W.line} strokeOpacity={t === 1 ? 0.22 : 0.2} strokeWidth="0.6" />
        </pattern>
        <linearGradient id={id('gold')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f7e6ae" />
          <stop offset="0.5" stopColor="#cfa752" />
          <stop offset="1" stopColor="#8f6c28" />
        </linearGradient>
        <linearGradient id={id('steel')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f4f5f7" />
          <stop offset="0.5" stopColor="#a9afb8" />
          <stop offset="1" stopColor="#6d737c" />
        </linearGradient>
        <linearGradient id={id('sky')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--illu-sky1)' }} />
          <stop offset="1" style={{ stopColor: 'var(--illu-sky2)' }} />
        </linearGradient>
        <linearGradient id={id('stone')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" style={{ stopColor: 'var(--illu-stone)' }} />
          <stop offset="1" style={{ stopColor: 'var(--illu-stone-d)' }} />
        </linearGradient>
        <linearGradient id={id('led')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe6a8" stopOpacity="0.65" />
          <stop offset="1" stopColor="#ffe6a8" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={id('cone')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe6a8" stopOpacity="0.45" />
          <stop offset="1" stopColor="#ffe6a8" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={id('glass')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e4f3ff" stopOpacity="0.32" />
          <stop offset="1" stopColor="#a8cfee" stopOpacity="0.1" />
        </linearGradient>
        <filter id={id('soft')} x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="3" /></filter>
        <filter id={id('soft2')} x="-10%" y="-100%" width="120%" height="300%"><feGaussianBlur stdDeviation="1.4" /></filter>
      </defs>

      {/* Raum */}
      <rect width="320" height="200" fill={u('wall')} />
      <rect width="320" height="200" fill={u('sun')} />
      <rect y="150" width="320" height="50" fill={u('floor')} />
      {PLANKS.map((x) => (
        <path key={x} d={`M${160 + (x - 160) * 0.69} 150 L${x} 200`} stroke="#000" strokeOpacity="0.1" strokeWidth="0.7" />
      ))}
      <rect y="150" width="320" height="1.2" fill="#000" opacity="0.18" />

      {kind === 'kuechen' && (
        <>
          {/* Fenster mit Bergblick */}
          <rect x="24" y="30" width="78" height="66" fill="#000" opacity="0.2" filter={u('soft')} />
          <rect x="22" y="26" width="78" height="66" rx="1.5" fill="#1b1b1d" />
          <rect x="26" y="30" width="70" height="58" fill={u('sky')} />
          <path d="M26 72 L38 62 L46 67 L60 52 L72 64 L82 58 L96 69 V88 H26Z" fill="#8094aa" opacity="0.6" />
          <path d="M60 52 L56.5 56 L58.6 55.6 L60.3 57 L62 55.6 L63.8 56.2Z" fill="#fff" opacity="0.85" />
          <path d="M26 80 L42 72 L56 77 L70 69 L96 79 V88 H26Z" fill="#5c708a" opacity="0.65" />
          <path d="M30 30 H50 L34 88 H26 V44Z" fill="#fff" opacity="0.12" />
          <rect x="60" y="30" width="2" height="58" fill="#1b1b1d" />
          <rect x="19" y="91" width="84" height="3" fill={u('stone')} />
          <path d="M26 151 H100 L116 200 H6Z" fill="#fff" opacity="0.06" />

          {/* Oberschränke mit Tiefe, Schattenfuge und LED */}
          <rect x="124" y="22" width="182" height="56" fill="#000" opacity="0.3" filter={u('soft')} />
          <rect x="120" y="74" width="186" height="36" style={{ fill: 'var(--illu-stone)' }} opacity="0.55" />
          {[150, 180, 210, 240, 270].map((x) => (
            <path key={x} d={`M${x} 75 V110`} stroke="#000" strokeOpacity="0.05" />
          ))}
          <rect x="120" y="75" width="186" height="34" fill={u('led')} />
          <rect x="120" y="16" width="186" height="56" fill={u('wood')} />
          <rect x="120" y="16" width="186" height="56" fill={u('grain')} />
          {[0, 1, 2].map((i) => {
            const x = 120 + i * 62
            return (
              <g key={i}>
                <rect x={x + 0.6} y="16.6" width="60.8" height="54.8" {...seam} />
                <path d={`M${x + 2} 18 h57 l-3 3 h-51Z`} fill="#fff" opacity={hi} />
                <rect x={i === 1 ? x + 6 : x + 54} y="52" width="2.2" height="16" rx="1.1" fill={handle} />
              </g>
            )
          })}
          <rect x="120" y="72" width="186" height="3.4" fill={W.c} />
          <rect x="122" y="75" width="182" height="1" fill="#fff6dc" opacity="0.9" />

          {/* Arbeitsplatte in Stein */}
          <polygon points="16,103 304,103 311,111 9,111" fill={u('stone')} />
          <rect x="9" y="111" width="302" height="4.5" style={{ fill: 'var(--illu-stone-d)' }} />
          <rect x="9" y="111" width="302" height="0.8" fill="#fff" opacity="0.45" />

          {/* Spüle, Armatur, Kochfeld */}
          <path d="M152 104.6 H194 L196.4 109.6 H149.6Z" fill="#141416" opacity="0.6" />
          <path d="M183 104.5 V90 Q183 83.5 176.5 83.5 H172.5" fill="none" stroke={metal} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M172.5 83.5 V88" stroke={metal} strokeWidth="2.2" strokeLinecap="round" />
          <rect x="180" y="101.5" width="6" height="3.2" rx="1" fill={metal} />
          <path d="M228 104.6 H278 L281 109.6 H225Z" fill="#0c0c0d" />
          <path d="M231 105.2 H272" stroke="#fff" strokeOpacity="0.15" strokeWidth="0.5" />
          <ellipse cx="242" cy="107.2" rx="8" ry="1.6" fill="none" stroke="#ff7a4d" strokeOpacity="0.75" strokeWidth="0.7" />
          <ellipse cx="264" cy="107.2" rx="6" ry="1.3" fill="none" stroke="#888" strokeOpacity="0.5" strokeWidth="0.6" />

          {/* Deko */}
          <rect x="128" y="80" width="17" height="24" rx="3" fill="#c79a62" transform="rotate(-7 136 104)" />
          <circle cx="135" cy="85" r="1.6" fill="#7a5530" transform="rotate(-7 136 104)" />
          <path d="M31 92 H45 L43.4 104 H32.6Z" fill="#ece8e1" />
          <path d="M31 92 H45 L44.8 93.4 H31.2Z" fill="#000" opacity="0.1" />
          {[[-30, 34, 86], [10, 38, 82], [40, 42, 86], [-60, 33, 89], [70, 43, 89]].map(([r, cx, cy], i) => (
            <ellipse key={i} cx={cx} cy={cy} rx="2.6" ry="7" fill={i % 2 ? '#4f7b4b' : '#689a62'} transform={`rotate(${r} ${cx} ${cy})`} />
          ))}
          <rect x="286" y="90" width="7" height="14" rx="1.5" fill="#cfe3ea" opacity="0.65" />
          <rect x="295" y="94" width="6" height="10" rx="1.5" fill="#e8d7b4" opacity="0.8" />
          <rect x="286" y="88" width="7" height="3" rx="1" fill={handle} />

          {/* Unterschränke mit Schubladen */}
          <rect x="12" y="115.5" width="296" height="30.5" fill={u('woodV')} />
          <rect x="12" y="115.5" width="296" height="30.5" fill={u('grain')} />
          <rect x="12" y="115.5" width="296" height="4" fill="#000" opacity="0.22" />
          {[0, 1, 2, 3].map((i) => {
            const x = 12 + i * 74
            return (
              <g key={i}>
                <rect x={x + 0.6} y="116" width="72.8" height="10" {...seam} />
                <rect x={x + 0.6} y="126.4" width="72.8" height="19.2" {...seam} />
                <rect x={x + 27} y="119.6" width="20" height="1.8" rx="0.9" fill={handle} />
                <rect x={x + 27} y="129.6" width="20" height="1.8" rx="0.9" fill={handle} />
              </g>
            )
          })}
          <rect x="12" y="146" width="296" height="4" fill="#0b0b0c" />
          <ellipse cx="160" cy="151.5" rx="158" ry="3.5" fill="#000" opacity="0.35" filter={u('soft2')} />
        </>
      )}

      {kind === 'treppen' && (
        <>
          {/* Bild an der Wand */}
          <rect x="30" y="26" width="58" height="46" fill="#000" opacity="0.22" filter={u('soft')} />
          <rect x="28" y="22" width="58" height="46" fill="#1b1b1d" />
          <rect x="31" y="25" width="52" height="40" fill="#f3f0ea" />
          <circle cx="50" cy="44" r="10" fill={u('gold')} />
          <path d="M36 58 Q52 46 78 54" fill="none" stroke="#1b1b1d" strokeWidth="1.4" />
          <path d="M60 32 H76" stroke="#1b1b1d" strokeWidth="0.8" />

          {/* Schwebende Stufen mit LED */}
          {Array.from({ length: 8 }, (_, i) => {
            const x = 44 + i * 30
            const y = 138 - i * 17
            return (
              <g key={i}>
                <rect x={x + 3} y={y + 7} width="44" height="7" fill="#000" opacity="0.3" filter={u('soft2')} />
                <rect x={x + 5} y={y + 8} width="36" height="9" fill={u('led')} opacity="0.7" filter={u('soft2')} />
                <polygon points={`${x},${y} ${x + 44},${y} ${x + 46},${y + 2} ${x + 2},${y + 2}`} fill={W.a} />
                <rect x={x + 2} y={y + 2} width="44" height="6" fill={u('woodV')} />
                <rect x={x + 2} y={y + 2} width="44" height="6" fill={u('grain')} />
                <rect x={x + 2} y={y + 2} width="44" height="0.6" fill="#fff" opacity={hi * 2} />
              </g>
            )
          })}

          {/* Pflanze unter der Treppe */}
          <path d="M262 126 H286 L283 150 H265Z" fill="#1b1b1d" />
          <path d="M262 126 H286 L285.6 128 H262.4Z" fill={u('gold')} />
          {[[-40, 266, 108, 4, 16], [-12, 272, 100, 4.5, 20], [18, 280, 104, 4, 18], [48, 286, 112, 3.5, 14], [-70, 262, 116, 3.5, 12]].map(([r, cx, cy, rx, ry], i) => (
            <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry} fill={i % 2 ? '#4f7b4b' : '#6b9d64'} transform={`rotate(${r} ${cx} ${cy})`} />
          ))}
          <ellipse cx="274" cy="151" rx="16" ry="2.4" fill="#000" opacity="0.3" filter={u('soft2')} />

          {/* Glasgeländer mit goldenem Handlauf */}
          <polygon points="46,146 300,2 300,-34 46,110" fill={u('glass')} stroke="#fff" strokeOpacity="0.45" strokeWidth="0.6" />
          <path d="M46 110 L300 -34" stroke={u('gold')} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M70 120 L130 86" stroke="#fff" strokeOpacity="0.25" strokeWidth="3" />
        </>
      )}

      {kind === 'innenausbau' && (
        <>
          {/* Teppich */}
          <polygon points="76,158 244,158 280,194 40,194" style={{ fill: 'var(--illu-rug)' }} />
          <rect x="16" y="16" width="292" height="138" fill="#000" opacity="0.28" filter={u('soft')} />

          {/* Korpus */}
          <rect x="14" y="12" width="292" height="138" fill={u('wood')} />
          <rect x="14" y="12" width="292" height="138" fill={u('grain')} />

          {/* Schranktüren links und rechts mit Griffleiste */}
          {[18, 57, 225, 264].map((x, i) => (
            <g key={x}>
              <rect x={x} y="16" width="38" height="130" fill={u('woodV')} />
              <rect x={x} y="16" width="38" height="130" fill={u('grain')} />
              <rect x={x + 0.5} y="16.5" width="37" height="129" {...seam} />
              <rect x={i % 2 ? x + 2 : x + 33} y="66" width="2.4" height="28" rx="1.2" fill={handle} />
              <path d={`M${x + 1} 17 h36 v2 h-36Z`} fill="#fff" opacity={hi} />
            </g>
          ))}

          {/* Offene Nische: beleuchtet */}
          <rect x="99" y="16" width="122" height="96" fill={W.c} />
          <rect x="99" y="16" width="122" height="96" fill="#000" opacity={t === 1 ? 0.2 : 0.35} />
          {[16, 52, 84].map((y) => (
            <rect key={y} x="99" y={y + 4} width="122" height="20" fill={u('led')} />
          ))}
          {[48, 80].map((y) => (
            <g key={y}>
              <rect x="99" y={y} width="122" height="4" fill={W.a} />
              <rect x="99" y={y + 4} width="122" height="1.2" fill="#fff6dc" opacity="0.8" />
            </g>
          ))}
          {/* Bücher und Deko */}
          {[[106, 22, '#ece6d8'], [112, 26, '#2c2c2e'], [118, 24, '#c9a24f'], [123, 20, '#8e9aa6'], [128, 25, '#e0d6c4']].map(([x, h, c], i) => (
            <rect key={i} x={x} y={48 - h} width={i === 3 ? 4 : 5.4} height={h} fill={c} />
          ))}
          <path d="M131 48 L139 26 L143 27.5 L136 48Z" fill="#3c3c40" />
          <path d="M168 48 Q160 40 166 30 Q170 26 174 30 Q180 40 172 48Z" fill="#f2efe8" />
          <path d="M170 30 Q168 20 162 16 M171 30 Q175 20 182 18" fill="none" stroke="#6b5a3e" strokeWidth="0.7" />
          <rect x="192" y="30" width="18" height="18" fill="#1b1b1d" />
          <rect x="194" y="32" width="14" height="14" fill="#efe9de" />
          <circle cx="201" cy="39" r="4" fill={u('gold')} />
          <path d="M108 80 H140 V76 H108Z M110 76 H138 V72.5 H110Z M109 72.5 H136 V69.5 H109Z" fill="#d8cfc0" />
          <path d="M110 76 H138 V72.5 H110Z" fill="#2c2c2e" />
          <path d="M160 80 H176 L174 70 H162Z" fill="#e9e5de" />
          {[[-30, 164, 66], [8, 168, 62], [38, 173, 65]].map(([r, cx, cy], i) => (
            <ellipse key={i} cx={cx} cy={cy} rx="2.4" ry="6" fill={i % 2 ? '#4f7b4b' : '#6b9d64'} transform={`rotate(${r} ${cx} ${cy})`} />
          ))}
          <ellipse cx="200" cy="77" rx="12" ry="3" fill={u('gold')} />
          <path d="M188 77 Q200 84 212 77" fill="#a8822f" />

          {/* Sideboard mit Schubladen */}
          <rect x="99" y="112" width="122" height="34" fill={u('woodV')} />
          <rect x="99" y="112" width="122" height="34" fill={u('grain')} />
          <rect x="99" y="112" width="122" height="1" fill="#fff" opacity={hi * 2} />
          {[0, 1].map((i) => (
            <g key={i}>
              <rect x={99.5 + i * 61} y="112.5" width="60" height="33" {...seam} />
              <rect x={119 + i * 61} y="118" width="20" height="1.8" rx="0.9" fill={handle} />
            </g>
          ))}
          <rect x="14" y="146" width="292" height="4" fill="#0b0b0c" />
          <ellipse cx="160" cy="151.5" rx="150" ry="3" fill="#000" opacity="0.35" filter={u('soft2')} />
        </>
      )}

      {kind === 'moebel' && (
        <>
          {/* Bild und Pendelleuchten */}
          <rect x="28" y="34" width="54" height="66" fill="#000" opacity="0.2" filter={u('soft')} />
          <rect x="26" y="30" width="54" height="66" fill="#1b1b1d" />
          <rect x="29" y="33" width="48" height="60" fill="#f1ede6" />
          <path d="M29 76 Q44 60 58 70 T77 62 V93 H29Z" fill="#9aa9a0" opacity="0.7" />
          <path d="M29 84 Q48 74 77 82 V93 H29Z" fill="#4c5b55" opacity="0.7" />
          <circle cx="62" cy="48" r="6" fill={u('gold')} />
          {[124, 196].map((x) => (
            <g key={x}>
              <path d={`M${x} 0 V40`} stroke="#1b1b1d" strokeWidth="0.8" />
              <polygon points={`${x - 13},58 ${x + 13},58 ${x + 40},118 ${x - 40},118`} fill={u('cone')} />
              <path d={`M${x - 14} 58 Q${x - 13} 40 ${x} 40 Q${x + 13} 40 ${x + 14} 58Z`} fill="#1b1b1d" />
              <ellipse cx={x} cy="58" rx="14" ry="2.2" fill={u('gold')} />
              <ellipse cx={x} cy="58.6" rx="6" ry="1.2" fill="#fff6dc" />
            </g>
          ))}

          {/* Stühle hinter dem Tisch */}
          {[92, 140, 180, 228].map((x) => (
            <g key={x}>
              <rect x={x - 13} y="80" width="26" height="34" rx="6" fill="#d9d2c6" />
              <rect x={x - 13} y="80" width="26" height="34" rx="6" fill="#000" opacity={t === 1 ? 0.55 : 0.08} />
              <path d={`M${x - 9} 126 V150 M${x + 9} 126 V150`} stroke="#1b1b1d" strokeWidth="1.6" />
            </g>
          ))}

          {/* Tisch */}
          <ellipse cx="160" cy="151.5" rx="120" ry="4" fill="#000" opacity="0.35" filter={u('soft2')} />
          <path d="M78 124 L76 147 M242 124 L244 147" stroke={W.c} strokeWidth="3.4" />
          <polygon points="54,108 266,108 282,120 38,120" fill={u('wood')} />
          <polygon points="54,108 266,108 282,120 38,120" fill={u('grain')} />
          <polygon points="56,108.6 264,108.6 266,110 54,110" fill="#fff" opacity={hi * 1.5} />
          <rect x="38" y="120" width="244" height="6" fill={u('woodV')} />
          <rect x="38" y="120" width="244" height="0.7" fill="#fff" opacity={hi * 2} />
          <polygon points="52,126 61,126 58.5,152 55,152" fill={W.c} />
          <polygon points="259,126 268,126 265,152 261.5,152" fill={W.c} />

          {/* Deko auf dem Tisch */}
          <path d="M154 112 Q150 104 155 96 L165 96 Q170 104 166 112Z" fill="#f2efe8" />
          <path d="M160 96 Q156 80 146 70 M160 96 Q164 78 176 68 M160 96 V72" fill="none" stroke="#6b5a3e" strokeWidth="0.8" />
          {[[148, 74], [154, 82], [172, 72], [166, 82], [160, 76]].map(([cx, cy], i) => (
            <ellipse key={i} cx={cx} cy={cy} rx="1.8" ry="3.4" fill="#7da373" transform={`rotate(${i * 40 - 60} ${cx} ${cy})`} />
          ))}
          <ellipse cx="212" cy="111" rx="14" ry="2.6" fill={u('gold')} />
          <path d="M198 111 Q212 119 226 111" fill="#a8822f" />
          <circle cx="207" cy="108" r="3.4" fill="#f2c94c" />
          <circle cx="214" cy="107.5" r="3.4" fill="#e9b93a" />
          <circle cx="219" cy="109" r="3" fill="#f2c94c" />
        </>
      )}
    </svg>
  )
}

const services = {
  kuechen: {
    title: 'Küchen nach Maß',
    lead: 'Jede Küche ein Einzelstück: geplant für Ihren Raum, gebaut in unserer Werkstatt in Sonthofen.',
    points: ['Planung vor Ort mit 3D-Entwurf', 'Massivholz oder furniert, Fronten in Wunschfarbe', 'Einbau inkl. Geräte und Arbeitsplatten'],
  },
  treppen: {
    title: 'Treppen & Geländer',
    lead: 'Vom klassischen Holzstieg bis zur freitragenden Wangentreppe, sicher, langlebig und schön.',
    points: ['Neubau und Renovierung alter Treppen', 'Eiche, Esche, Buche oder Lärche', 'Geländer aus Holz, Edelstahl oder Glas'],
  },
  innenausbau: {
    title: 'Innenausbau',
    lead: 'Wandverkleidungen, Einbauschränke und Türen, die Ihre Räume wärmer und praktischer machen.',
    points: ['Einbauschränke unter Dachschrägen', 'Wand- und Deckenverkleidungen', 'Innentüren und Zargen'],
  },
  moebel: {
    title: 'Möbel & Reparatur',
    lead: 'Tische, Bänke und Lieblingsstücke, neu gebaut oder liebevoll restauriert.',
    points: ['Esstische aus heimischem Holz', 'Restaurierung alter Möbel', 'Kleinreparaturen schnell erledigt'],
  },
}

const refs = [
  { kind: 'kuechen', tone: 0, title: 'Landhausküche in Eiche', place: 'Wertach' },
  { kind: 'treppen', tone: 1, title: 'Schwebetreppe in Schwarz', place: 'Immenstadt' },
  { kind: 'innenausbau', tone: 2, title: 'Wohnwand mit Regal', place: 'Kempten' },
  { kind: 'kuechen', tone: 2, title: 'Küche in Nussbaum', place: 'Oberstdorf' },
  { kind: 'moebel', tone: 0, title: 'Esstisch Altholz', place: 'Sonthofen' },
  { kind: 'treppen', tone: 0, title: 'Treppe mit Glasgeländer', place: 'Fischen' },
]

const NAV = [
  ['start', 'Start'],
  ['leistungen', 'Leistungen'],
  ['referenzen', 'Referenzen'],
  ['ueber', 'Über uns'],
  ['kontakt', 'Kontakt'],
]

function WebsiteDemo() {
  const [view, setView] = useState('desktop')
  const [hist, setHist] = useState(['start'])
  const [menu, setMenu] = useState(false)
  const [filter, setFilter] = useState('alle')
  const [lightbox, setLightbox] = useState(null)
  const [call, setCall] = useState(false)
  const [form, setForm] = useState({ name: '', topic: 'Küchen nach Maß', msg: '' })
  const [sent, setSent] = useState(false)
  const scrollRef = useRef(null)
  const page = hist[hist.length - 1]

  const go = (p, extra) => {
    setHist((h) => [...h, p])
    setMenu(false)
    setLightbox(null)
    if (extra?.topic) setForm((f) => ({ ...f, topic: extra.topic }))
    if (p === 'kontakt') setSent(false)
    scrollRef.current?.scrollTo({ top: 0 })
  }
  const back = () => {
    if (hist.length > 1) {
      setHist((h) => h.slice(0, -1))
      scrollRef.current?.scrollTo({ top: 0 })
    }
  }
  const url = `beispiel.camboapps.de/schreinerei${page === 'start' ? '' : '/' + page.replace('svc-', '')}`
  const svcKey = page.startsWith('svc-') ? page.slice(4) : null
  const svc = svcKey && services[svcKey]
  const active = svcKey ? 'leistungen' : page
  const shown = refs.filter((r) => filter === 'alle' || r.kind === filter)

  return (
    <div className="demo-web-wrap">
      <div className="demo-switch" role="tablist" aria-label="Ansicht">
        <button className={view === 'desktop' ? 'is-on' : ''} onClick={() => setView('desktop')} aria-selected={view === 'desktop'} role="tab">
          Computer
        </button>
        <button className={view === 'mobile' ? 'is-on' : ''} onClick={() => setView('mobile')} aria-selected={view === 'mobile'} role="tab">
          Handy
        </button>
      </div>
      <div className={`browser is-${view}`}>
        <div className="browser-bar">
          <span />
          <span />
          <span />
          <button className="browser-back" onClick={back} disabled={hist.length < 2} aria-label="Zurück">
            ‹
          </button>
          <div className="browser-url" key={url}>
            🔒 {url}
          </div>
        </div>
        <div className="ws" ref={scrollRef}>
          <header className="ws-head">
            <button className="ws-brand" onClick={() => go('start')}>
              <span className="ws-logo">A</span>
              <span>
                Schreinerei Alpholz
                <small>Meisterbetrieb · Oberallgäu</small>
              </span>
            </button>
            <nav className={menu ? 'is-open' : ''}>
              {NAV.map(([id, label]) => (
                <button key={id} className={active === id ? 'is-on' : ''} onClick={() => go(id)}>
                  {label}
                </button>
              ))}
            </nav>
            <button className="ws-burger" onClick={() => setMenu((m) => !m)} aria-label="Menü">
              {menu ? '✕' : '☰'}
            </button>
          </header>

          <div className="ws-page" key={page + filter}>
            {page === 'start' && (
              <>
                <div className="ws-hero">
                  <Illu kind="kuechen" tone={1} />
                  <div className="ws-hero-text">
                    <p>Meisterbetrieb im Oberallgäu seit drei Generationen</p>
                    <h4>Möbel nach Maß, gebaut für Generationen.</h4>
                    <div className="ws-btns">
                      <button className="ws-btn" onClick={() => setCall(true)}>
                        📞 Jetzt anrufen
                      </button>
                      <button className="ws-btn ws-btn-ghost" onClick={() => go('kontakt')}>
                        Angebot anfragen
                      </button>
                    </div>
                  </div>
                </div>
                <p className="ws-kicker">Was wir für Sie bauen</p>
                <div className="ws-tiles">
                  {Object.entries(services).map(([k, s], i) => (
                    <button key={k} className="ws-tile" onClick={() => go(`svc-${k}`)}>
                      <Illu kind={k} tone={i} />
                      <span>{s.title} ›</span>
                    </button>
                  ))}
                </div>
                <div className="ws-usp">
                  <span>🌲 Holz aus der Region</span>
                  <span>📐 Planung vor Ort</span>
                  <span>🛠️ Eigene Werkstatt</span>
                </div>
                <p className="ws-area">Im Einsatz zwischen Oberstdorf, Sonthofen und Kempten</p>
              </>
            )}

            {page === 'leistungen' && (
              <>
                <h4>Unsere Leistungen</h4>
                <div className="ws-list-cards">
                  {Object.entries(services).map(([k, s], i) => (
                    <button key={k} className="ws-list-card" onClick={() => go(`svc-${k}`)}>
                      <Illu kind={k} tone={i} />
                      <span>
                        <strong>{s.title}</strong>
                        <small>{s.lead}</small>
                      </span>
                      <em>›</em>
                    </button>
                  ))}
                </div>
              </>
            )}

            {svc && (
              <>
                <button className="ws-crumb" onClick={() => go('leistungen')}>
                  ‹ Alle Leistungen
                </button>
                <div className="ws-detail-hero">
                  <Illu kind={svcKey} tone={1} />
                </div>
                <h4>{svc.title}</h4>
                <p className="ws-lead">{svc.lead}</p>
                <ul className="ws-checks">
                  {svc.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <p className="ws-kicker">Passende Referenzen</p>
                <div className="ws-gallery ws-gallery-sm">
                  {refs
                    .filter((r) => r.kind === svcKey)
                    .map((r) => (
                      <button key={r.title} onClick={() => setLightbox(r)}>
                        <Illu kind={r.kind} tone={r.tone} />
                      </button>
                    ))}
                </div>
                <button className="ws-btn ws-btn-solid" onClick={() => go('kontakt', { topic: svc.title })}>
                  Angebot für {svc.title} anfragen
                </button>
              </>
            )}

            {page === 'referenzen' && (
              <>
                <h4>Referenzen</h4>
                <div className="ws-chips">
                  {[['alle', 'Alle'], ['kuechen', 'Küchen'], ['treppen', 'Treppen'], ['innenausbau', 'Innenausbau'], ['moebel', 'Möbel']].map(([k, l]) => (
                    <button key={k} className={filter === k ? 'is-on' : ''} onClick={() => setFilter(k)}>
                      {l}
                    </button>
                  ))}
                </div>
                <div className="ws-gallery">
                  {shown.map((r) => (
                    <button key={r.title} onClick={() => setLightbox(r)}>
                      <Illu kind={r.kind} tone={r.tone} />
                      <span>
                        {r.title}
                        <small>{r.place}</small>
                      </span>
                    </button>
                  ))}
                </div>
              </>
            )}

            {page === 'ueber' && (
              <>
                <h4>Über uns</h4>
                <p className="ws-lead">
                  Seit drei Generationen bauen wir in Sonthofen Möbel, Küchen und Treppen, mit Holz aus den Wäldern der
                  Region und einem Team aus sechs Schreinerinnen und Schreinern.
                </p>
                <div className="ws-team">
                  {['Meister', 'Gesellin', 'Geselle', 'Azubi'].map((r, i) => (
                    <div key={r}>
                      <span className={`ws-avatar a${i}`}>{['JA', 'LB', 'TK', 'MS'][i]}</span>
                      <small>{r}</small>
                    </div>
                  ))}
                </div>
                <div className="ws-hours">
                  <strong>Öffnungszeiten Werkstatt</strong>
                  <span>Mo–Do 7:00–17:00 · Fr 7:00–13:00</span>
                </div>
                <div className="ws-map">
                  <span>📍</span>
                  <small>Kartenausschnitt (in der echten Website mit Anfahrtsbeschreibung)</small>
                </div>
              </>
            )}

            {page === 'kontakt' && (
              <>
                <h4>Anfrage stellen</h4>
                {sent ? (
                  <div className="ws-sent">
                    <span>✓</span>
                    <strong>Danke{form.name ? `, ${form.name}` : ''}!</strong>
                    <small>Ihre Anfrage zu „{form.topic}“ ist angekommen. Wir melden uns meist am nächsten Werktag.</small>
                    <button className="ws-btn ws-btn-solid" onClick={() => go('start')}>
                      Zur Startseite
                    </button>
                  </div>
                ) : (
                  <form
                    className="ws-form"
                    onSubmit={(e) => {
                      e.preventDefault()
                      setSent(true)
                    }}
                  >
                    <input placeholder="Ihr Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                    <select value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })}>
                      {Object.values(services).map((s) => (
                        <option key={s.title}>{s.title}</option>
                      ))}
                    </select>
                    <textarea placeholder="Was dürfen wir für Sie bauen?" rows={3} value={form.msg} onChange={(e) => setForm({ ...form, msg: e.target.value })} />
                    <button className="ws-btn ws-btn-solid" type="submit">
                      Anfrage senden
                    </button>
                    <small className="ws-demo-note">Demo – es wird nichts verschickt.</small>
                  </form>
                )}
              </>
            )}
          </div>

          <footer className="ws-foot">
            <span>Schreinerei Alpholz · Sonthofen</span>
            <span>Impressum · Datenschutz</span>
          </footer>

        </div>
          {lightbox && (
          <div className="ws-overlay" onClick={() => setLightbox(null)}>
            <div className="ws-lightbox" onClick={(e) => e.stopPropagation()}>
              <Illu kind={lightbox.kind} tone={lightbox.tone} />
              <p>
                <strong>{lightbox.title}</strong> · {lightbox.place}
              </p>
              <button className="ws-btn ws-btn-solid" onClick={() => go('kontakt', { topic: services[lightbox.kind].title })}>
                So etwas möchte ich auch
              </button>
              <button className="ws-close" onClick={() => setLightbox(null)} aria-label="Schließen">
                ✕
              </button>
            </div>
          </div>
        )}
        {call && (
          <div className="ws-overlay" onClick={() => setCall(false)}>
            <div className="ws-lightbox ws-call" onClick={(e) => e.stopPropagation()}>
              <span className="ws-ring">📞</span>
              <strong>Anruf bei Schreinerei Alpholz</strong>
              <small>Auf dem Handy startet jetzt direkt der Anruf. (Demo)</small>
              <button className="ws-btn ws-btn-solid" onClick={() => setCall(false)}>
                Schließen
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

/* ---------- Demo 2: Digitaler Auftragszettel ---------- */
const jobs = [
  { id: 1, time: '08:00', title: 'Steckdosen erweitern', place: 'Musterweg 3, Kempten', tasks: ['3 Steckdosen Küche setzen', 'Leitung prüfen', 'Abdeckungen montieren'] },
  { id: 2, time: '10:30', title: 'Wallbox installieren', place: 'Beispielstraße 12, Waltenhofen', tasks: ['Zuleitung legen', 'Wallbox montieren', 'Messprotokoll erstellen'] },
  { id: 3, time: '14:00', title: 'E-Check Büro', place: 'Testgasse 7, Kempten', tasks: ['Sichtprüfung', 'Messung aller Stromkreise', 'Prüfplakette anbringen'] },
]

function JobDemo() {
  const [open, setOpen] = useState(null)
  const [done, setDone] = useState({})
  const [checked, setChecked] = useState({})
  const [signed, setSigned] = useState(false)
  const [photo, setPhoto] = useState(false)
  const job = jobs.find((j) => j.id === open)
  const allChecked = job && job.tasks.every((_, i) => checked[`${job.id}-${i}`])

  const close = () => {
    setOpen(null)
    setSigned(false)
    setPhoto(false)
  }

  return (
    <div className="phone demo-phone">
      <div className="phone-notch" />
      <div className="app">
        {!job ? (
          <div className="app-screen" key="list">
            <div className="app-top">
              <small>Elektro Funkenflug</small>
              <strong>Heute · {jobs.length - Object.keys(done).length} offen</strong>
            </div>
            {jobs.map((j) => (
              <button key={j.id} className={`app-job ${done[j.id] ? 'is-done' : ''}`} onClick={() => setOpen(j.id)}>
                <span className="app-time">{j.time}</span>
                <span>
                  <strong>{j.title}</strong>
                  <small>{j.place}</small>
                </span>
                <span className="app-status">{done[j.id] ? '✓' : '›'}</span>
              </button>
            ))}
            <p className="app-hint">Tippen Sie auf einen Auftrag</p>
          </div>
        ) : done[job.id] ? (
          <div className="app-screen app-done" key="done">
            <div className="app-done-icon">
              <Icon name="check" size={30} />
            </div>
            <strong>Auftrag erledigt</strong>
            <small>Bericht als PDF ans Büro gesendet</small>
            <button className="app-btn" onClick={close}>
              Zurück zur Übersicht
            </button>
          </div>
        ) : (
          <div className="app-screen" key={`job-${job.id}`}>
            <button className="app-back" onClick={close}>
              ‹ Aufträge
            </button>
            <div className="app-top">
              <small>
                {job.time} · {job.place}
              </small>
              <strong>{job.title}</strong>
            </div>
            {job.tasks.map((t, i) => {
              const k = `${job.id}-${i}`
              return (
                <button key={k} className={`app-task ${checked[k] ? 'is-on' : ''}`} onClick={() => setChecked({ ...checked, [k]: !checked[k] })}>
                  <span className="app-box">{checked[k] ? '✓' : ''}</span>
                  {t}
                </button>
              )
            })}
            <div className="app-row">
              <button className={`app-chip ${photo ? 'is-on' : ''}`} onClick={() => setPhoto(true)}>
                📷 {photo ? '2 Fotos' : 'Foto'}
              </button>
              <button className={`app-chip ${signed ? 'is-on' : ''}`} onClick={() => setSigned(true)}>
                ✍️ Unterschrift
              </button>
            </div>
            <div className={`app-sign ${signed ? 'is-on' : ''}`}>
              <svg viewBox="0 0 200 50" aria-hidden="true">
                <path d="M8 36 C 22 10, 30 44, 44 24 S 62 12, 70 30 S 92 40, 100 20 C 106 8, 118 40, 130 26 S 150 18, 160 30 L 190 28" />
              </svg>
              {!signed && <span>Kunde unterschreibt hier</span>}
            </div>
            <button className="app-btn" disabled={!allChecked || !signed} onClick={() => setDone({ ...done, [job.id]: true })}>
              {allChecked && signed ? 'Auftrag abschließen' : 'Aufgaben abhaken & unterschreiben'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

/* ---------- Demo 3: Lokaler KI-Assistent ---------- */
const chat = [
  {
    q: 'Was kostet bei uns die Wartung einer Gastherme?',
    a: 'Laut Preisliste 2026 (Seite 4) berechnen wir für die Wartung einer Gastherme pauschal 149 € netto, inklusive Abgasmessung. Ersatzteile werden zusätzlich nach Verbrauch abgerechnet.',
    src: 'Preisliste_2026.pdf, S. 4',
  },
  {
    q: 'Schreib Frau Berger eine Antwort: Termin am Donnerstag muss auf Montag verschoben werden.',
    a: 'Sehr geehrte Frau Berger, leider müssen wir den Termin am Donnerstag verschieben. Wir würden gern am Montag um 9:00 Uhr zu Ihnen kommen. Passt Ihnen das? Wir bitten um Entschuldigung für die Umstände. Freundliche Grüße, Ihr Team von Sanitär Quellklar',
    src: 'Entwurf, bitte vor dem Senden prüfen',
  },
  {
    q: 'Haben wir noch Kartuschen für die Küchenarmatur auf Lager?',
    a: 'Ja. Laut Lagerliste vom Montag sind 6 Stück der 35-mm-Kartusche vorrätig, Lagerplatz Regal B3. Mindestbestand ist 4 Stück.',
    src: 'Lagerliste_KW49.xlsx',
  },
]

function AiDemo() {
  const [msgs, setMsgs] = useState([])
  const [typing, setTyping] = useState(null)
  const boxRef = useRef(null)
  const timer = useRef(null)

  useEffect(() => () => clearInterval(timer.current), [])
  useEffect(() => {
    boxRef.current?.scrollTo({ top: boxRef.current.scrollHeight, behavior: 'smooth' })
  }, [msgs, typing])

  const ask = (item) => {
    if (typing) return
    setMsgs((m) => [...m, { role: 'user', text: item.q }])
    let i = 0
    setTyping({ text: '', src: item.src })
    clearInterval(timer.current)
    setTimeout(() => {
      timer.current = setInterval(() => {
        i += 3
        setTyping({ text: item.a.slice(0, i), src: item.src })
        if (i >= item.a.length) {
          clearInterval(timer.current)
          setTyping(null)
          setMsgs((m) => [...m, { role: 'ai', text: item.a, src: item.src }])
        }
      }, 18)
    }, 500)
  }

  const asked = new Set(msgs.filter((m) => m.role === 'user').map((m) => m.text))

  return (
    <div className="ai">
      <div className="ai-head">
        <span className="ai-dot" />
        <strong>Büro-Assistent</strong>
        <span className="ai-local">🔒 läuft lokal im Betrieb</span>
      </div>
      <div className="ai-body" ref={boxRef}>
        {msgs.length === 0 && !typing && <p className="ai-empty">Wählen Sie unten eine Frage, die Mitarbeitende typischerweise stellen.</p>}
        {msgs.map((m, i) => (
          <div key={i} className={`ai-msg ${m.role}`}>
            <p>{m.text}</p>
            {m.src && <small>📄 {m.src}</small>}
          </div>
        ))}
        {typing && (
          <div className="ai-msg ai">
            <p>
              {typing.text || <span className="ai-dots">…</span>}
              <span className="ai-caret" />
            </p>
          </div>
        )}
      </div>
      <div className="ai-chips">
        {chat.map((c) => (
          <button key={c.q} disabled={!!typing || asked.has(c.q)} onClick={() => ask(c)}>
            {c.q}
          </button>
        ))}
        {asked.size === chat.length && !typing && (
          <button className="ai-reset" onClick={() => setMsgs([])}>
            Neu starten
          </button>
        )}
      </div>
    </div>
  )
}

/* ---------- Demo 0: Fertig-Template „Website Start“ – Beispiel Yoga-Studio (eine Vorlage, drei Farbstile) ---------- */
const starterStyles = [
  { id: 'salbei', label: 'Salbei' },
  { id: 'terrakotta', label: 'Terrakotta' },
  { id: 'abend', label: 'Abend' },
]

const yogaClasses = [
  { id: 'hatha', title: 'Hatha sanft', text: 'Ruhige Haltungen, bewusster Atem. Ideal zum Einstieg.', meta: '75 Min. · alle Level', pose: 'warrior' },
  { id: 'vinyasa', title: 'Vinyasa Flow', text: 'Fließende Abfolgen im Rhythmus des Atems.', meta: '60 Min. · mit Vorkenntnis', pose: 'dog' },
  { id: 'yin', title: 'Yin & Entspannung', text: 'Lange gehaltene Positionen, tiefes Loslassen.', meta: '75 Min. · alle Level', pose: 'child' },
  { id: 'ruecken', title: 'Rücken-Yoga', text: 'Kräftigen und mobilisieren, perfekt nach dem Büro.', meta: '60 Min. · alle Level', pose: 'seated' },
]

const yogaPlan = {
  Mo: [['09:00', 'Hatha sanft'], ['18:30', 'Rücken-Yoga'], ['20:00', 'Yin & Entspannung']],
  Di: [['07:00', 'Vinyasa Flow'], ['19:00', 'Hatha sanft']],
  Mi: [['10:00', 'Rücken-Yoga'], ['18:30', 'Vinyasa Flow']],
  Do: [['09:00', 'Hatha sanft'], ['19:00', 'Yin & Entspannung']],
  Fr: [['07:00', 'Vinyasa Flow'], ['17:30', 'Hatha sanft']],
  Sa: [['10:00', 'Vinyasa Flow'], ['11:45', 'Yin & Entspannung']],
}

const yogaPrices = [
  { title: 'Probestunde', price: 'kostenlos', text: 'Einfach vorbeikommen und ausprobieren.' },
  { title: '10er-Karte', price: '140 €', text: '6 Monate gültig, für alle Kurse.', hi: true },
  { title: 'Monatsabo', price: '69 €', text: 'So oft Sie möchten, monatlich kündbar.' },
]

function YogaLogo() {
  return (
    <svg viewBox="0 0 40 40" className="yg-logo" aria-hidden="true">
      <circle cx="20" cy="20" r="19" className="f-acc" />
      <circle cx="20" cy="12.5" r="3.2" className="f-sun-on" />
      <path d="M20 14.5c3.6 4 3.6 9.2 0 13.3-3.6-4.1-3.6-9.3 0-13.3z" className="f-on" />
      <path d="M19.2 27.6c-5.2-.4-8.6-3.4-9.8-8.4 4.8.6 8.2 3.5 9.8 8.4z" className="f-on o-8" />
      <path d="M20.8 27.6c5.2-.4 8.6-3.4 9.8-8.4-4.8.6-8.2 3.5-9.8 8.4z" className="f-on o-8" />
      <path d="M9 30.5c3.7-1.6 7.3-1.6 11 0s7.3 1.6 11 0" className="s-on" fill="none" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

// Figuren als Linien-Illustration (Kopf + Glieder mit runden Enden)
function Pose({ kind }) {
  const limb = { className: 's-fig', fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' }
  if (kind === 'warrior')
    return (
      <g>
        <path d="M80 58 L101 66 L106 82" {...limb} strokeWidth="6" />
        <path d="M80 58 L54 82" {...limb} strokeWidth="6" />
        <path d="M80 59 L80 37" {...limb} strokeWidth="9" />
        <path d="M55 41 L105 41" {...limb} strokeWidth="5" />
        <circle cx="80" cy="29" r="6" className="f-fig" />
      </g>
    )
  if (kind === 'dog')
    return (
      <g>
        <path d="M48 82 L84 40" {...limb} strokeWidth="7" />
        <path d="M84 40 L112 80 L118 82" {...limb} strokeWidth="6" />
        <circle cx="61" cy="69" r="6" className="f-fig" />
      </g>
    )
  if (kind === 'child')
    return (
      <g>
        <path d="M108 82 L80 82" {...limb} strokeWidth="6" />
        <path d="M102 74 L80 80" {...limb} strokeWidth="7" />
        <path d="M102 73 Q88 58 68 72" {...limb} strokeWidth="9" />
        <path d="M68 74 L36 81" {...limb} strokeWidth="4.5" />
        <circle cx="60" cy="77" r="5.5" className="f-fig" />
      </g>
    )
  return (
    <g>
      <path d="M56 82 Q80 70 104 82" {...limb} strokeWidth="7" />
      <path d="M80 76 L80 50" {...limb} strokeWidth="9" />
      <path d="M78 55 Q66 64 64 76 M82 55 Q94 64 96 76" {...limb} strokeWidth="4.5" />
      <circle cx="80" cy="41" r="6.5" className="f-fig" />
    </g>
  )
}

function ClassImage({ pose }) {
  return (
    <svg viewBox="0 14 160 78" className="yg-img" aria-hidden="true">
      <rect width="160" height="100" className="f-wall" />
      <circle cx="122" cy="30" r="40" className="f-blob" />
      <circle cx="40" cy="22" r="10" className="f-sun o-6" />
      <path d="M0 86 H160 V100 H0Z" className="f-wood" />
      <rect x="30" y="82" width="100" height="5" rx="2.5" className="f-acc" />
      <path d="M140 86 L136 70 L144 70Z" className="f-pot" />
      <path d="M140 70 Q132 58 128 50 M140 70 Q142 56 146 46 M140 70 Q148 62 154 58" className="s-plant" fill="none" strokeWidth="2.4" strokeLinecap="round" />
      <Pose kind={pose} />
    </svg>
  )
}

function YogaHero() {
  return (
    <svg viewBox="0 0 400 230" className="yg-hero-img" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="yg-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="s-sky1" />
          <stop offset="1" className="s-sky2" />
        </linearGradient>
      </defs>
      <rect width="400" height="230" fill="url(#yg-sky)" />
      <circle cx="160" cy="84" r="56" className="f-sun o-2" />
      <circle cx="160" cy="84" r="28" className="f-sun" />
      <path d="M196 46 l5 3 5-3 M212 56 l4 2.4 4-2.4 M184 38 l3.5 2 3.5-2" className="s-fig o-5" fill="none" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M0 152 L42 122 L84 138 L132 96 L174 128 L214 104 L254 134 L302 92 L352 126 L400 106 V230 H0Z" className="f-m3" />
      <path d="M132 96 L124 104 L129 103 L133 106 L137 102 L141 104Z M302 92 L294 100 L299 99 L303 102 L307 98 L311 100Z" className="f-snow" />
      <path d="M0 172 L62 142 L114 162 L172 130 L232 160 L292 138 L352 162 L400 144 V230 H0Z" className="f-m2" />
      <path d="M150 230 C182 204 232 208 262 192 C292 178 334 184 400 176 V183 C336 191 298 187 270 200 C240 214 196 213 172 230Z" className="f-river" />
      <path d="M0 192 C80 176 160 184 232 198 C302 212 362 204 400 198 V230 H0Z" className="f-m1" />
      <rect x="66" y="189" width="72" height="5" rx="2.5" className="f-acc" />
      {/* Baum-Haltung */}
      <g strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M102 153 L102 189" className="s-fig" strokeWidth="6.5" />
        <path d="M99 154 L84 168 L100 173" className="s-fig" strokeWidth="6" />
        <path d="M101 155 L101 129" className="s-fig" strokeWidth="10" />
        <path d="M97 131 L89 114 L101 98 M105 131 L113 114 L101 98" className="s-fig" strokeWidth="4.5" />
      </g>
      <circle cx="101" cy="119" r="7" className="f-fig" />
      <path d="M30 196 q2 -10 0 -16 M36 197 q3 -12 8 -18 M24 197 q-2 -8 -7 -12" className="s-plant" fill="none" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

function YogaStudio() {
  return (
    <svg viewBox="0 0 400 150" className="yg-studio" aria-hidden="true">
      <rect width="400" height="150" className="f-wall" />
      <rect x="120" y="14" width="160" height="80" rx="4" className="f-frame" />
      <rect x="126" y="20" width="148" height="68" className="f-sky2" />
      <circle cx="236" cy="50" r="12" className="f-sun" />
      <path d="M126 70 L152 52 L170 62 L196 40 L220 60 L246 48 L274 64 V88 H126Z" className="f-m3" />
      <path d="M126 80 L160 66 L192 76 L230 62 L274 78 V88 H126Z" className="f-m2" />
      <rect x="198" y="20" width="4" height="68" className="f-frame" />
      <path d="M0 104 H400 V150 H0Z" className="f-wood" />
      <path d="M0 118 H400 M0 134 H400" className="s-line" strokeWidth="1" />
      <path d="M70 110 L130 110 L122 140 L50 140Z" className="f-acc" />
      <path d="M170 110 L230 110 L234 140 L166 140Z" className="f-mat2" />
      <path d="M270 110 L330 110 L350 140 L278 140Z" className="f-mat3" />
      <path d="M200 0 V8" className="s-fig" strokeWidth="1.5" />
      <path d="M190 14 Q200 4 210 14Z" className="f-fig" />
      <path d="M34 104 L28 80 L46 80 L40 104Z" className="f-pot" />
      <path d="M37 80 Q22 62 18 44 M37 80 Q36 56 44 38 M37 80 Q50 64 58 54 M37 80 Q28 70 24 64" className="s-plant" fill="none" strokeWidth="3" strokeLinecap="round" />
      <path d="M366 104 L362 88 L376 88 L372 104Z" className="f-pot" />
      <path d="M369 88 Q360 76 358 66 M369 88 Q374 74 380 68" className="s-plant" fill="none" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  )
}

function YogaPortrait() {
  return (
    <svg viewBox="0 0 120 120" className="st-avatar" aria-hidden="true">
      <circle cx="60" cy="60" r="60" className="f-blob" />
      <path d="M24 120 Q28 86 60 84 Q92 86 96 120Z" className="f-cloth" />
      <rect x="54" y="68" width="12" height="18" rx="5" className="f-skin" />
      <circle cx="60" cy="27" r="9" className="f-hair" />
      <path d="M40 54 Q40 32 60 32 Q80 32 80 54 Q80 46 72 42 Q62 38 48 44 Q42 48 40 54Z" className="f-hair" />
      <ellipse cx="60" cy="56" rx="17" ry="19" className="f-skin" />
      <path d="M43 52 Q46 38 60 37 Q72 37 77 50 Q66 42 52 46 Q46 48 43 52Z" className="f-hair" />
      <path d="M53 58 q2 -1.6 4 0 M63 58 q2 -1.6 4 0" className="s-fig" fill="none" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M55 66 q5 3.5 10 0" className="s-fig" fill="none" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="43.5" cy="62" r="1.6" className="f-sun" />
    </svg>
  )
}

function StarterDemo() {
  const [style, setStyle] = useState('salbei')
  const [day, setDay] = useState('Mo')
  const [form, setForm] = useState({ name: '', kurs: 'Hatha sanft' })
  const [sent, setSent] = useState(false)
  const scrollRef = useRef(null)
  const refs = { kurse: useRef(null), preise: useRef(null), ueber: useRef(null), kontakt: useRef(null) }
  const jump = (k) => {
    const box = scrollRef.current
    const el = k === 'top' ? null : refs[k].current
    if (box) box.scrollTo({ top: el ? el.offsetTop - 50 : 0, behavior: 'smooth' })
  }

  return (
    <div className="demo-web-wrap">
      <div className="demo-switch" role="tablist" aria-label="Farbstil">
        {starterStyles.map((s) => (
          <button key={s.id} className={style === s.id ? 'is-on' : ''} onClick={() => setStyle(s.id)} aria-selected={style === s.id} role="tab">
            {s.label}
          </button>
        ))}
      </div>
      <div className="browser st-browser">
        <div className="browser-bar">
          <span />
          <span />
          <span />
          <div className="browser-url">🔒 illerblick-yoga.de</div>
        </div>
        <div className={`st st-${style}`} ref={scrollRef}>
          <header className="st-head">
            <button className="st-brand" onClick={() => jump('top')}>
              <YogaLogo />
              <span className="yg-word">
                Illerblick<small>Yoga · Kempten</small>
              </span>
            </button>
            <nav>
              <button onClick={() => jump('kurse')}>Kurse</button>
              <button onClick={() => jump('preise')}>Preise</button>
              <button onClick={() => jump('ueber')}>Über mich</button>
              <button className="st-nav-cta" onClick={() => jump('kontakt')}>Probestunde</button>
            </nav>
          </header>

          <section className="yg-hero">
            <YogaHero />
            <div className="yg-hero-text">
              <p className="st-kicker">Yoga in Kempten an der Iller</p>
              <h4>Ankommen. Durchatmen. Stark werden.</h4>
              <p>Kleine Gruppen, viel Licht und ein Blick auf die Berge. Für Einsteiger und Geübte.</p>
              <div className="yg-hero-btns">
                <button className="st-btn" onClick={() => jump('kontakt')}>Kostenlose Probestunde</button>
                <button className="st-btn st-btn-ghost" onClick={() => jump('kurse')}>Kursplan</button>
              </div>
            </div>
          </section>

          <section className="st-sec" ref={refs.kurse}>
            <p className="st-kicker">Kurse</p>
            <h5>Finden Sie Ihren Stil</h5>
            <div className="yg-classes">
              {yogaClasses.map((c) => (
                <article key={c.id} className="yg-class">
                  <ClassImage pose={c.pose} />
                  <div>
                    <strong>{c.title}</strong>
                    <p>{c.text}</p>
                    <small>{c.meta}</small>
                  </div>
                </article>
              ))}
            </div>
            <div className="yg-plan">
              <div className="yg-days" role="tablist" aria-label="Wochentag">
                {Object.keys(yogaPlan).map((d) => (
                  <button key={d} role="tab" aria-selected={day === d} className={day === d ? 'is-on' : ''} onClick={() => setDay(d)}>
                    {d}
                  </button>
                ))}
              </div>
              <ul key={day}>
                {yogaPlan[day].map(([t, k]) => (
                  <li key={t}>
                    <span>{t}</span>
                    {k}
                    <button
                      onClick={() => {
                        setForm((f) => ({ ...f, kurs: k }))
                        setSent(false)
                        jump('kontakt')
                      }}
                    >
                      Platz anfragen
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="yg-studio-wrap">
            <YogaStudio />
            <p>Licht, Holz und Bergblick: unser Studio für höchstens zwölf Menschen.</p>
          </section>

          <section className="st-sec" ref={refs.preise}>
            <p className="st-kicker">Preise</p>
            <h5>Einfach und fair</h5>
            <div className="yg-prices">
              {yogaPrices.map((p) => (
                <article key={p.title} className={`yg-price ${p.hi ? 'is-hi' : ''}`}>
                  <span>{p.title}</span>
                  <strong>{p.price}</strong>
                  <p>{p.text}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="st-sec st-about" ref={refs.ueber}>
            <YogaPortrait />
            <div>
              <p className="st-kicker">Über mich</p>
              <h5>Hallo, ich bin Mira</h5>
              <p>Yogalehrerin mit 500-Stunden-Ausbildung und Physiotherapeutin. Ich unterrichte achtsam, mit Humor und mit Blick darauf, was Ihr Körper heute braucht.</p>
            </div>
          </section>

          <section className="st-sec" ref={refs.kontakt}>
            <p className="st-kicker">Kontakt</p>
            <h5>Probestunde anfragen</h5>
            <div className="st-contact">
              <ul>
                <li>✉️ hallo@illerblick-yoga.de</li>
                <li>📞 0831 987 654 32</li>
                <li>📍 Musterweg 7, 87435 Kempten</li>
              </ul>
              {sent ? (
                <p className="st-sent">
                  Danke, {form.name.split(' ')[0]}! Ihre Anfrage für „{form.kurs}“ ist angekommen. (Demo)
                </p>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    if (form.name.trim()) setSent(true)
                  }}
                >
                  <input placeholder="Ihr Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} aria-label="Ihr Name" />
                  <select value={form.kurs} onChange={(e) => setForm({ ...form, kurs: e.target.value })} aria-label="Kurs">
                    {yogaClasses.map((c) => (
                      <option key={c.id}>{c.title}</option>
                    ))}
                  </select>
                  <button className="st-btn" type="submit" disabled={!form.name.trim()}>
                    Anfrage senden
                  </button>
                </form>
              )}
            </div>
          </section>

          <footer className="st-foot">
            <YogaLogo /> © Illerblick Yoga · Impressum · Datenschutz
          </footer>
        </div>
      </div>
    </div>
  )
}

const examples = [
  {
    id: 'start',
    tab: 'Fertig-Website',
    company: 'Illerblick Yoga',
    kind: 'Website Start',
    title: 'In drei Tagen professionell online',
    situation: 'Eine Yogalehrerin eröffnet ihr kleines Studio in Kempten. Sie braucht schnell einen schönen Auftritt mit eigener Domain und E-Mail-Adresse, aber kein großes Budget.',
    solution: 'Die fertige Vorlage, gefüllt mit ihrem Logo, ihren Kursen, dem Kursplan, Preisen und Bildern. Farbstil gewählt, Domain gesichert, E-Mail-Adresse eingerichtet, Impressum und Datenschutz angelegt. Probieren Sie die drei Farbstile und den Kursplan aus.',
    package: 'Paket „Website Start“',
    price: '299 € + 29 €/Monat',
    benefit: 'Professionell auffindbar ab dem ersten Tag, ohne lange Abstimmung und zu planbaren Kosten.',
    Demo: StarterDemo,
  },
  {
    id: 'website',
    tab: 'Website zum Durchklicken',
    company: 'Schreinerei Alpholz',
    kind: 'Webseite',
    title: 'Eine Website, die Anrufe bringt',
    situation: 'Ein Schreinerbetrieb mit sechs Mitarbeitenden wird online kaum gefunden, die alte Seite ist auf dem Handy nicht lesbar.',
    solution: 'Klare Startseite mit Anruf-Knopf, eigene Seiten pro Leistung, Referenz-Galerie mit Filter und Großansicht, „Über uns“ mit Team und Öffnungszeiten und ein Anfrageformular, das die gewünschte Leistung gleich mitnimmt. Perfekt auf dem Handy.',
    package: 'Paket „Standard“',
    price: '1.490 €',
    benefit: 'Mehr Anfragen aus der Region, weniger Erklärungsbedarf am Telefon.',
    Demo: WebsiteDemo,
  },
  {
    id: 'auftrag',
    tab: 'Digitaler Auftragszettel',
    company: 'Elektro Funkenflug',
    kind: 'Web-App',
    title: 'Schluss mit Zettelwirtschaft',
    situation: 'Ein Elektrobetrieb schreibt Aufträge auf Papier. Zettel gehen verloren, abends wird alles noch einmal abgetippt.',
    solution: 'Eine Web-App fürs Handy: Aufträge des Tages, Aufgaben abhaken, Fotos, Unterschrift des Kunden, und der Bericht geht automatisch als PDF ans Büro.',
    package: 'Paket „Web-App Start“',
    price: 'ab 6.900 €',
    benefit: 'Spart pro Monteur täglich Schreibarbeit, nichts geht mehr verloren. Möglicherweise förderfähig über den Digitalbonus.',
    Demo: JobDemo,
  },
  {
    id: 'ki',
    tab: 'KI-Assistent',
    company: 'Sanitär Quellklar',
    kind: 'Lokale KI',
    title: 'Das Betriebswissen auf Knopfdruck',
    situation: 'Im Büro wird ständig nach Preisen, Lagerbeständen und Vorlagen gesucht. Kundendaten sollen aber nicht in fremde Clouds.',
    solution: 'Ein lokaler KI-Assistent, der Preislisten, Lagerlisten und Vorlagen kennt, Fragen beantwortet, die Quelle nennt und Antwort-E-Mails entwirft.',
    package: 'Paket „KI-Assistent mit Ihren Dokumenten“',
    price: 'ab 3.900 €',
    benefit: 'Schnelle Antworten im Büroalltag, und die Daten bleiben im Haus. KI-Projekte sind oft förderfähig.',
    Demo: AiDemo,
  },
]

export default function Showcase({ page = false }) {
  const [active, setActive] = useState(examples[0].id)
  const ex = examples.find((e) => e.id === active)
  const Demo = ex.Demo
  return (
    <section className={`section ${page ? 'page-showcase' : ''}`} id="beispiele">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">Beispiele</p>
          {page ? <h1>So könnte Ihr Projekt aussehen</h1> : <h2>So könnte Ihr Projekt aussehen</h2>}
          <p className="section-lead">
            Vier typische Projekte zum Ausprobieren, von der fertigen Website für Selbstständige bis zur KI. Die Firmen
            sind erfunden, die Lösungen sind genau so umsetzbar.
          </p>
        </div>

        <div className="ex-tabs reveal" role="tablist" aria-label="Beispielprojekte">
          {examples.map((e) => (
            <button key={e.id} role="tab" aria-selected={active === e.id} className={`ex-tab ${active === e.id ? 'is-on' : ''}`} onClick={() => setActive(e.id)}>
              <small>{e.kind}</small>
              {e.tab}
            </button>
          ))}
        </div>

        <div className="ex" key={ex.id}>
          <div className="ex-text">
            <span className="ex-badge">Fiktives Beispiel · {ex.company}</span>
            <h3>{ex.title}</h3>
            <dl>
              <dt>Ausgangslage</dt>
              <dd>{ex.situation}</dd>
              <dt>Lösung</dt>
              <dd>{ex.solution}</dd>
              <dt>Nutzen</dt>
              <dd>{ex.benefit}</dd>
            </dl>
            <p className="ex-price">
              {ex.package}: <strong>{ex.price}</strong>
            </p>
            <a
              className="btn"
              href={href('/#kontakt')}
              onClick={(e) => prefillContact(`Hallo Herr Becker,\n\nich habe das Beispiel „${ex.tab}“ gesehen. So etwas könnte ich mir auch vorstellen.\n\nKurz zu mir und meinem Unternehmen:\n`, ex.tab, e)}
            >
              So etwas möchte ich auch <Icon name="arrow" size={18} />
            </a>
          </div>
          <div className="ex-demo">
            <Demo />
            <p className="ex-try">
              <Icon name="spark" size={14} /> Zum Ausprobieren: einfach klicken
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
