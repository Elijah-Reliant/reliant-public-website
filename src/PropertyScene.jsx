/*
 * Premium dark line-art commercial-property scenes (inline SVG).
 * Steel-blue architectural outlines on a dark navy gradient with matte-gold
 * accents and a few "lit" gold windows — operational and high-end, not clipart.
 * Vector + license-free, no external assets.
 */

const LABELS = {
  office: 'Line illustration of a commercial office park',
  retail: 'Line illustration of a retail center',
  industrial: 'Line illustration of an industrial facility',
  mixed: 'Line illustration of apartment and institutional properties',
}

const STEEL = '#5a6d86'
const STEEL_DIM = '#3a485c'
const GOLD = '#c9a24d'

function floors(x, y, w, ys) {
  return ys.map((fy, i) => (
    <line key={i} x1={x} y1={y + fy} x2={x + w} y2={y + fy} stroke={STEEL_DIM} strokeWidth="1" />
  ))
}

function Office({ id }) {
  return (
    <g fill="none" strokeLinecap="round">
      {/* back building */}
      <rect x="44" y="118" width="78" height="124" stroke={STEEL_DIM} strokeWidth="1.4" />
      {floors(44, 118, 78, [24, 48, 72, 96])}
      <line x1="83" y1="118" x2="83" y2="242" stroke={STEEL_DIM} strokeWidth="1" />
      {/* main glass tower */}
      <rect x="150" y="54" width="104" height="188" stroke={STEEL} strokeWidth="1.8" />
      {floors(150, 54, 104, [26, 52, 78, 104, 130, 156])}
      <line x1="184" y1="54" x2="184" y2="242" stroke={STEEL_DIM} strokeWidth="1" />
      <line x1="220" y1="54" x2="220" y2="242" stroke={STEEL_DIM} strokeWidth="1" />
      <line x1="178" y1="44" x2="226" y2="44" stroke={STEEL} strokeWidth="1.6" />
      <line x1="202" y1="30" x2="202" y2="44" stroke={GOLD} strokeWidth="1.4" />
      {/* lit windows */}
      <rect x="153" y="84" width="28" height="22" fill={GOLD} opacity="0.85" stroke="none" />
      <rect x="223" y="136" width="28" height="22" fill={GOLD} opacity="0.6" stroke="none" />
      <rect x="187" y="188" width="30" height="22" fill={GOLD} opacity="0.4" stroke="none" />
      {/* low front building */}
      <rect x="278" y="160" width="80" height="82" stroke={STEEL} strokeWidth="1.6" />
      {floors(278, 160, 80, [27, 54])}
      <line x1="318" y1="160" x2="318" y2="242" stroke={STEEL_DIM} strokeWidth="1" />
      <rect x="281" y="190" width="22" height="20" fill={GOLD} opacity="0.55" stroke="none" />
      {/* ground */}
      <line x1="24" y1="242" x2="396" y2="242" stroke={GOLD} strokeWidth="1.4" opacity="0.8" />
    </g>
  )
}

function Retail({ id }) {
  return (
    <g fill="none" strokeLinecap="round">
      {/* pylon sign */}
      <line x1="58" y1="92" x2="58" y2="242" stroke={STEEL_DIM} strokeWidth="2" />
      <rect x="40" y="92" width="36" height="30" stroke={GOLD} strokeWidth="1.6" />
      <line x1="46" y1="107" x2="70" y2="107" stroke={GOLD} strokeWidth="1.4" />
      {/* main strip */}
      <rect x="104" y="120" width="268" height="122" stroke={STEEL} strokeWidth="1.8" />
      <line x1="104" y1="150" x2="372" y2="150" stroke={STEEL} strokeWidth="1.4" />
      {/* storefront bays */}
      {[0, 1, 2, 3].map((i) => {
        const bx = 122 + i * 64
        return (
          <g key={i}>
            <rect x={bx} y="168" width="48" height="74" stroke={STEEL_DIM} strokeWidth="1.2" />
            <path d={`M${bx - 3} 168 L${bx + 51} 168 L${bx + 45} 154 L${bx + 3} 154 Z`} stroke={i % 2 ? STEEL : GOLD} strokeWidth="1.4" />
            {i === 1 && <rect x={bx + 6} y="178" width="36" height="26" fill={GOLD} opacity="0.6" stroke="none" />}
          </g>
        )
      })}
      <line x1="24" y1="242" x2="396" y2="242" stroke={GOLD} strokeWidth="1.4" opacity="0.8" />
    </g>
  )
}

