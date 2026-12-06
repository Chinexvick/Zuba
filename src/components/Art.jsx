import React from 'react'

/* ---------- Brand monogram ---------- */
export function Logo({ size = 44 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="gg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff1b8" /><stop offset=".5" stopColor="#ffc94a" /><stop offset="1" stopColor="#c27a08" />
        </linearGradient>
      </defs>
      <ellipse cx="32" cy="38" rx="29" ry="9" fill="none" stroke="url(#gg)" strokeWidth="1.4" transform="rotate(-14 32 38)" />
      <path d="M34 4c5 6 7 10 3 15-1-3-3-4-3-4s-4 5-1 8c-5-2-6-8 1-19z" fill="url(#gg)" />
      <text x="32" y="46" fontFamily="Cormorant Garamond, Georgia, serif" fontSize="38" fontWeight="700" textAnchor="middle" fill="url(#gg)">GT</text>
    </svg>
  )
}

const Flame = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g className="flame">
      <ellipse cx="0" cy="-8" rx="16" ry="22" fill="#ffc94a" opacity=".22" />
      <path d="M0-26C9-14 9-4 0 2-9-4-9-14 0-26z" fill="url(#flameG)" />
      <path d="M0-12C4-6 4-2 0 1-4-2-4-6 0-12z" fill="#fff8d6" />
    </g>
  </g>
)

const Defs = () => (
  <defs>
    <radialGradient id="flameG" cx=".5" cy=".8" r=".8">
      <stop offset="0" stopColor="#ffe9a0" /><stop offset=".6" stopColor="#ffb52e" /><stop offset="1" stopColor="#ff7a18" />
    </radialGradient>
    <linearGradient id="goldB" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#b9740a" /><stop offset=".45" stopColor="#ffe08a" /><stop offset="1" stopColor="#c98a12" />
    </linearGradient>
    <linearGradient id="shine" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".25" stopColor="#fff" stopOpacity=".55" /><stop offset=".45" stopColor="#fff" stopOpacity="0" />
    </linearGradient>
  </defs>
)

/* ---------- Candles: 6 sculpted shapes ---------- */
export function Candle({ shape = 'pillar', c1 = '#a86bff', c2 = '#5828b0' }) {
  const g = `cg-${shape}-${c1.slice(1)}`
  return (
    <svg viewBox="0 0 200 260" className="art candle-art" role="img" aria-label={`${shape} candle`}>
      <Defs />
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={c2} /><stop offset=".4" stopColor={c1} /><stop offset="1" stopColor={c2} />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="246" rx="62" ry="8" fill="#000" opacity=".35" />
      {shape === 'pillar' && (<>
        <rect x="58" y="70" width="84" height="170" rx="14" fill={`url(#${g})`} />
        <path d="M58 84c14 10 22 0 36 6s24-4 48 2v-8H58z" fill="#fff" opacity=".16" />
        <rect x="68" y="70" width="10" height="170" rx="5" fill="url(#shine)" />
        <rect x="52" y="226" width="96" height="14" rx="7" fill="url(#goldB)" />
        <path d="M98 70v-14" stroke="#2a1b10" strokeWidth="3" /><Flame x={98} y={54} />
      </>)}
      {shape === 'sphere' && (<>
        <circle cx="100" cy="160" r="72" fill={`url(#${g})`} />
        <ellipse cx="78" cy="128" rx="18" ry="30" fill="#fff" opacity=".22" transform="rotate(25 78 128)" />
        <path d="M70 232h60l-8-14H78z" fill="url(#goldB)" />
        <path d="M100 90v-14" stroke="#2a1b10" strokeWidth="3" /><Flame x={100} y={74} />
      </>)}
      {shape === 'jar' && (<>
        <rect x="46" y="96" width="108" height="144" rx="20" fill="#fff" opacity=".12" stroke="#fff" strokeOpacity=".45" strokeWidth="2" />
        <rect x="52" y="124" width="96" height="110" rx="16" fill={`url(#${g})`} />
        <rect x="42" y="82" width="116" height="20" rx="8" fill="url(#goldB)" />
        <rect x="76" y="156" width="48" height="48" rx="6" fill="#07050c" opacity=".55" />
        <text x="100" y="188" textAnchor="middle" fontFamily="Cormorant Garamond,serif" fontSize="26" fontWeight="700" fill="#ffc94a">GT</text>
        <rect x="58" y="104" width="8" height="126" rx="4" fill="url(#shine)" />
      </>)}
      {shape === 'tiered' && (<>
        <rect x="40" y="170" width="120" height="68" rx="12" fill={`url(#${g})`} />
        <rect x="58" y="120" width="84" height="56" rx="11" fill={`url(#${g})`} />
        <rect x="76" y="78" width="48" height="48" rx="9" fill={`url(#${g})`} />
        <rect x="40" y="170" width="120" height="8" rx="4" fill="url(#goldB)" />
        <rect x="58" y="120" width="84" height="7" rx="3" fill="url(#goldB)" />
        <rect x="76" y="78" width="48" height="6" rx="3" fill="url(#goldB)" />
        <path d="M100 78v-12" stroke="#2a1b10" strokeWidth="3" /><Flame x={100} y={64} s=".9" />
      </>)}
      {shape === 'taper' && (<>
        <path d="M84 238c-14-30 20-44 4-74s18-44 6-80h12c-12 36 20 50 6 80s18 44 4 74z" fill={`url(#${g})`} />
        <rect x="68" y="228" width="64" height="14" rx="7" fill="url(#goldB)" />
        <path d="M100 84v-14" stroke="#2a1b10" strokeWidth="3" /><Flame x={100} y={68} />
      </>)}
      {shape === 'heart' && (<>
        <path d="M100 236C30 190 28 120 62 104c20-9 34 2 38 16 4-14 18-25 38-16 34 16 32 86-38 132z" fill={`url(#${g})`} />
        <ellipse cx="72" cy="124" rx="8" ry="16" fill="#fff" opacity=".28" transform="rotate(25 72 124)" />
        <path d="M100 112v-14" stroke="#2a1b10" strokeWidth="3" /><Flame x={100} y={96} s=".85" />
      </>)}
    </svg>
  )
}

