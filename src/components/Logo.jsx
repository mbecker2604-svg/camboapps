// Bildmarke (vereinfacht): ein Allgäuer Gipfel als Linie mit Netzwerk-Knoten,
// orangefarbener Punkt auf dem höchsten Gipfel.
export function LogoMark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="lm-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#15255A" />
          <stop offset="1" stopColor="#2F4FD0" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill="url(#lm-bg)" />
      <polyline points="11,45 23,31 31,39 41,20 53,45" fill="none" stroke="#4FD1C5" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx="41" cy="20" r="5" fill="#FF6B4A" stroke="#15255A" strokeWidth="1.5" />
    </svg>
  )
}

export default function Logo({ size = 40 }) {
  return (
    <span className="logo">
      <LogoMark size={size} />
      <span className="logo-text">
        <span className="logo-name">
          cambo<span className="logo-apps">apps</span>
        </span>
        <span className="logo-region">Allgäu</span>
      </span>
    </span>
  )
}