function Industrial({ id }) {
  return (
    <g fill="none" strokeLinecap="round">
      {/* warehouse body */}
      <path d="M44 134 L300 134 L300 242 L44 242 Z" stroke={STEEL} strokeWidth="1.8" />
      <path d="M44 134 L70 112 L326 112 L300 134" stroke={STEEL} strokeWidth="1.6" />
      {/* ribs */}
      {[158, 182, 206].map((ly, i) => (
        <line key={i} x1="44" y1={ly} x2="300" y2={ly} stroke={STEEL_DIM} strokeWidth="1" />
      ))}
      {/* loading docks */}
      {[0, 1, 2].map((i) => {
        const dx = 64 + i * 78
        return (
          <g key={i}>
            <rect x={dx} y="176" width="56" height="66" stroke={STEEL_DIM} strokeWidth="1.3" />
            <line x1={dx} y1="200" x2={dx + 56} y2="200" stroke={STEEL_DIM} strokeWidth="1" />
            <line x1={dx} y1="222" x2={dx + 56} y2="222" stroke={STEEL_DIM} strokeWidth="1" />
          </g>
        )
      })}
      {/* attached glass office */}
      <rect x="316" y="170" width="62" height="72" stroke={STEEL} strokeWidth="1.6" />
      <line x1="316" y1="194" x2="378" y2="194" stroke={STEEL_DIM} strokeWidth="1" />
      <line x1="347" y1="170" x2="347" y2="242" stroke={STEEL_DIM} strokeWidth="1" />
      <rect x="319" y="173" width="25" height="18" fill={GOLD} opacity="0.65" stroke="none" />
      <line x1="24" y1="242" x2="396" y2="242" stroke={GOLD} strokeWidth="1.4" opacity="0.8" />
    </g>
  )
}

function Mixed({ id }) {
  return (
    <g fill="none" strokeLinecap="round">
      {/* apartment / community block (left) */}
      <rect x="40" y="104" width="158" height="138" stroke={STEEL} strokeWidth="1.8" />
      {floors(40, 104, 158, [34, 68, 102])}
      <line x1="93" y1="104" x2="93" y2="242" stroke={STEEL_DIM} strokeWidth="1" />
      <line x1="145" y1="104" x2="145" y2="242" stroke={STEEL_DIM} strokeWidth="1" />
      <rect x="50" y="114" width="30" height="22" fill={GOLD} opacity="0.55" stroke="none" />
      <rect x="155" y="148" width="30" height="22" fill={GOLD} opacity="0.4" stroke="none" />
      <rect x="102" y="182" width="30" height="22" fill={GOLD} opacity="0.5" stroke="none" />
      {/* institutional building (right) — pediment, columns, flag */}
      <line x1="312" y1="56" x2="312" y2="78" stroke={GOLD} strokeWidth="1.4" />
      <rect x="312" y="56" width="16" height="10" stroke={GOLD} strokeWidth="1.2" />
      <path d="M244 120 L312 90 L380 120 Z" stroke={STEEL} strokeWidth="1.6" />
      <rect x="248" y="120" width="128" height="122" stroke={STEEL} strokeWidth="1.6" />
      <line x1="248" y1="150" x2="376" y2="150" stroke={STEEL} strokeWidth="1.4" />
      {[266, 290, 314, 338, 358].map((cx, i) => (
        <line key={i} x1={cx} y1="150" x2={cx} y2="242" stroke={STEEL_DIM} strokeWidth="1.3" />
      ))}
      <rect x="300" y="188" width="24" height="54" stroke={STEEL_DIM} strokeWidth="1.2" />
      <line x1="24" y1="242" x2="396" y2="242" stroke={GOLD} strokeWidth="1.4" opacity="0.8" />
    </g>
  )
}

/* Premium dusk/night commercial skyline for the hero — a modern glass office
   tower with warm lit windows, atmospheric glow and ground reflection. Dark
   navy + matte-gold palette so it sits naturally in the dark hero. */
