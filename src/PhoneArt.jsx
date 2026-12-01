/* eslint-disable react-refresh/only-export-components */
// Custom inline SVG phone illustrations per model.
// Each has a unique gradient id to avoid collisions when rendered together.

const Frame = ({ id, children, body = '#1C1917', screen = '#0F766E', accent = '#F59E0B' }) => (
  <svg viewBox="0 0 160 220" xmlns="http://www.w3.org/2000/svg" className="h-full w-full" aria-hidden="true">
    <defs>
      <linearGradient id={`body-${id}`} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stopColor={body} />
        <stop offset="1" stopColor="#44403C" />
      </linearGradient>
      <linearGradient id={`scr-${id}`} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stopColor={screen} />
        <stop offset="1" stopColor="#042F2E" />
      </linearGradient>
      <radialGradient id={`glow-${id}`} cx="0.5" cy="0.1" r="0.8">
        <stop offset="0" stopColor={accent} stopOpacity="0.55" />
        <stop offset="1" stopColor={accent} stopOpacity="0" />
      </radialGradient>
    </defs>
    {/* soft shadow */}
    <ellipse cx="80" cy="212" rx="48" ry="5" fill="#1C1917" opacity="0.15" />
    <rect x="30" y="8" width="100" height="200" rx="20" fill={`url(#body-${id})`} />
    <rect x="35" y="13" width="90" height="190" rx="15" fill={`url(#scr-${id})`} />
    <rect x="35" y="13" width="90" height="190" rx="15" fill={`url(#glow-${id})`} />
    {/* side buttons */}
    <rect x="27" y="60" width="3" height="14" rx="1" fill="#57534E" />
    <rect x="27" y="80" width="3" height="22" rx="1" fill="#57534E" />
    <rect x="130" y="70" width="3" height="28" rx="1" fill="#57534E" />
    {children}
  </svg>
)

const Clock = ({ text = '9:41', color = '#FAFAF9' }) => (
  <text x="80" y="118" textAnchor="middle" fontSize="18" fontWeight="700" fill={color} fontFamily="Space Grotesk, sans-serif">
    {text}
  </text>
)
const Label = ({ text, color = '#FAFAF9' }) => (
  <text x="80" y="133" textAnchor="middle" fontSize="6.5" fill={color} opacity="0.85" fontFamily="Inter, sans-serif">
    {text}
  </text>
)
const Dock = () => (
  <g opacity="0.9">
    <rect x="44" y="178" width="72" height="18" rx="6" fill="#FAFAF9" opacity="0.14" />
    {[52, 66, 80, 94, 108].map((x) => (
      <rect key={x} x={x - 4} y="182" width="10" height="10" rx="3" fill="#FAFAF9" opacity="0.75" />
    ))}
  </g>
)

export const ApplePro = () => (
  <Frame id="ap" body="#3F3F46" screen="#0F766E">
    <rect x="63" y="20" width="34" height="9" rx="4.5" fill="#000" />
    <Clock />
    <Label text="iPhone 16 Pro" />
    <Dock />
    <rect x="38" y="20" width="24" height="24" rx="7" fill="#27272A" />
    <circle cx="44.5" cy="26.5" r="3" fill="#F59E0B" />
    <circle cx="44.5" cy="26.5" r="1.4" fill="#1C1917" />
    <circle cx="55.5" cy="26.5" r="3" fill="#F59E0B" />
    <circle cx="55.5" cy="26.5" r="1.4" fill="#1C1917" />
    <circle cx="50" cy="37.5" r="3" fill="#F59E0B" />
    <circle cx="50" cy="37.5" r="1.4" fill="#1C1917" />
  </Frame>
)

export const Apple15 = () => (
  <Frame id="a15" body="#9D174D" screen="#0F766E">
    <rect x="63" y="20" width="34" height="9" rx="4.5" fill="#000" />
    <Clock />
    <Label text="iPhone 15" />
    <Dock />
    <rect x="38" y="20" width="22" height="22" rx="7" fill="#831843" />
    <circle cx="44" cy="26" r="3" fill="#F59E0B" />
    <circle cx="44" cy="26" r="1.3" fill="#1C1917" />
    <circle cx="54" cy="36" r="3" fill="#F59E0B" />
    <circle cx="54" cy="36" r="1.3" fill="#1C1917" />
  </Frame>
)

