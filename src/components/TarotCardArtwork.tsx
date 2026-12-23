import React from 'react'
import type { SuitType, TarotCard } from '../types/tarot'

interface CardBackProps {
  className?: string
  compact?: boolean
}

export const TarotCardBack: React.FC<CardBackProps> = ({ className = '', compact = false }) => {
  return (
    <svg
      viewBox="0 0 220 360"
      className={`tarot-svg ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="backBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#161A31" />
          <stop offset="50%" stopColor="#0E1122" />
          <stop offset="100%" stopColor="#18132B" />
        </linearGradient>
        <linearGradient id="goldLine" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5DE9D" />
          <stop offset="50%" stopColor="#CFA358" />
          <stop offset="100%" stopColor="#F3D692" />
        </linearGradient>
        <radialGradient id="centerGlow" cx="50%" cy="50%" r="48%">
          <stop offset="0%" stopColor="#E6C278" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#E6C278" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect x="2" y="2" width="216" height="356" rx="16" fill="url(#backBg)" stroke="url(#goldLine)" strokeWidth="1.6" />
      <rect x="10" y="10" width="200" height="340" rx="11" fill="none" stroke="url(#goldLine)" strokeWidth="0.8" strokeOpacity="0.65" />
      <rect x="16" y="16" width="188" height="328" rx="8" fill="none" stroke="url(#goldLine)" strokeWidth="0.6" strokeDasharray="3 4" strokeOpacity="0.5" />

      <circle cx="110" cy="180" r="88" fill="url(#centerGlow)" />

      {/* Sacred Geometry Diamond & Circles */}
      <polygon
        points="110,44 178,180 110,316 42,180"
        fill="none"
        stroke="url(#goldLine)"
        strokeWidth="0.9"
        strokeOpacity="0.7"
      />
      <polygon
        points="110,68 164,180 110,292 56,180"
        fill="none"
        stroke="url(#goldLine)"
        strokeWidth="0.6"
        strokeOpacity="0.45"
      />
      <circle cx="110" cy="180" r="56" fill="none" stroke="url(#goldLine)" strokeWidth="1" strokeOpacity="0.85" />
      <circle cx="110" cy="180" r="46" fill="none" stroke="url(#goldLine)" strokeWidth="0.6" strokeDasharray="2 3" strokeOpacity="0.6" />

      {/* Central 8-point Star */}
      <path
        d="M110 134 L118 168 L152 180 L118 192 L110 226 L102 192 L68 180 L102 168 Z"
        fill="url(#goldLine)"
        fillOpacity="0.16"
        stroke="url(#goldLine)"
        strokeWidth="1.1"
      />
      <path
        d="M110 154 L114 174 L134 180 L114 186 L110 206 L106 186 L86 180 L106 174 Z"
        fill="url(#goldLine)"
        fillOpacity="0.78"
      />
      <circle cx="110" cy="180" r="5" fill="#0E1122" stroke="url(#goldLine)" strokeWidth="1.1" />

      {/* Top & Bottom Moon Phases */}
      {!compact && (
        <>
          <path d="M110 58 A12 12 0 1 0 110 82 A9 9 0 1 1 110 58 Z" fill="url(#goldLine)" fillOpacity="0.85" />
          <path d="M110 278 A12 12 0 1 1 110 302 A9 9 0 1 0 110 278 Z" fill="url(#goldLine)" fillOpacity="0.85" />
          <line x1="110" y1="88" x2="110" y2="120" stroke="url(#goldLine)" strokeWidth="0.7" strokeOpacity="0.55" />
          <line x1="110" y1="240" x2="110" y2="272" stroke="url(#goldLine)" strokeWidth="0.7" strokeOpacity="0.55" />
        </>
      )}

      {/* Corner Stars */}
      {[
        [28, 28],
        [192, 28],
        [28, 332],
        [192, 332],
      ].map(([cx, cy], idx) => (
        <g key={idx} transform={`translate(${cx}, ${cy})`}>
          <path d="M0 -6 L1.5 -1.5 L6 0 L1.5 1.5 L0 6 L-1.5 1.5 L-6 0 L-1.5 -1.5 Z" fill="url(#goldLine)" fillOpacity="0.8" />
        </g>
      ))}
    </svg>
  )
}

const SUIT_THEME: Record<
  SuitType,
  { bgTop: string; bgMid: string; bgBot: string; accent: string; softGlow: string }
> = {
  major: {
    bgTop: '#1D1836',
    bgMid: '#121328',
    bgBot: '#1E162B',
    accent: '#F0CC82',
    softGlow: 'rgba(240, 204, 130, 0.25)',
  },
  wands: {
    bgTop: '#2B181A',
    bgMid: '#18121B',
    bgBot: '#291714',
    accent: '#EE9564',
    softGlow: 'rgba(238, 149, 100, 0.24)',
  },
  cups: {
    bgTop: '#132236',
    bgMid: '#101627',
    bgBot: '#152538',
    accent: '#89C8F0',
    softGlow: 'rgba(137, 200, 240, 0.24)',
  },
  swords: {
    bgTop: '#1A2033',
    bgMid: '#111524',
    bgBot: '#1D2234',
    accent: '#C7D4EC',
    softGlow: 'rgba(199, 212, 236, 0.22)',
  },
  pentacles: {
    bgTop: '#142621',
    bgMid: '#10191A',
    bgBot: '#1B281E',
    accent: '#89D1A3',
    softGlow: 'rgba(137, 209, 163, 0.24)',
  },
}

function renderMajorEmblem(num: number, accent: string) {
  switch (num) {
    case 0: // Fool: Sun, Cliff Arc, Rising Star
      return (
        <g stroke={accent} fill="none" strokeWidth="1.5">
          <circle cx="110" cy="128" r="22" fill={accent} fillOpacity="0.14" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="110"
              y1="100"
              x2="110"
              y2="92"
              transform={`rotate(${deg} 110 128)`}
            />
          ))}
          <path d="M56 218 Q92 178 110 198 T164 166" strokeWidth="1.7" />
          <path d="M110 164 L115 176 L128 180 L115 184 L110 196 L105 184 L92 180 L105 176 Z" fill={accent} fillOpacity="0.65" />
        </g>
      )
    case 1: // Magician: Infinity + Wand + 4 Elements
      return (
        <g stroke={accent} fill="none" strokeWidth="1.5">
          <path d="M84 114 C84 102, 102 102, 110 114 C118 126, 136 126, 136 114 C136 102, 118 102, 110 114 C102 126, 84 126, 84 114 Z" />
          <line x1="110" y1="134" x2="110" y2="216" strokeWidth="2.2" />
          <polygon points="110,126 116,138 110,144 104,138" fill={accent} />
          <circle cx="72" cy="176" r="10" />
          <polygon points="148,166 158,184 138,184" />
          <path d="M72 204 L82 204 M138 204 L158 204" strokeOpacity="0.7" />
        </g>
      )
    case 2: // High Priestess: Pillars + Crescent + Veil
      return (
        <g stroke={accent} fill="none" strokeWidth="1.4">
          <rect x="60" y="106" width="16" height="114" rx="2" fill={accent} fillOpacity="0.08" />
          <rect x="144" y="106" width="16" height="114" rx="2" fill={accent} fillOpacity="0.22" />
          <circle cx="110" cy="144" r="20" fill={accent} fillOpacity="0.16" />
          <path d="M90 184 A22 22 0 0 0 130 184 A16 16 0 0 1 90 184 Z" fill={accent} fillOpacity="0.75" />
          <circle cx="110" cy="144" r="6" fill={accent} />
        </g>
      )
    case 3: // Empress: Venus + Crown of Stars
      return (
        <g stroke={accent} fill="none" strokeWidth="1.6">
          <circle cx="110" cy="152" r="28" fill={accent} fillOpacity="0.14" />
          <line x1="110" y1="180" x2="110" y2="220" />
          <line x1="94" y1="200" x2="126" y2="200" />
          {[-34, -18, 0, 18, 34].map((dx, i) => (
            <circle key={i} cx={110 + dx} cy={112 - Math.abs(dx) * 0.2 + 8} r="2.6" fill={accent} />
          ))}
        </g>
      )
    case 4: // Emperor: Crown + Shield + Ankh
      return (
        <g stroke={accent} fill="none" strokeWidth="1.6">
          <path d="M74 128 L86 106 L110 122 L134 106 L146 128 Z" fill={accent} fillOpacity="0.2" />
          <path d="M76 142 H144 V178 C144 202 110 218 110 218 C110 218 76 202 76 178 Z" fill={accent} fillOpacity="0.1" />
          <circle cx="110" cy="166" r="10" />
          <line x1="110" y1="176" x2="110" y2="204" />
          <line x1="98" y1="188" x2="122" y2="188" />
        </g>
      )
    case 5: // Hierophant: Crossed Keys + Sacred Halo
      return (
        <g stroke={accent} fill="none" strokeWidth="1.5">
          <circle cx="110" cy="136" r="24" strokeDasharray="3 3" />
          <circle cx="110" cy="136" r="14" fill={accent} fillOpacity="0.18" />
          <line x1="80" y1="210" x2="140" y2="152" strokeWidth="1.8" />
          <line x1="140" y1="210" x2="80" y2="152" strokeWidth="1.8" />
          <circle cx="80" cy="210" r="8" />
          <circle cx="140" cy="210" r="8" />
        </g>
      )
    case 6: // Lovers: Interlocking Circles + Radiant Star
      return (
        <g stroke={accent} fill="none" strokeWidth="1.5">
          <circle cx="94" cy="176" r="28" fill={accent} fillOpacity="0.12" />
          <circle cx="126" cy="176" r="28" fill={accent} fillOpacity="0.12" />
          <path d="M110 104 L116 122 L134 128 L116 134 L110 152 L104 134 L86 128 L104 122 Z" fill={accent} fillOpacity="0.72" />
        </g>
      )
    case 7: // Chariot: Star Canopy + Winged Wheel
      return (
        <g stroke={accent} fill="none" strokeWidth="1.5">
          <polygon points="110,104 152,138 140,204 80,204 68,138" fill={accent} fillOpacity="0.1" />
          <circle cx="110" cy="166" r="22" />
          <circle cx="110" cy="166" r="6" fill={accent} />
          <line x1="88" y1="166" x2="132" y2="166" />
          <line x1="110" y1="144" x2="110" y2="188" />
          <path d="M62 166 Q76 154 88 166 M158 166 Q144 154 132 166" />
        </g>
      )
    case 8: // Strength: Lemniscate + Solar Crest
      return (
        <g stroke={accent} fill="none" strokeWidth="1.6">
          <path d="M84 120 C84 108, 102 108, 110 120 C118 132, 136 132, 136 120 C136 108, 118 108, 110 120 C102 132, 84 132, 84 120 Z" />
          <circle cx="110" cy="178" r="30" fill={accent} fillOpacity="0.14" />
          <polygon points="110,152 134,194 86,194" fill={accent} fillOpacity="0.22" />
          <circle cx="110" cy="178" r="8" fill={accent} />
        </g>
      )
    case 9: // Hermit: Glowing Lantern with 6-pointed Star
      return (
        <g stroke={accent} fill="none" strokeWidth="1.5">
          <path d="M90 132 H130 L138 198 H82 Z" fill={accent} fillOpacity="0.1" />
          <path d="M96 132 C96 112 124 112 124 132" />
          <polygon points="110,144 126,174 94,174" fill={accent} fillOpacity="0.35" />
          <polygon points="110,184 126,154 94,154" fill={accent} fillOpacity="0.35" />
          <line x1="74" y1="208" x2="146" y2="208" />
        </g>
      )
    case 10: // Wheel of Fortune: 8-Spoke Celestial Wheel
      return (
        <g stroke={accent} fill="none" strokeWidth="1.5">
          <circle cx="110" cy="164" r="46" fill={accent} fillOpacity="0.08" />
          <circle cx="110" cy="164" r="34" />
          <circle cx="110" cy="164" r="10" fill={accent} fillOpacity="0.4" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="110"
              y1="118"
              x2="110"
              y2="154"
              transform={`rotate(${deg} 110 164)`}
            />
          ))}
        </g>
      )
    case 11: // Justice: Sword & Balanced Scales
      return (
        <g stroke={accent} fill="none" strokeWidth="1.5">
          <line x1="110" y1="106" x2="110" y2="218" strokeWidth="2" />
          <line x1="72" y1="142" x2="148" y2="142" strokeWidth="1.8" />
          <path d="M72 142 L60 176 H84 Z" fill={accent} fillOpacity="0.16" />
          <path d="M148 142 L136 176 H160 Z" fill={accent} fillOpacity="0.16" />
          <line x1="94" y1="204" x2="126" y2="204" strokeWidth="2" />
        </g>
      )
    case 12: // Hanged Man: Inverted Halo & Suspension Tree
      return (
        <g stroke={accent} fill="none" strokeWidth="1.5">
          <line x1="66" y1="116" x2="154" y2="116" strokeWidth="2.2" />
          <line x1="110" y1="116" x2="110" y2="178" />
          <polygon points="110,186 90,148 130,148" fill={accent} fillOpacity="0.16" />
          <circle cx="110" cy="196" r="18" strokeDasharray="3 3" fill={accent} fillOpacity="0.2" />
          <circle cx="110" cy="196" r="6" fill={accent} />
        </g>
      )
    case 13: // Death: Eclipse Dawn + Mystic Rose
      return (
        <g stroke={accent} fill="none" strokeWidth="1.5">
          <path d="M56 188 H164" />
          <path d="M74 188 A36 36 0 0 1 146 188" fill={accent} fillOpacity="0.2" />
          {[0, 30, 60, 90, 120, 150, 180].map((deg) => (
            <line
              key={deg}
              x1="110"
              y1="144"
              x2="110"
              y2="134"
              transform={`rotate(${deg - 90} 110 188)`}
            />
          ))}
          <circle cx="110" cy="126" r="14" />
          <circle cx="110" cy="126" r="5" fill={accent} />
        </g>
      )
    case 14: // Temperance: Twin Chalices & Flowing Stream
      return (
        <g stroke={accent} fill="none" strokeWidth="1.5">
          <path d="M68 124 H96 L88 148 H76 Z" fill={accent} fillOpacity="0.2" />
          <path d="M124 186 H152 L144 210 H132 Z" fill={accent} fillOpacity="0.2" />
          <path d="M88 148 C108 152, 108 184, 132 186" strokeWidth="2" />
          <path d="M84 152 C116 146, 104 190, 136 186" strokeDasharray="3 3" />
          <polygon points="110,104 122,126 98,126" fill={accent} fillOpacity="0.3" />
        </g>
      )
    case 15: // Devil: Inverted Star & Broken Chain
      return (
        <g stroke={accent} fill="none" strokeWidth="1.5">
          <circle cx="110" cy="158" r="40" strokeOpacity="0.7" />
          <polygon
            points="110,196 86,128 144,170 76,170 134,128"
            fill={accent}
            fillOpacity="0.16"
          />
          <ellipse cx="86" cy="212" rx="12" ry="6" />
          <ellipse cx="134" cy="212" rx="12" ry="6" />
        </g>
      )
    case 16: // Tower: Spire + Lightning Flash + Crown
      return (
        <g stroke={accent} fill="none" strokeWidth="1.5">
          <path d="M90 218 L96 142 H124 L130 218 Z" fill={accent} fillOpacity="0.12" />
          <path d="M92 134 L100 118 L110 128 L120 118 L128 134" />
          <polyline points="154,104 124,138 138,142 104,178" strokeWidth="2.2" />
        </g>
      )
    case 17: // Star: Radiant 8-Point Star + Orbiting Little Stars
      return (
        <g stroke={accent} fill="none" strokeWidth="1.4">
          <path
            d="M110 108 L120 148 L160 158 L120 168 L110 208 L100 168 L60 158 L100 148 Z"
            fill={accent}
            fillOpacity="0.24"
          />
          <circle cx="110" cy="158" r="7" fill={accent} />
          {[
            [72, 118],
            [148, 118],
            [68, 196],
            [152, 196],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="3.2" fill={accent} fillOpacity="0.85" />
          ))}
        </g>
      )
    case 18: // Moon: Crescent + Tide Waves + Twin Towers
      return (
        <g stroke={accent} fill="none" strokeWidth="1.5">
          <path d="M122 114 A28 28 0 1 0 122 170 A21 21 0 1 1 122 114 Z" fill={accent} fillOpacity="0.3" />
          <rect x="64" y="168" width="14" height="44" fill={accent} fillOpacity="0.14" />
          <rect x="142" y="168" width="14" height="44" fill={accent} fillOpacity="0.14" />
          <path d="M60 216 Q85 204 110 216 T160 216" />
        </g>
      )
    case 19: // Sun: Blazing 12-Ray Sun
      return (
        <g stroke={accent} fill="none" strokeWidth="1.6">
          <circle cx="110" cy="162" r="28" fill={accent} fillOpacity="0.28" />
          <circle cx="110" cy="162" r="16" fill={accent} fillOpacity="0.55" />
          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={i}
              x1="110"
              y1="110"
              x2="110"
              y2="128"
              strokeWidth={i % 2 === 0 ? '2' : '1.2'}
              transform={`rotate(${i * 30} 110 162)`}
            />
          ))}
        </g>
      )
    case 20: // Judgement: Wings + Celestial Trumpet Rays
      return (
        <g stroke={accent} fill="none" strokeWidth="1.5">
          <path d="M110 112 L110 162" strokeWidth="2" />
          <path d="M110 144 C88 122 62 128 58 158 C76 154 94 158 110 170" fill={accent} fillOpacity="0.14" />
          <path d="M110 144 C132 122 158 128 162 158 C144 154 126 158 110 170" fill={accent} fillOpacity="0.14" />
          <circle cx="110" cy="196" r="14" fill={accent} fillOpacity="0.24" />
          <path d="M96 196 H124 M110 182 V210" />
        </g>
      )
    default: // 21 World: Laurel Wreath + Center Star + 4 Corner Stars
      return (
        <g stroke={accent} fill="none" strokeWidth="1.5">
          <ellipse cx="110" cy="162" rx="38" ry="52" fill={accent} fillOpacity="0.1" />
          <ellipse cx="110" cy="162" rx="30" ry="44" strokeDasharray="4 4" />
          <path
            d="M110 134 L117 155 L138 162 L117 169 L110 190 L103 169 L82 162 L103 155 Z"
            fill={accent}
            fillOpacity="0.6"
          />
          {[
            [62, 112],
            [158, 112],
            [62, 212],
            [158, 212],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="3.4" fill={accent} />
          ))}
        </g>
      )
  }
}

function SuitGlyph({ suit, accent, scale = 1 }: { suit: Exclude<SuitType, 'major'>; accent: string; scale?: number }) {
  return (
    <g transform={`scale(${scale})`} stroke={accent} fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {suit === 'wands' && (
        <>
          <line x1="0" y1="-22" x2="0" y2="22" strokeWidth="2.2" />
          <path d="M0 -14 C8 -20, 12 -12, 4 -6" fill={accent} fillOpacity="0.35" />
          <path d="M0 -2 C-9 -7, -12 2, -4 6" fill={accent} fillOpacity="0.35" />
          <polygon points="0,-28 4,-20 0,-16 -4,-20" fill={accent} />
        </>
      )}
      {suit === 'cups' && (
        <>
          <path d="M-16 -18 H16 C16 0, 8 8, 0 8 C-8 8, -16 0, -16 -18 Z" fill={accent} fillOpacity="0.22" />
          <line x1="0" y1="8" x2="0" y2="20" strokeWidth="2" />
          <line x1="-11" y1="20" x2="11" y2="20" strokeWidth="2" />
          <path d="M-9 -12 Q0 -7 9 -12" strokeOpacity="0.7" />
        </>
      )}
      {suit === 'swords' && (
        <>
          <line x1="0" y1="-26" x2="0" y2="20" strokeWidth="2.1" />
          <polygon points="0,-29 3.5,-21 0,-18 -3.5,-21" fill={accent} />
          <line x1="-13" y1="10" x2="13" y2="10" strokeWidth="2" />
          <circle cx="0" cy="22" r="3" fill={accent} />
        </>
      )}
      {suit === 'pentacles' && (
        <>
          <circle cx="0" cy="0" r="20" fill={accent} fillOpacity="0.14" />
          <polygon points="0,-16 10,13 -15,-5 15,-5 -10,13" fill={accent} fillOpacity="0.28" strokeWidth="1.2" />
        </>
      )}
    </g>
  )
}

function renderMinorEmblem(suit: Exclude<SuitType, 'major'>, number: number, accent: string) {
  if (number === 1) {
    return (
      <g>
        <circle cx="110" cy="162" r="44" fill={accent} fillOpacity="0.08" stroke={accent} strokeWidth="0.9" strokeDasharray="3 4" />
        <g transform="translate(110, 162)">
          <SuitGlyph suit={suit} accent={accent} scale={1.45} />
        </g>
      </g>
    )
  }

  if (number >= 11) {
    // Court cards: Page (11), Knight (12), Queen (13), King (14)
    return (
      <g stroke={accent} fill="none">
        <circle cx="110" cy="166" r="46" strokeWidth="0.9" strokeOpacity="0.6" />
        {/* Distinct Court Crest */}
        {number === 11 && (
          <path d="M92 122 L110 108 L128 122" strokeWidth="1.6" />
        )}
        {number === 12 && (
          <path d="M84 126 L110 104 L136 126 L110 118 Z" fill={accent} fillOpacity="0.25" strokeWidth="1.5" />
        )}
        {number === 13 && (
          <path d="M80 128 L92 108 L110 122 L128 108 L140 128 Z" fill={accent} fillOpacity="0.28" strokeWidth="1.5" />
        )}
        {number === 14 && (
          <>
            <path d="M76 128 L86 104 L100 120 L110 100 L120 120 L134 104 L144 128 Z" fill={accent} fillOpacity="0.34" strokeWidth="1.6" />
            <line x1="76" y1="133" x2="144" y2="133" strokeWidth="1.4" />
          </>
        )}
        <g transform="translate(110, 174)">
          <SuitGlyph suit={suit} accent={accent} scale={1.2} />
        </g>
      </g>
    )
  }

  // Numbered cards 2..10 with clean symmetrical pip layout
  const pipCoords: Record<number, Array<[number, number]>> = {
    2: [[110, 130], [110, 194]],
    3: [[110, 122], [82, 188], [138, 188]],
    4: [[82, 132], [138, 132], [82, 192], [138, 192]],
    5: [[80, 126], [140, 126], [110, 162], [80, 198], [140, 198]],
    6: [[82, 122], [138, 122], [82, 162], [138, 162], [82, 202], [138, 202]],
    7: [[82, 120], [138, 120], [110, 146], [82, 174], [138, 174], [82, 204], [138, 204]],
    8: [[82, 116], [138, 116], [82, 148], [138, 148], [82, 180], [138, 180], [82, 212], [138, 212]],
    9: [[78, 118], [142, 118], [78, 150], [142, 150], [110, 162], [78, 184], [142, 184], [78, 214], [142, 214]],
    10: [[78, 114], [142, 114], [110, 132], [78, 152], [142, 152], [78, 182], [142, 182], [110, 198], [78, 216], [142, 216]],
  }

  const coords = pipCoords[number] ?? [[110, 162]]
  const scale = number <= 3 ? 0.85 : number <= 6 ? 0.66 : 0.52

  return (
    <g>
      {coords.map(([x, y], idx) => (
        <g key={idx} transform={`translate(${x}, ${y})`}>
          <SuitGlyph suit={suit} accent={accent} scale={scale} />
        </g>
      ))}
    </g>
  )
}

interface TarotCardFaceProps {
  card: TarotCard
  isReversed?: boolean
  className?: string
}

export const TarotCardFace: React.FC<TarotCardFaceProps> = ({
  card,
  isReversed = false,
  className = '',
}) => {
  const theme = SUIT_THEME[card.suit]
  const gradId = `cardGrad-${card.id}`
  const glowId = `cardGlow-${card.id}`

  return (
    <svg
      viewBox="0 0 220 360"
      className={`tarot-svg ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`${card.nameKo} (${isReversed ? '역방향' : '정방향'})`}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor={theme.bgTop} />
          <stop offset="52%" stopColor={theme.bgMid} />
          <stop offset="100%" stopColor={theme.bgBot} />
        </linearGradient>
        <radialGradient id={glowId} cx="50%" cy="45%" r="48%">
          <stop offset="0%" stopColor={theme.accent} stopOpacity="0.22" />
          <stop offset="100%" stopColor={theme.accent} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Outer Card Body */}
      <rect x="2" y="2" width="216" height="356" rx="16" fill={`url(#${gradId})`} stroke={theme.accent} strokeWidth="1.6" />
      <rect x="10" y="10" width="200" height="340" rx="11" fill="none" stroke={theme.accent} strokeWidth="0.75" strokeOpacity="0.65" />

      {/* Top Numeral Plaque */}
      <path d="M74 26 H146" stroke={theme.accent} strokeWidth="0.7" strokeOpacity="0.55" />
      <text
        x="110"
        y="44"
        textAnchor="middle"
        fill={theme.accent}
        fontSize="14"
        fontFamily="Cinzel, serif"
        fontWeight="600"
        letterSpacing="2.5"
      >
        {card.roman}
      </text>

      {/* Inner Arch Frame */}
      <path
        d="M26 266 V108 A84 56 0 0 1 194 108 V266 Z"
        fill={`url(#${glowId})`}
        stroke={theme.accent}
        strokeWidth="0.85"
        strokeOpacity="0.55"
      />

      {/* Ambient Starlight Dots */}
      {[
        [44, 92],
        [176, 92],
        [40, 240],
        [180, 240],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="1.5" fill={theme.accent} fillOpacity="0.65" />
      ))}

      {/* Central Emblem (Rotates 180deg cleanly if reversed while preserving text readability) */}
      <g transform={isReversed ? 'rotate(180 110 162)' : undefined}>
        {card.suit === 'major'
          ? renderMajorEmblem(card.number, theme.accent)
          : renderMinorEmblem(card.suit, card.number, theme.accent)}
      </g>

      {/* Reversed Indicator Ribbon */}
      {isReversed && (
        <g>
          <rect
            x="74"
            y="255"
            width="72"
            height="20"
            rx="10"
            fill="#2B1726"
            stroke="#E091A3"
            strokeWidth="0.9"
          />
          <text
            x="110"
            y="269"
            textAnchor="middle"
            fill="#F2B8C6"
            fontSize="10"
            fontFamily="Noto Sans KR, sans-serif"
            fontWeight="600"
          >
            역방향 ↺
          </text>
        </g>
      )}

      {/* Bottom Title Plaque */}
      <line x1="30" y1="286" x2="190" y2="286" stroke={theme.accent} strokeWidth="0.7" strokeOpacity="0.5" />
      <text
        x="110"
        y="311"
        textAnchor="middle"
        fill="#F8F1E1"
        fontSize="16"
        fontFamily="Gowun Batang, serif"
        fontWeight="700"
        letterSpacing="0.5"
      >
        {card.nameKo}
      </text>
      <text
        x="110"
        y="330"
        textAnchor="middle"
        fill={theme.accent}
        fillOpacity="0.82"
        fontSize="9.5"
        fontFamily="Cinzel, serif"
        letterSpacing="1.6"
      >
        {card.nameEn.toUpperCase()}
      </text>
    </svg>
  )
}
