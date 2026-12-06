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