export const SamsungUltra = () => (
  <Frame id="su" body="#1E293B" screen="#0F766E">
    <circle cx="80" cy="24" r="2.6" fill="#000" />
    <Clock text="S25" />
    <Label text="Galaxy S25 Ultra · S Pen" />
    <Dock />
    {[26, 40, 54].map((y) => (
      <g key={y}>
        <circle cx="48" cy={y} r="5" fill="#0F172A" stroke="#F59E0B" strokeWidth="0.6" />
        <circle cx="48" cy={y} r="2.4" fill="#1C1917" />
      </g>
    ))}
    <circle cx="60" cy="40" r="3" fill="#0F172A" />
    <rect x="118" y="186" width="5" height="16" rx="1.5" fill="#F59E0B" />
  </Frame>
)

export const SamsungA = () => (
  <Frame id="sa" body="#4C1D95" screen="#0F766E">
    <circle cx="80" cy="24" r="2.6" fill="#000" />
    <Clock text="A55" />
    <Label text="Galaxy A55 5G" />
    <Dock />
    {[26, 38, 50].map((y) => (
      <g key={y}>
        <circle cx="46" cy={y} r="4.5" fill="#3B0764" stroke="#F59E0B" strokeWidth="0.6" />
        <circle cx="46" cy={y} r="2" fill="#1C1917" />
      </g>
    ))}
  </Frame>
)

export const OnePlus13 = () => (
  <Frame id="op" body="#064E3B" screen="#0F766E">
    <circle cx="80" cy="24" r="2.6" fill="#000" />
    <Clock text="1+" />
    <Label text="OnePlus 13 · Hasselblad" />
    <Dock />
    <circle cx="52" cy="38" r="16" fill="#022C22" stroke="#F59E0B" strokeWidth="0.8" />
    <circle cx="46" cy="32" r="4.5" fill="#1C1917" />
    <circle cx="58" cy="32" r="4.5" fill="#1C1917" />
    <circle cx="52" cy="45" r="4.5" fill="#1C1917" />
  </Frame>
)

export const Nord = () => (
  <Frame id="nd" body="#065F46" screen="#0F766E">
    <circle cx="80" cy="24" r="2.6" fill="#000" />
    <Clock text="Nord" />
    <Label text="OnePlus Nord 4" />
    <Dock />
    <rect x="38" y="20" width="18" height="38" rx="9" fill="#022C22" stroke="#F59E0B" strokeWidth="0.6" />
    <circle cx="47" cy="30" r="4.5" fill="#1C1917" />
    <circle cx="47" cy="47" r="4.5" fill="#1C1917" />
  </Frame>
)

export const XiaomiPro = () => (
  <Frame id="xm" body="#1F2937" screen="#0F766E">
    <circle cx="80" cy="24" r="2.6" fill="#000" />
    <Clock text="15" />
    <Label text="Xiaomi 15 Pro · Leica" />
    <Dock />
    <rect x="38" y="20" width="30" height="30" rx="9" fill="#111827" stroke="#F59E0B" strokeWidth="0.7" />
    <circle cx="47" cy="29" r="4.2" fill="#1C1917" />
    <circle cx="59" cy="29" r="4.2" fill="#1C1917" />
    <circle cx="53" cy="41" r="4.2" fill="#1C1917" />
    <circle cx="62" cy="44" r="1.6" fill="#EF4444" />
  </Frame>
)

