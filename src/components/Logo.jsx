// Bildmarke: Allgäuer Gipfel als Linie, darauf ein Sendemast (wie auf dem Grünten),
// der Funkwellen aussendet: Berge + digital.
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
      <polyline points="10,50 22,37 30,44 40,28 54,50" fill="none" stroke="#4FD1C5" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M36.6 29.5 L43.4 29.5 L40.9 15.5 L39.1 15.5Z" fill="#F5F7FB" />
      <rect x="37.6" y="21.6" width="4.8" height="1.8" rx=".6" fill="#F5F7FB" />
      <path d="M40 15.5 V11.5" stroke="#F5F7FB" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="40" cy="9" r="2.4" fill="#FF6B4A" />
      <path d="M44.21 5.46A5.5 5.5 0 0 1 44.21 12.54 M35.79 5.46A5.5 5.5 0 0 0 35.79 12.54 M47.28 2.89A9.5 9.5 0 0 1 47.28 15.11 M32.72 2.89A9.5 9.5 0 0 0 32.72 15.11" fill="none" stroke="#FF6B4A" strokeWidth="2.1" strokeLinecap="round" />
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
