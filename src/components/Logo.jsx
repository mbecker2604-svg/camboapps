// Bildmarke: Allgäuer Bergkette mit Netzwerk-Grat (digital),
// Doppeltürme der Basilika St. Lorenz und die Iller (Kempten).
export function LogoMark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="lm-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0B1426" />
          <stop offset="1" stopColor="#1F3A8A" />
        </linearGradient>
        <linearGradient id="lm-mtn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3B5BDB" />
          <stop offset="1" stopColor="#101C3D" />
        </linearGradient>
        <clipPath id="lm-clip">
          <rect width="64" height="64" rx="15" />
        </clipPath>
      </defs>
      <g clipPath="url(#lm-clip)">
        <rect width="64" height="64" fill="url(#lm-bg)" />
        <rect x="10" y="12" width="3" height="3" rx=".6" fill="#F5F7FB" opacity=".9" />
        <rect x="17" y="8" width="2" height="2" rx=".4" fill="#4FD1C5" />
        <rect x="50" y="11" width="2.5" height="2.5" rx=".5" fill="#FF6B4A" />
        <path d="M0 44 L12 33 L20 39 L29 29 L41 40 L52 30 L64 38 V64 H0Z" fill="#22357A" opacity=".85" />
        <path d="M0 52 L16 31 L24 39 L35 15 L45 33 L51 27 L64 45 V64 H0Z" fill="url(#lm-mtn)" />
        <path d="M35 15 L30.6 24.6 L33.3 23 L35.4 25.4 L37.6 22.6 L40 24.4Z" fill="#F5F7FB" />
        <path d="M16 31 L13.4 34.4 L15.4 33.6 L17 35 L18.2 33.4Z" fill="#F5F7FB" opacity=".85" />
        <polyline
          points="16,31 24,39 35,15 45,33 51,27"
          fill="none"
          stroke="#4FD1C5"
          strokeWidth="1.8"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <circle cx="16" cy="31" r="1.9" fill="#F5F7FB" />
        <circle cx="24" cy="39" r="1.7" fill="#F5F7FB" />
        <circle cx="45" cy="33" r="1.7" fill="#F5F7FB" />
        <circle cx="51" cy="27" r="1.9" fill="#F5F7FB" />
        <circle cx="35" cy="15" r="2.8" fill="#FF6B4A" stroke="#0B1426" strokeWidth="1" />
        <g fill="#F5F7FB">
          <path d="M11 55 V46.8 Q12.2 44.4 13.4 46.8 V55Z" />
          <path d="M16.6 55 V46.8 Q17.8 44.4 19 46.8 V55Z" />
          <path d="M13.4 55 V50.2 L15 48.6 L16.6 50.2 V55Z" />
          <rect x="11.95" y="43.2" width=".5" height="1.8" />
          <rect x="17.55" y="43.2" width=".5" height="1.8" />
        </g>
        <path
          d="M0 58.5 q5 -3 10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0"
          fill="none"
          stroke="#4FD1C5"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity=".8"
        />
      </g>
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