export const Redmi = () => (
  <Frame id="rd" body="#0369A1" screen="#0F766E">
    <circle cx="80" cy="24" r="2.6" fill="#000" />
    <Clock text="200MP" />
    <Label text="Redmi Note 14 Pro" />
    <Dock />
    <rect x="38" y="20" width="26" height="30" rx="7" fill="#075985" stroke="#F59E0B" strokeWidth="0.6" />
    <circle cx="51" cy="30" r="5.5" fill="#1C1917" />
    <circle cx="45" cy="43" r="2.4" fill="#1C1917" />
    <circle cx="57" cy="43" r="2.4" fill="#1C1917" />
  </Frame>
)

export const RealmeGT = () => (
  <Frame id="rm" body="#B45309" screen="#0F766E">
    <circle cx="80" cy="24" r="2.6" fill="#000" />
    <Clock text="GT" />
    <Label text="Realme GT 7 Pro · 120W" />
    <Dock />
    <rect x="38" y="20" width="30" height="24" rx="8" fill="#78350F" stroke="#F59E0B" strokeWidth="0.6" />
    <circle cx="47" cy="32" r="4.5" fill="#1C1917" />
    <circle cx="59" cy="32" r="4.5" fill="#1C1917" />
    <path d="M100 30 l-6 10 h5 l-3 9 l8 -12 h-5 l3 -7z" fill="#F59E0B" />
  </Frame>
)

export const VivoX = () => (
  <Frame id="vv" body="#1E3A8A" screen="#0F766E">
    <circle cx="80" cy="24" r="2.6" fill="#000" />
    <Clock text="X200" />
    <Label text="Vivo X200 Pro · Zeiss" />
    <Dock />
    <circle cx="54" cy="38" r="17" fill="#172554" stroke="#F59E0B" strokeWidth="0.8" />
    <circle cx="47" cy="32" r="4.5" fill="#1C1917" />
    <circle cx="61" cy="32" r="4.5" fill="#1C1917" />
    <circle cx="54" cy="46" r="4.5" fill="#1C1917" />
    <circle cx="54" cy="38" r="1.5" fill="#60A5FA" />
  </Frame>
)

export const Pixel = () => (
  <Frame id="px" body="#374151" screen="#0F766E">
    <circle cx="80" cy="24" r="2.6" fill="#000" />
    <Clock text="Pixel" />
    <Label text="Pixel 9 Pro · Gemini" />
    <Dock />
    <rect x="38" y="26" width="84" height="20" rx="10" fill="#111827" />
    <circle cx="52" cy="36" r="5" fill="#1C1917" stroke="#F59E0B" strokeWidth="0.6" />
    <circle cx="66" cy="36" r="5" fill="#1C1917" stroke="#F59E0B" strokeWidth="0.6" />
    <circle cx="80" cy="36" r="5" fill="#1C1917" stroke="#F59E0B" strokeWidth="0.6" />
    <circle cx="106" cy="36" r="2.2" fill="#F59E0B" />
  </Frame>
)

export const NothingPhone = () => (
  <Frame id="nt" body="#0F172A" screen="#0F766E">
    <circle cx="80" cy="24" r="2.6" fill="#000" />
    <Clock text="(3)" />
    <Label text="Nothing Phone (3)" />
    <Dock />
    <circle cx="80" cy="42" r="26" fill="none" stroke="#FAFAF9" strokeWidth="1.2" strokeDasharray="3 2" opacity="0.7" />
    <circle cx="80" cy="42" r="18" fill="none" stroke="#F59E0B" strokeWidth="1.2" strokeDasharray="2 1.5" />
    <circle cx="72" cy="42" r="4.5" fill="#1C1917" stroke="#FAFAF9" strokeWidth="0.5" />
    <circle cx="88" cy="42" r="4.5" fill="#1C1917" stroke="#FAFAF9" strokeWidth="0.5" />
  </Frame>
)

export const phoneArtMap = {
  'apple-pro': ApplePro,
  'apple-15': Apple15,
  'samsung-ultra': SamsungUltra,
  'samsung-a': SamsungA,
  oneplus: OnePlus13,
  nord: Nord,
  xiaomi: XiaomiPro,
  redmi: Redmi,
  realme: RealmeGT,
  vivo: VivoX,
  google: Pixel,
  nothing: NothingPhone,
}