/* ---------- Fruit-shaped soaps ---------- */
export function FruitSoap({ fruit = 'grape' }) {
  return (
    <svg viewBox="0 0 200 200" className="art soap-art" role="img" aria-label={`${fruit} soap`}>
      <ellipse cx="100" cy="184" rx="58" ry="7" fill="#000" opacity=".3" />
      {fruit === 'grape' && (<>
        {[[100,60],[72,82],[128,82],[54,112],[100,108],[146,112],[78,140],[122,140],[100,166]].map(([x,y],i)=>(
          <g key={i}><circle cx={x} cy={y} r="24" fill={i%2?'#7b3fe0':'#8c52f0'} /><circle cx={x-8} cy={y-8} r="7" fill="#fff" opacity=".4" /></g>
        ))}
        <path d="M100 38c0-14 6-22 16-26" stroke="#3b7a3a" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M112 22c14-12 34-8 40 4-14 8-30 6-40-4z" fill="#4caf50" />
      </>)}
      {fruit === 'strawberry' && (<>
        <path d="M100 176C46 150 36 90 62 74c18-10 30 2 38 2s20-12 38-2c26 16 16 76-38 102z" fill="#e8344f" />
        {[[78,96],[104,90],[126,100],[90,122],[116,126],[102,150],[70,122],[132,124]].map(([x,y],i)=>(
          <ellipse key={i} cx={x} cy={y} rx="3" ry="5" fill="#ffe08a" />
        ))}
        <path d="M100 76l-24-14 12-4-8-14 20 10 4-14 8 14 14-6-4 16 18 2-20 10z" fill="#4caf50" />
        <ellipse cx="68" cy="100" rx="7" ry="16" fill="#fff" opacity=".3" transform="rotate(20 68 100)" />
      </>)}
      {fruit === 'orange' && (<>
        <circle cx="100" cy="102" r="76" fill="#ff9f1c" />
        <circle cx="100" cy="102" r="64" fill="#ffd27a" />
        {Array.from({length:8}).map((_,i)=>(
          <path key={i} d="M100 102L100 46A56 56 0 0 1 139.6 62.4z" fill="#ffb347" stroke="#ff9f1c" strokeWidth="2.5" transform={`rotate(${i*45} 100 102)`} />
        ))}
        <circle cx="100" cy="102" r="7" fill="#fff3d6" />
      </>)}
      {fruit === 'lemon' && (<>
        <ellipse cx="100" cy="102" rx="82" ry="64" fill="#f4d41f" />
        <ellipse cx="100" cy="102" rx="70" ry="52" fill="#fff6a8" />
        {Array.from({length:8}).map((_,i)=>(
          <path key={i} d="M100 102L100 56A46 46 0 0 1 132.5 69.5z" fill="#ffe84a" stroke="#f4d41f" strokeWidth="2.5" transform={`rotate(${i*45} 100 102)`} />
        ))}
        <path d="M168 62c14-4 22-14 22-26-14 0-24 8-26 20z" fill="#4caf50" />
      </>)}
      {fruit === 'watermelon' && (<>
        <path d="M18 100a82 82 0 0 0 164 0z" fill="#3e9a47" />
        <path d="M28 100a72 72 0 0 0 144 0z" fill="#e8f5d0" />
        <path d="M36 100a64 64 0 0 0 128 0z" fill="#f2425d" />
        {[[70,118],[96,132],[124,118],[100,108],[140,104],[60,104]].map(([x,y],i)=>(
          <ellipse key={i} cx={x} cy={y} rx="3.5" ry="6" fill="#2a1b10" transform={`rotate(${i*20-20} ${x} ${y})`} />
        ))}
      </>)}
      {fruit === 'apple' && (<>
        <path d="M100 56c-22-16-70-6-70 50 0 40 28 74 50 70 12-2 14-6 20-6s8 4 20 6c22 4 50-30 50-70 0-56-48-66-70-50z" fill="#d6263b" />
        <ellipse cx="66" cy="102" rx="9" ry="22" fill="#fff" opacity=".28" transform="rotate(15 66 102)" />
        <path d="M100 56c0-14 4-24 12-32" stroke="#5a3a1c" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M112 30c14-14 34-10 40 0-12 10-30 10-40 0z" fill="#4caf50" />
      </>)}
    </svg>
  )
}

/* ---------- Gift bag in brand colours ---------- */
export function Bag({ color, ribbon, dark }) {
  return (
    <div className="bag" style={{ '--bag': color, '--rib': ribbon }}>
      <span className="bag-handle" />
      <div className="bag-body">
        <Logo size={46} />
        <b style={dark ? { color: '#ffc94a' } : undefined}>GLOW THEORY</b>
        <i>CANDLES • LIFESTYLE • MORE</i>
      </div>
    </div>
  )
}
