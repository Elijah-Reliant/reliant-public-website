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

/* Photo-style daytime glass office building for the hero (semi-realistic,
   shaded with reflections + depth). Reads as a treated commercial-property
   photo once the dark hero overlay sits on top. */
export function HeroBuilding({ className = '' }) {
  const cols = 7
  const floors = 13
  const bx = 196
  const by = 70
  const bw = 224
  const bh = 312
  const cw = bw / cols
  const fh = bh / floors
  const lit = new Set(['2-1', '4-3', '6-0', '8-5', '10-2', '3-6'])

  const panels = []
  for (let f = 0; f < floors; f++) {
    for (let c = 0; c < cols; c++) {
      const isLit = lit.has(`${f}-${c}`)
      panels.push(
        <rect
          key={`${f}-${c}`}
          x={bx + c * cw + 1.5}
          y={by + f * fh + 1.5}
          width={cw - 3}
          height={fh - 3}
          fill={isLit ? '#e8c878' : `url(#glass-${(c + f) % 3})`}
          opacity={isLit ? 0.82 : 1}
        />,
      )
    }
  }

  // warm bloom behind the lit windows (adds depth / realism)
  const glow = [...lit].map((key) => {
    const [f, c] = key.split('-').map(Number)
    return (
      <rect
        key={`g-${key}`}
        x={bx + c * cw - 3}
        y={by + f * fh - 3}
        width={cw + 6}
        height={fh + 6}
        fill="#f0d28a"
        opacity="0.5"
      />
    )
  })

  return (
    <svg
      className={`scene ${className}`}
      viewBox="0 0 560 430"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Daytime commercial office building with glass facade"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="hero-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5d7c9e" />
          <stop offset="0.55" stopColor="#8aa6c0" />
          <stop offset="1" stopColor="#c3cdd6" />
        </linearGradient>
        <radialGradient id="hero-sun" cx="0.78" cy="0.12" r="0.6">
          <stop offset="0" stopColor="#f4e6c4" stopOpacity="0.85" />
          <stop offset="1" stopColor="#f4e6c4" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="glass-0" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a9c4dc" />
          <stop offset="1" stopColor="#3f586f" />
        </linearGradient>
        <linearGradient id="glass-1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#93b0cb" />
          <stop offset="1" stopColor="#324a61" />
        </linearGradient>
        <linearGradient id="glass-2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b6cee0" />
          <stop offset="1" stopColor="#48627a" />
        </linearGradient>
        <linearGradient id="hero-side" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#28394b" />
          <stop offset="1" stopColor="#1a2735" />
        </linearGradient>
        <linearGradient id="hero-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#586574" />
          <stop offset="1" stopColor="#2c3744" />
        </linearGradient>
        <linearGradient id="hero-haze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9d6e2" stopOpacity="0" />
          <stop offset="1" stopColor="#c9d6e2" stopOpacity="0.32" />
        </linearGradient>
        <filter id="hero-bloom" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      {/* sky */}
      <rect width="560" height="430" fill="url(#hero-sky)" />
      <rect width="560" height="430" fill="url(#hero-sun)" />
      <ellipse cx="150" cy="78" rx="80" ry="20" fill="#ffffff" opacity="0.18" />
      <ellipse cx="250" cy="100" rx="60" ry="15" fill="#ffffff" opacity="0.14" />

      {/* neighbor building (depth, left) */}
      <rect x="74" y="168" width="116" height="214" fill="#36506a" />
      <rect x="74" y="168" width="116" height="214" fill="#000" opacity="0.18" />
      {Array.from({ length: 9 }).map((_, i) => (
        <line key={i} x1="74" y1={186 + i * 22} x2="190" y2={186 + i * 22} stroke="#22323f" strokeWidth="2" />
      ))}
      {[0, 1, 2].map((i) => (
        <line key={i} x1={104 + i * 30} y1="168" x2={104 + i * 30} y2="382" stroke="#22323f" strokeWidth="1.5" />
      ))}

      {/* main tower side face (depth) */}
      <polygon points={`${bx + bw},${by} ${bx + bw + 34},${by + 22} ${bx + bw + 34},382 ${bx + bw},382`} fill="url(#hero-side)" />
      {/* main tower front face */}
      <rect x={bx} y={by} width={bw} height={bh} fill="#3a536b" />
      {/* warm window bloom (blurred, behind the crisp panels) */}
      <g filter="url(#hero-bloom)">{glow}</g>
      {panels}
      {/* mullions */}
      {Array.from({ length: cols + 1 }).map((_, c) => (
        <line key={`v${c}`} x1={bx + c * cw} y1={by} x2={bx + c * cw} y2={by + bh} stroke="#1e2c39" strokeWidth="1.4" />
      ))}
      {Array.from({ length: floors + 1 }).map((_, f) => (
        <line key={`h${f}`} x1={bx} y1={by + f * fh} x2={bx + bw} y2={by + f * fh} stroke="#1e2c39" strokeWidth="1.4" />
      ))}
      {/* rooftop setback + mast */}
      <rect x={bx + 30} y={by - 22} width={bw - 60} height="22" fill="#2c4055" />
      <rect x={bx + bw / 2 - 2} y={by - 44} width="4" height="22" fill="#243646" />
      {/* specular reflection sweep */}
      <polygon points={`${bx + 30},${by} ${bx + 96},${by} ${bx + 54},${by + bh} ${bx},${by + bh} ${bx},${by + bh - 60}`} fill="#ffffff" opacity="0.08" />

      {/* atmospheric haze near the base for depth */}
      <rect x="0" y="300" width="560" height="100" fill="url(#hero-haze)" />

      {/* foreground plaza / parking */}
      <rect x="0" y="382" width="560" height="48" fill="url(#hero-ground)" />
      <rect x="0" y="382" width="560" height="3" fill="#1f2731" />
      {[60, 160, 260, 360, 460].map((sx, i) => (
        <rect key={i} x={sx} y="404" width="3" height="22" fill="#7d8a98" opacity="0.5" />
      ))}
      {/* landscaping accents */}
      <circle cx="44" cy="378" r="16" fill="#3f5d3a" />
      <circle cx="516" cy="380" r="14" fill="#3f5d3a" />
    </svg>
  )
}

export default function PropertyScene({ variant = 'office', className = '' }) {
  const id = variant
  const Scene = variant === 'retail' ? Retail : variant === 'industrial' ? Industrial : Office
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
