/* eslint-disable react-refresh/only-export-components */
// Stylized inline SVG brand marks (illustrative, not official trademarks)

export const AppleLogo = () => (
  <svg viewBox="0 0 32 32" className="h-9 w-9" fill="currentColor" aria-hidden="true">
    <path d="M22.5 17.2c0-3.4 2.8-5 2.9-5.1-1.6-2.3-4-2.6-4.9-2.7-2.1-.2-4.1 1.2-5.1 1.2s-2.7-1.2-4.5-1.2c-2.3 0-4.4 1.4-5.6 3.5-2.4 4.1-.6 10.2 1.7 13.5 1.1 1.6 2.5 3.5 4.3 3.4 1.7-.1 2.4-1.1 4.5-1.1s2.7 1.1 4.5 1.1 3.1-1.6 4.2-3.3c1.3-1.9 1.9-3.7 1.9-3.8-.1 0-3.6-1.4-3.6-5.5zM19.1 7.3c.9-1.1 1.6-2.7 1.4-4.3-1.4 0-3 .9-4 2.1-.8 1-1.6 2.6-1.4 4.2 1.6.1 3.2-.9 4-2z" />
  </svg>
)

export const SamsungLogo = () => (
  <svg viewBox="0 0 96 32" className="h-7" fill="currentColor" aria-hidden="true">
    <ellipse cx="48" cy="16" rx="46" ry="13" fill="none" stroke="currentColor" strokeWidth="2" />
    <text x="48" y="21" textAnchor="middle" fontSize="12.5" fontWeight="700" letterSpacing="1">SAMSUNG</text>
  </svg>
)

export const OnePlusLogo = () => (
  <svg viewBox="0 0 32 32" className="h-9 w-9" fill="currentColor" aria-hidden="true">
    <path d="M6 10a4 4 0 0 1 4-4h12v3H10a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V14h3v8a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4V10z" />
    <path d="M22 3h3v3.5h3.5v3H25V13h-3V9.5h-3.5v-3H22z" />
  </svg>
)

export const XiaomiLogo = () => (
  <svg viewBox="0 0 32 32" className="h-9 w-9" fill="currentColor" aria-hidden="true">
    <rect x="3" y="3" width="26" height="26" rx="7" fill="none" stroke="currentColor" strokeWidth="2.2" />
    <path d="M8 22V10h7.5c3 0 4.5 1.5 4.5 4v8h-3v-7.6c0-1-.6-1.6-1.6-1.6H11V22H8zm5.5 0v-7h3v7h-3zM22 22V10h3v12h-3z" />
  </svg>
)

export const RealmeLogo = () => (
  <svg viewBox="0 0 96 32" className="h-7" fill="currentColor" aria-hidden="true">
    <text x="48" y="22" textAnchor="middle" fontSize="16" fontWeight="700" fontStyle="italic" letterSpacing="-0.5">realme</text>
  </svg>
)

export const VivoLogo = () => (
  <svg viewBox="0 0 72 32" className="h-7" fill="currentColor" aria-hidden="true">
    <text x="36" y="23" textAnchor="middle" fontSize="18" fontWeight="600" letterSpacing="-0.5">vivo</text>
  </svg>
)

export const GoogleLogo = () => (
  <svg viewBox="0 0 32 32" className="h-9 w-9" fill="none" aria-hidden="true">
    <path d="M16 6a10 10 0 1 0 9.6 12.8H16v-4.6h14.2c.2 1 .3 2 .3 3.1A14.5 14.5 0 1 1 16 1.5c3.7 0 7 1.4 9.5 3.6l-3.3 3.3A9.9 9.9 0 0 0 16 6z" fill="currentColor" />
  </svg>
)

export const NothingLogo = () => (
  <svg viewBox="0 0 32 32" className="h-9 w-9" fill="currentColor" aria-hidden="true">
    <circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 2.2" />
    <circle cx="16" cy="16" r="7.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 1.6" />
    <circle cx="16" cy="16" r="2" />
  </svg>
)

export const brandLogoMap = {
  apple: AppleLogo,
  samsung: SamsungLogo,
  oneplus: OnePlusLogo,
  xiaomi: XiaomiLogo,
  realme: RealmeLogo,
  vivo: VivoLogo,
  google: GoogleLogo,
  nothing: NothingLogo,
}