export function HeroBuilding({ className = '' }) {
  // deterministic pseudo-random so the lit-window pattern is stable
  const rand = (a, b) => {
    const v = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453
    return v - Math.floor(v)
  }

  const GROUND = 392

  // window grid for a tower face
  const windows = (x, y, w, h, cols, rows, seed, litChance = 0.42) => {
    const cw = w / cols
    const ch = h / rows
    const cells = []
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const v = rand(c + seed, r + seed * 1.7)
        const lit = v < litChance
        const warm = rand(c + seed + 3, r) > 0.35
        cells.push(
          <rect
            key={`${seed}-${r}-${c}`}
            x={x + c * cw + cw * 0.16}
            y={y + r * ch + ch * 0.18}
            width={cw * 0.68}
            height={ch * 0.64}
            rx="0.6"
            fill={lit ? (warm ? '#e8c47e' : '#cdd9e6') : '#1b2738'}
            opacity={lit ? 0.45 + v * 1.1 : 0.5}
          />,
        )
      }
    }
    return cells
  }

  // collect lit warm windows of the main tower for a soft bloom pass
  const bloom = []
  {
    const x = 296, y = 96, w = 150, h = GROUND - 96, cols = 6, rows = 16
    const cw = w / cols, ch = h / rows
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++)
        if (rand(c + 5, r + 5 * 1.7) < 0.42 && rand(c + 8, r) > 0.35)
          bloom.push(
            <rect key={`b-${r}-${c}`} x={x + c * cw} y={y + r * ch} width={cw} height={ch} fill="#f0cd82" opacity="0.35" />,
          )
  }

  return (
    <svg
      className={`scene ${className}`}
      viewBox="0 0 560 460"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Modern commercial office tower at dusk"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="hb-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#070b12" />
          <stop offset="0.55" stopColor="#0c1320" />
          <stop offset="1" stopColor="#141d2c" />
        </linearGradient>
        <radialGradient id="hb-glow" cx="0.72" cy="0.92" r="0.7">
          <stop offset="0" stopColor="#c9a24d" stopOpacity="0.28" />
          <stop offset="1" stopColor="#c9a24d" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hb-tower" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1a2536" />
          <stop offset="1" stopColor="#0a121d" />
        </linearGradient>
        <linearGradient id="hb-tower-side" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0e1622" />
          <stop offset="1" stopColor="#070c14" />
        </linearGradient>
        <linearGradient id="hb-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b1119" />
          <stop offset="1" stopColor="#05080d" />
        </linearGradient>
        {/* diagonal glass reflection band */}
        <linearGradient id="hb-reflect" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0.32" stopColor="#acc2da" stopOpacity="0" />
          <stop offset="0.46" stopColor="#acc2da" stopOpacity="0.1" />
          <stop offset="0.5" stopColor="#d7e6f3" stopOpacity="0.16" />
          <stop offset="0.54" stopColor="#acc2da" stopOpacity="0.1" />
          <stop offset="0.68" stopColor="#acc2da" stopOpacity="0" />
        </linearGradient>
        {/* face shading: lit upper-left, shadowed lower-right (gives form) */}
        <radialGradient id="hb-faceshade" cx="0.34" cy="0.22" r="0.95">
          <stop offset="0" stopColor="#04070c" stopOpacity="0" />
          <stop offset="1" stopColor="#04070c" stopOpacity="0.6" />
        </radialGradient>
        {/* atmospheric haze pushing the distant skyline back */}
        <linearGradient id="hb-haze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#141d2c" stopOpacity="0" />
          <stop offset="1" stopColor="#141d2c" stopOpacity="0.7" />
        </linearGradient>
        {/* soft dusk light high in the sky */}
        <radialGradient id="hb-moon" cx="0.32" cy="0.16" r="0.55">
          <stop offset="0" stopColor="#c4d3e4" stopOpacity="0.12" />
          <stop offset="1" stopColor="#c4d3e4" stopOpacity="0" />
        </radialGradient>
        {/* edge vignette for a photographic frame */}
        <radialGradient id="hb-vignette" cx="0.52" cy="0.44" r="0.8">
          <stop offset="0" stopColor="#03060b" stopOpacity="0" />
          <stop offset="0.68" stopColor="#03060b" stopOpacity="0" />
          <stop offset="1" stopColor="#03060b" stopOpacity="0.6" />
        </radialGradient>
        <filter id="hb-bloom" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      {/* dusk sky + warm horizon glow + soft high light */}
      <rect width="560" height="460" fill="url(#hb-sky)" />
      <rect width="560" height="460" fill="url(#hb-moon)" />
      <rect width="560" height="460" fill="url(#hb-glow)" />

      {/* distant skyline silhouettes */}
      {[
        [20, 250, 46, 4],
        [70, 290, 34, 5],
        [108, 235, 40, 4],
        [150, 300, 30, 6],
        [480, 270, 44, 4],
        [528, 300, 30, 5],
      ].map(([x, y, w, seed], i) => (
        <g key={`far-${i}`}>
          <rect x={x} y={y} width={w} height={GROUND - y} fill="#0a111c" />
          {windows(x, y, w, GROUND - y, 3, Math.round((GROUND - y) / 16), seed, 0.3)}
        </g>
      ))}

      {/* atmospheric haze to push the distant skyline back */}
      <rect x="0" y="232" width="560" height={GROUND - 232} fill="url(#hb-haze)" />

      {/* mid tower (left of the main one) */}
      <rect x="196" y="168" width="92" height={GROUND - 168} fill="#0c1521" />
      {windows(196, 168, 92, GROUND - 168, 4, 11, 9, 0.36)}
      <rect x="196" y="168" width="92" height={GROUND - 168} fill="url(#hb-faceshade)" opacity="0.7" />

      {/* main glass tower */}
      <polygon points={`446,96 478,116 478,${GROUND} 446,${GROUND}`} fill="url(#hb-tower-side)" />
      <rect x="296" y="96" width="150" height={GROUND - 96} fill="url(#hb-tower)" />
      {/* soft warm bloom behind the lit windows */}
      <g filter="url(#hb-bloom)">{bloom}</g>
      {windows(296, 96, 150, GROUND - 96, 6, 16, 5, 0.42)}
      {/* fine vertical mullions (low contrast, real-facade feel) */}
      {Array.from({ length: 7 }).map((_, c) => (
        <line key={`mv-${c}`} x1={296 + c * 25} y1="96" x2={296 + c * 25} y2={GROUND} stroke="#0a121d" strokeWidth="0.8" />
      ))}
      {/* curved glass reflection sweeping across the facade */}
      <polygon points={`296,150 446,96 446,150 296,224`} fill="url(#hb-reflect)" />
      <polygon points={`296,300 446,250 446,300 296,360`} fill="url(#hb-reflect)" opacity="0.6" />
      {/* face shading over the tower for dimensional form */}
      <rect x="296" y="96" width="150" height={GROUND - 96} fill="url(#hb-faceshade)" />
      {/* rooftop crown + mast with a small gold beacon */}
      <rect x="316" y="84" width="110" height="12" fill="#0e1825" />
      <rect x="369" y="64" width="4" height="20" fill="#0e1825" />
      <circle cx="371" cy="62" r="2.4" fill="#e8c47e" opacity="0.9" />
      {/* lit edge catching the dusk glow */}
      <rect x="296" y="96" width="2.5" height={GROUND - 96} fill="#3a4f68" opacity="0.7" />

      {/* ground + reflected glow */}
      <rect x="0" y={GROUND} width="560" height={460 - GROUND} fill="url(#hb-ground)" />
      <rect x="0" y={GROUND} width="560" height="2" fill="#1b2536" />
      <g opacity="0.16" filter="url(#hb-bloom)">
        <rect x="320" y={GROUND} width="110" height="48" fill="#e8c47e" />
      </g>

      {/* photographic edge vignette */}
      <rect width="560" height="460" fill="url(#hb-vignette)" />
    </svg>
  )
}

export default function PropertyScene({ variant = 'office', className = '' }) {
  const id = variant
  const Scene =
    variant === 'retail'
      ? Retail
      : variant === 'industrial'
        ? Industrial
        : variant === 'mixed'
          ? Mixed
          : Office
  return (
    <svg
      className={`scene ${className}`}
      viewBox="0 0 420 280"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={LABELS[variant] || LABELS.office}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0f1724" />
          <stop offset="1" stopColor="#080b12" />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="0.7" cy="0.1" r="0.8">
          <stop offset="0" stopColor="#c9a24d" stopOpacity="0.22" />
          <stop offset="1" stopColor="#c9a24d" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="420" height="280" fill={`url(#${id}-bg)`} />
      <rect width="420" height="280" fill={`url(#${id}-glow)`} />
      <Scene id={id} />
    </svg>
  )
}
