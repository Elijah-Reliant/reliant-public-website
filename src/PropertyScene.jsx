/*
 * Daytime commercial-property illustrations rendered as inline SVG.
 * Vector + license-free, natural-daylight palette (blue sky, sunlight, glass,
 * landscaping, parking lots). Used in the hero and the property showcase band.
 */

const LABELS = {
  office: 'Daytime view of a modern commercial office park',
  retail: 'Daytime view of a retail center with storefronts and parking',
  industrial: 'Daytime view of an industrial facility with loading docks',
}

function Windows({ x, y, w, h, cols, rows, fill = '#bfe0f2', lit = [] }) {
  const gx = 9
  const gy = 11
  const cw = (w - gx * (cols + 1)) / cols
  const ch = (h - gy * (rows + 1)) / rows
  const cells = []
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const isLit = lit.some(([lr, lc]) => lr === r && lc === c)
      cells.push(
        <rect
          key={`${r}-${c}`}
          x={x + gx + c * (cw + gx)}
          y={y + gy + r * (ch + gy)}
          width={cw}
          height={ch}
          rx="1.5"
          fill={isLit ? '#f3e2b0' : fill}
          opacity={isLit ? 0.95 : 0.82}
        />,
      )
    }
  }
  return <g>{cells}</g>
}

function Car({ x, y, color = '#e9edf2' }) {
  return (
    <g>
      <rect x={x} y={y} width="46" height="15" rx="5" fill={color} />
      <rect x={x + 9} y={y - 9} width="26" height="11" rx="4" fill={color} />
      <rect x={x + 12} y={y - 6} width="20" height="6" rx="2" fill="#aebfcf" />
      <circle cx={x + 12} cy={y + 15} r="4.5" fill="#2c333d" />
      <circle cx={x + 34} cy={y + 15} r="4.5" fill="#2c333d" />
    </g>
  )
}

function Tree({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-4" y="0" width="8" height="22" rx="2" fill="#7a5a3a" />
      <circle cx="0" cy="-10" r="19" fill="#5f8f46" />
      <circle cx="-13" cy="2" r="13" fill="#6f9e57" />
      <circle cx="13" cy="2" r="13" fill="#6f9e57" />
    </g>
  )
}

function Ground() {
  return (
    <g>
      {/* landscaping strip */}
      <rect x="0" y="372" width="800" height="16" fill="#6f9e57" />
      <rect x="0" y="372" width="800" height="4" fill="#7cab63" />
      {/* pavement */}
      <rect x="0" y="388" width="800" height="112" fill="#dde3ea" />
      <rect x="0" y="388" width="800" height="3" fill="#c8d0da" />
      {/* parking stripes */}
      {[40, 150, 260, 370, 480, 590, 700, 760].map((sx, i) => (
        <rect key={i} x={sx} y="432" width="4" height="44" fill="#f3f6fa" />
      ))}
    </g>
  )
}

function Sky({ id }) {
  return (
    <g>
      <rect width="800" height="500" fill={`url(#${id}-sky)`} />
      <circle cx="660" cy="80" r="190" fill={`url(#${id}-sun)`} />
      <ellipse cx="180" cy="90" rx="70" ry="22" fill="#ffffff" opacity="0.55" />
      <ellipse cx="250" cy="110" rx="55" ry="18" fill="#ffffff" opacity="0.45" />
      <ellipse cx="500" cy="60" rx="60" ry="18" fill="#ffffff" opacity="0.4" />
    </g>
  )
}

