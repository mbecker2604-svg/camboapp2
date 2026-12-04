// Bildmarke: Allgäuer Gipfel als Linie, darauf ein Sendemast (wie auf dem Grünten),
// der Funkwellen aussendet: Berge + digital.
export function LogoMark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="lm-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#111916" />
          <stop offset="1" stopColor="#2c4a3b" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill="url(#lm-bg)" />
      <path d="M37.3 31 L42.7 31 L40.7 18.5 L39.3 18.5Z" fill="#F4F2EB" opacity=".92" />
      <rect x="38" y="23.4" width="4" height="1.5" rx=".5" fill="#F4F2EB" />
      <path d="M40 18.5 V15.8" stroke="#F4F2EB" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="40" cy="13.5" r="2.1" fill="#C5F36B" />
      <path d="M43.45 10.61A4.5 4.5 0 0 1 43.45 16.39 M36.55 10.61A4.5 4.5 0 0 0 36.55 16.39 M46.13 8.36A8 8 0 0 1 46.13 18.64 M33.87 8.36A8 8 0 0 0 33.87 18.64" fill="none" stroke="#C5F36B" strokeWidth="1.9" strokeLinecap="round" />
      <polyline points="10,50 22,37 30,44 40,28 54,50" fill="none" stroke="#C5F36B" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  )
}

// V2: Wortmarke „cambo.apps“ mit Akzent-Punkt, darunter „Allgäu Digital Studio“.
// Die Bildmarke (LogoMark) bleibt für Favicon und App-Icon.
export default function Logo() {
  return (
    <span className="logo v2-logo">
      <span className="logo-name">
        cambo<span className="logo-dot">.</span>apps
      </span>
      <span className="logo-region">Allgäu Digital Studio</span>
    </span>
  )
}