// Hero phone — larger, richer, with on-screen UI
export const HeroPhone = () => (
  <svg viewBox="0 0 260 520" xmlns="http://www.w3.org/2000/svg" className="h-full w-full drop-shadow-2xl" aria-hidden="true">
    <defs>
      <linearGradient id="hero-body" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stopColor="#292524" />
        <stop offset="1" stopColor="#57534E" />
      </linearGradient>
      <linearGradient id="hero-screen" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#115E59" />
        <stop offset="1" stopColor="#042F2E" />
      </linearGradient>
      <linearGradient id="hero-card" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stopColor="#F59E0B" />
        <stop offset="1" stopColor="#D97706" />
      </linearGradient>
    </defs>
    <rect x="20" y="10" width="220" height="500" rx="40" fill="url(#hero-body)" />
    <rect x="23" y="13" width="214" height="494" rx="38" fill="none" stroke="#A8A29E" strokeOpacity="0.4" strokeWidth="1" />
    <rect x="30" y="20" width="200" height="480" rx="32" fill="url(#hero-screen)" />
    {/* side buttons */}
    <rect x="16" y="120" width="4" height="26" rx="2" fill="#78716C" />
    <rect x="16" y="160" width="4" height="46" rx="2" fill="#78716C" />
    <rect x="240" y="150" width="4" height="60" rx="2" fill="#78716C" />
    {/* dynamic island */}
    <rect x="95" y="34" width="70" height="20" rx="10" fill="#0C0A09" />
    <circle cx="150" cy="44" r="4" fill="#1C1917" />
    <circle cx="150" cy="44" r="1.6" fill="#0F766E" />
    {/* status bar */}
    <text x="52" y="48" fontSize="12" fontWeight="700" fill="#FAFAF9" fontFamily="Space Grotesk, sans-serif">9:41</text>
    <rect x="190" y="38" width="22" height="11" rx="3" fill="none" stroke="#FAFAF9" strokeWidth="1.2" />
    <rect x="192" y="40" width="15" height="7" rx="1.5" fill="#F59E0B" />
    {/* greeting */}
    <text x="50" y="100" fontSize="11" fill="#99F6E4" fontFamily="Inter, sans-serif">Good morning</text>
    <text x="50" y="124" fontSize="20" fontWeight="700" fill="#FAFAF9" fontFamily="Space Grotesk, sans-serif">MobiVerse</text>
    {/* amber card */}
    <rect x="48" y="144" width="164" height="86" rx="18" fill="url(#hero-card)" />
    <text x="62" y="170" fontSize="10" fill="#1C1917" opacity="0.8" fontFamily="Inter, sans-serif">Flash Sale ends in</text>
    <text x="62" y="196" fontSize="20" fontWeight="700" fill="#1C1917" fontFamily="Space Grotesk, sans-serif">04:59:59</text>
    <rect x="62" y="206" width="110" height="6" rx="3" fill="#1C1917" opacity="0.2" />
    <rect x="62" y="206" width="78" height="6" rx="3" fill="#1C1917" />
    {/* app grid */}
    {[0, 1, 2, 3].map((r) =>
      [0, 1, 2, 3].map((c) => (
        <rect
          key={`${r}-${c}`}
          x={50 + c * 42}
          y={250 + r * 42}
          width="34"
          height="34"
          rx="10"
          fill="#FAFAF9"
          fillOpacity={(r + c) % 3 === 0 ? 0.9 : 0.18}
        />
      )),
    )}
    {/* dock */}
    <rect x="48" y="430" width="164" height="48" rx="18" fill="#FAFAF9" fillOpacity="0.14" />
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={64 + i * 38} y="438" width="32" height="32" rx="10" fill={i === 1 ? '#F59E0B' : '#FAFAF9'} fillOpacity={i === 1 ? 1 : 0.85} />
    ))}
    <rect x="100" y="490" width="60" height="4" rx="2" fill="#FAFAF9" opacity="0.7" />
  </svg>
)