function Defs({ id }) {
  return (
    <defs>
      <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8fc0e8" />
        <stop offset="0.55" stopColor="#c4e0f4" />
        <stop offset="1" stopColor="#e9f4fb" />
      </linearGradient>
      <radialGradient id={`${id}-sun`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#fff7e0" stopOpacity="0.95" />
        <stop offset="1" stopColor="#fff7e0" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#9cc3e2" />
        <stop offset="1" stopColor="#6f9ec4" />
      </linearGradient>
    </defs>
  )
}

function Office({ id }) {
  return (
    <g>
      {/* hazy background buildings */}
      <rect x="60" y="290" width="120" height="98" fill="#b9cfe2" opacity="0.7" />
      <rect x="630" y="262" width="110" height="126" fill="#aec6dc" opacity="0.7" />
      {/* mid-left concrete building */}
      <rect x="110" y="236" width="220" height="152" fill="#d4dbe3" />
      <rect x="110" y="236" width="220" height="10" fill="#c2cbd6" />
      <Windows x={110} y={246} w={220} h={142} cols={5} rows={4} lit={[[1, 2], [3, 4]]} />
      {/* center low building */}
      <rect x="348" y="300" width="116" height="88" fill="#ddd0b6" />
      <Windows x={348} y={306} w={116} h={82} cols={3} rows={2} fill="#cbd9c6" />
      {/* glass tower */}
      <rect x="478" y="118" width="152" height="270" fill={`url(#${id}-glass)`} />
      <rect x="498" y="102" width="112" height="18" fill="#c2cbd6" />
      <rect x="552" y="80" width="5" height="24" fill="#9aa6b4" />
      <Windows
        x={478}
        y={118}
        w={152}
        h={270}
        cols={4}
        rows={9}
        fill="#bcd9ef"
        lit={[[1, 1], [2, 3], [4, 0], [6, 2]]}
      />
      <Tree x={70} y={356} s={1.05} />
      <Tree x={730} y={360} s={0.95} />
      <Car x={250} y={452} />
      <Car x={430} y={452} color="#cfd6df" />
      <Car x={600} y={452} color="#dde3ea" />
    </g>
  )
}

function Retail({ id }) {
  return (
    <g>
      {/* pylon sign */}
      <rect x="60" y="150" width="11" height="238" fill="#9aa6b4" />
      <rect x="34" y="150" width="64" height="50" rx="5" fill="#1b2330" />
      <rect x="34" y="184" width="64" height="9" fill="#c9a24d" />
      <rect x="42" y="160" width="48" height="6" rx="2" fill="#c9a24d" />
      {/* retail strip */}
      <rect x="120" y="248" width="600" height="140" fill="#e8dccc" />
      <rect x="120" y="248" width="600" height="16" fill="#d8c9b3" />
      {/* storefront bays with gold awnings */}
      {[0, 1, 2, 3, 4].map((i) => {
        const bx = 138 + i * 116
        return (
          <g key={i}>
            <rect x={bx} y={300} width="96" height="88" fill="#bcd9ef" opacity="0.9" />
            <rect x={bx} y={300} width="96" height="60" fill={`url(#${id}-glass)`} opacity="0.8" />
            <path
              d={`M ${bx - 4} 300 L ${bx + 100} 300 L ${bx + 90} 280 L ${bx + 6} 280 Z`}
              fill={i % 2 === 0 ? '#c9a24d' : '#1b2330'}
            />
          </g>
        )
      })}
      <Tree x={690} y={356} s={1} />
      <Tree x={150} y={360} s={0.85} />
      <Car x={230} y={452} color="#dde3ea" />
      <Car x={400} y={452} />
      <Car x={560} y={452} color="#cfd6df" />
    </g>
  )
}

function Industrial({ id }) {
  return (
    <g>
      {/* warehouse body */}
      <rect x="70" y="214" width="560" height="174" fill="#c8cfd8" />
      <rect x="70" y="200" width="560" height="16" fill="#aeb8c4" />
      {/* metal ribbing */}
      {[238, 262, 286, 310, 334].map((ly, i) => (
        <rect key={i} x="70" y={ly} width="560" height="2" fill="#b3bcc7" />
      ))}
      {/* loading docks */}
      {[0, 1, 2, 3].map((i) => {
        const dx = 110 + i * 120
        return (
          <g key={i}>
            <rect x={dx} y={300} width="86" height="88" fill="#9aa6b4" />
            <rect x={dx + 6} y={310} width="74" height="62" fill="#d7dde4" />
            {[316, 328, 340, 352].map((ry, j) => (
              <rect key={j} x={dx + 6} y={ry} width="74" height="2" fill="#bcc5d0" />
            ))}
          </g>
        )
      })}
      {/* attached glass office */}
      <rect x="636" y="286" width="104" height="102" fill={`url(#${id}-glass)`} />
      <Windows x={636} y={286} w={104} h={102} cols={3} rows={3} fill="#bcd9ef" lit={[[0, 2]]} />
      <Tree x={748} y={360} s={0.9} />
      {/* box truck */}
      <g>
        <rect x="250" y="438" width="70" height="30" rx="3" fill="#eef2f6" />
        <rect x="320" y="446" width="30" height="22" rx="3" fill="#cfd6df" />
        <rect x="326" y="450" width="18" height="10" rx="2" fill="#aebfcf" />
        <circle cx="272" cy="470" r="6" fill="#2c333d" />
        <circle cx="336" cy="470" r="6" fill="#2c333d" />
      </g>
      <Car x={450} y={452} color="#dde3ea" />
    </g>
  )
}

export default function PropertyScene({ variant = 'office', className = '' }) {
  const id = variant
  const Scene = variant === 'retail' ? Retail : variant === 'industrial' ? Industrial : Office
  return (
    <svg
      className={`scene ${className}`}
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={LABELS[variant] || LABELS.office}
      xmlns="http://www.w3.org/2000/svg"
    >
      <Defs id={id} />
      <Sky id={id} />
      <Scene id={id} />
      <Ground />
    </svg>
  )
}
