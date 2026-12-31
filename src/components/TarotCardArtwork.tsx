import React from 'react'
import type { SuitType, TarotCard } from '../types/tarot'
import type { LangCode } from '../i18n/lang'
import { getCardDisplayName, getLocalizedSuitMeta } from '../i18n/cardsI18n'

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
        <linearGradient id="backSky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1E1842" />
          <stop offset="48%" stopColor="#101531" />
          <stop offset="100%" stopColor="#261437" />
        </linearGradient>
        <radialGradient id="backNebula" cx="50%" cy="50%" r="54%">
          <stop offset="0%" stopColor="#F5C97B" stopOpacity="0.34" />
          <stop offset="45%" stopColor="#9E6DE8" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#101531" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="backGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF0BD" />
          <stop offset="50%" stopColor="#DCA54A" />
          <stop offset="100%" stopColor="#FAE19E" />
        </linearGradient>
        <linearGradient id="backJewel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6CE5EA" />
          <stop offset="100%" stopColor="#7A7CF0" />
        </linearGradient>
      </defs>

      <rect x="2" y="2" width="216" height="356" rx="16" fill="url(#backSky)" stroke="url(#backGold)" strokeWidth="2" />
      <rect x="10" y="10" width="200" height="340" rx="11" fill="none" stroke="url(#backGold)" strokeWidth="0.9" strokeOpacity="0.72" />
      <rect x="16" y="16" width="188" height="328" rx="8" fill="none" stroke="#B68CF5" strokeWidth="0.7" strokeDasharray="3 4" strokeOpacity="0.58" />

      <circle cx="110" cy="180" r="98" fill="url(#backNebula)" />

      {/* Ornate Astrolabe Geometry */}
      <polygon points="110,42 182,180 110,318 38,180" fill="#2A1D4E" fillOpacity="0.36" stroke="url(#backGold)" strokeWidth="1.1" />
      <polygon points="110,66 164,180 110,294 56,180" fill="none" stroke="#E89CB8" strokeWidth="0.8" strokeOpacity="0.65" />
      <circle cx="110" cy="180" r="58" fill="#131632" fillOpacity="0.55" stroke="url(#backGold)" strokeWidth="1.2" />
      <circle cx="110" cy="180" r="46" fill="none" stroke="#6CE5EA" strokeWidth="0.8" strokeDasharray="2 4" strokeOpacity="0.7" />

      {/* Radiant Polychrome Star */}
      <path
        d="M110 128 L120 166 L158 180 L120 194 L110 232 L100 194 L62 180 L100 166 Z"
        fill="url(#backGold)"
        fillOpacity="0.28"
        stroke="url(#backGold)"
        strokeWidth="1.3"
      />
      <path
        d="M110 148 L116 173 L141 180 L116 187 L110 212 L104 187 L79 180 L104 173 Z"
        fill="url(#backGold)"
      />
      <circle cx="110" cy="180" r="7" fill="url(#backJewel)" stroke="#FFF2C6" strokeWidth="1.2" />

      {!compact && (
        <>
          <path d="M110 56 A13 13 0 1 0 110 82 A9.5 9.5 0 1 1 110 56 Z" fill="#FBE19D" />
          <path d="M110 278 A13 13 0 1 1 110 304 A9.5 9.5 0 1 0 110 278 Z" fill="#FBE19D" />
          <circle cx="72" cy="72" r="2.2" fill="#6CE5EA" />
          <circle cx="148" cy="72" r="2.2" fill="#F299B8" />
          <circle cx="72" cy="288" r="2.2" fill="#F299B8" />
          <circle cx="148" cy="288" r="2.2" fill="#6CE5EA" />
        </>
      )}

      {[
        [28, 28],
        [192, 28],
        [28, 332],
        [192, 332],
      ].map(([cx, cy], idx) => (
        <g key={idx} transform={`translate(${cx}, ${cy})`}>
          <path d="M0 -7 L1.8 -1.8 L7 0 L1.8 1.8 L0 7 L-1.8 1.8 L-7 0 L-1.8 -1.8 Z" fill="url(#backGold)" />
        </g>
      ))}
    </svg>
  )
}

interface CardPalette {
  skyTop: string
  skyMid: string
  skyBot: string
  aura: string
  primary: string
  secondary: string
  jewel: string
  frame: string
}

const MAJOR_PALETTES: CardPalette[] = [
  // 0 Fool: Dawn turquoise & sunlit amber
  { skyTop: '#1A3A5C', skyMid: '#2D4E72', skyBot: '#18243E', aura: '#FFD66B', primary: '#FFD873', secondary: '#6CE3E8', jewel: '#FF869E', frame: '#F7DC94' },
  // 1 Magician: Royal crimson, gold & mystic violet
  { skyTop: '#361634', skyMid: '#201842', skyBot: '#1B1430', aura: '#FF8E6E', primary: '#FFD166', secondary: '#FF6B7F', jewel: '#6EE2F5', frame: '#F7DC94' },
  // 2 High Priestess: Moonlit sapphire & pearl silver
  { skyTop: '#102348', skyMid: '#1C3768', skyBot: '#101833', aura: '#8CE2FF', primary: '#E8F3FF', secondary: '#76C9FA', jewel: '#F294B9', frame: '#DCE7FA' },
  // 3 Empress: Emerald garden & rose-gold bloom
  { skyTop: '#163B32', skyMid: '#254E3E', skyBot: '#172826', aura: '#F9B8C9', primary: '#FFD57A', secondary: '#74DFAA', jewel: '#FF86AA', frame: '#F7DC94' },
  // 4 Emperor: Imperial burgundy & blazing gold
  { skyTop: '#471822', skyMid: '#2E162B', skyBot: '#1E1220', aura: '#FF985C', primary: '#FFC95E', secondary: '#F06A6A', jewel: '#FFEBA8', frame: '#F5CB78' },
  // 5 Hierophant: Cathedral amethyst & champagne gold
  { skyTop: '#2B1F4C', skyMid: '#1E2144', skyBot: '#171732', aura: '#F5D487', primary: '#FBE09B', secondary: '#B694FA', jewel: '#6CE0D4', frame: '#F7DC94' },
  // 6 Lovers: Rose sunset & violet glow
  { skyTop: '#441B3E', skyMid: '#311D4C', skyBot: '#1B1633', aura: '#FF9EC1', primary: '#FFD67B', secondary: '#FF8AB5', jewel: '#74D8F8', frame: '#F9D6A5' },
  // 7 Chariot: Starlight cobalt & electric cyan
  { skyTop: '#132752', skyMid: '#1E2C5E', skyBot: '#121836', aura: '#75C8FF', primary: '#F8D77E', secondary: '#67CCFA', jewel: '#FF8B7B', frame: '#E5D8A8' },
  // 8 Strength: Warm solar amber & coral gold
  { skyTop: '#48231B', skyMid: '#361E2C', skyBot: '#201420', aura: '#FFC25C', primary: '#FFD86B', secondary: '#FF8C61', jewel: '#7CE0B5', frame: '#F7D388' },
  // 9 Hermit: Midnight indigo & glowing lantern gold
  { skyTop: '#121D3D', skyMid: '#18284D', skyBot: '#0F152B', aura: '#FFE28A', primary: '#FFE084', secondary: '#8FB8F0', jewel: '#70E4D8', frame: '#E6CFA0' },
  // 10 Wheel of Fortune: Cosmic sapphire, turquoise & royal gold
  { skyTop: '#172554', skyMid: '#2A225C', skyBot: '#15193A', aura: '#73E0F5', primary: '#FFD56A', secondary: '#5CDCE8', jewel: '#FF7EA5', frame: '#F7DC94' },
  // 11 Justice: Jade teal, crimson & silver gold
  { skyTop: '#15343A', skyMid: '#1F2C45', skyBot: '#121A2E', aura: '#7DE2C6', primary: '#F6DA8E', secondary: '#6ED4B5', jewel: '#F0758B', frame: '#E9D9AA' },
  // 12 Hanged Man: Mystic ocean teal & soft lavender
  { skyTop: '#162F4A', skyMid: '#242754', skyBot: '#121933', aura: '#86D6F5', primary: '#F7D98B', secondary: '#76D3EC', jewel: '#C899FA', frame: '#E5D5A8' },
  // 13 Death: Eclipse violet & crimson-gold dawn
  { skyTop: '#1C1638', skyMid: '#341A3F', skyBot: '#181126', aura: '#FF986E', primary: '#FFD479', secondary: '#E8738E', jewel: '#B59CF7', frame: '#E8CE9C' },
  // 14 Temperance: Iridescent rainbow aqua, lavender & peach
  { skyTop: '#1A2D4F', skyMid: '#2C2658', skyBot: '#17213B', aura: '#90E4E8', primary: '#FFE08C', secondary: '#73DDF0', jewel: '#F59BB8', frame: '#F3DAB0' },
  // 15 Devil: Deep garnet, ember rose & obsidian violet
  { skyTop: '#381222', skyMid: '#241129', skyBot: '#150D1C', aura: '#FF6B7D', primary: '#F5BC6B', secondary: '#F2647C', jewel: '#C47CF2', frame: '#E3B678' },
  // 16 Tower: Storm indigo & blazing lightning gold-coral
  { skyTop: '#1A1C40', skyMid: '#331E3E', skyBot: '#171226', aura: '#FFB35C', primary: '#FFE169', secondary: '#FF7759', jewel: '#7AC8FF', frame: '#F2C57C' },
  // 17 Star: Celestial cobalt, cyan starlight & emerald pond
  { skyTop: '#11254D', skyMid: '#183766', skyBot: '#11263B', aura: '#75ECFF', primary: '#FFF0A6', secondary: '#6AE4F8', jewel: '#6EE0B0', frame: '#E8E0B8' },
  // 18 Moon: Silver twilight, amethyst mist & glowing amber moon
  { skyTop: '#171C42', skyMid: '#282458', skyBot: '#131A38', aura: '#C2B2FF', primary: '#FFE494', secondary: '#B6A2FA', jewel: '#73CCF2', frame: '#DFD7F5' },
  // 19 Sun: Radiant apricot gold, coral & blazing yellow
  { skyTop: '#4A281A', skyMid: '#3D2228', skyBot: '#211524', aura: '#FFE066', primary: '#FFE16B', secondary: '#FF915C', jewel: '#FF6F91', frame: '#FCE192' },
  // 20 Judgement: Aurora pearl, sky blue & gold wings
  { skyTop: '#1D2954', skyMid: '#2B2B5C', skyBot: '#191B3A', aura: '#A8DCFF', primary: '#FFE291', secondary: '#8CD4FF', jewel: '#F29CC0', frame: '#F4DFAA' },
  // 21 World: Cosmic emerald, royal indigo & festive gold-ruby
  { skyTop: '#14333A', skyMid: '#1E2654', skyBot: '#132436', aura: '#77E6BE', primary: '#FFE07D', secondary: '#6CE0AF', jewel: '#F27D9E', frame: '#F7DC94' },
]

const SUIT_PALETTES: Record<Exclude<SuitType, 'major'>, CardPalette> = {
  wands: {
    skyTop: '#471E1D',
    skyMid: '#32192A',
    skyBot: '#1D121D',
    aura: '#FFA35C',
    primary: '#FFD26A',
    secondary: '#FF7D54',
    jewel: '#6FE09F',
    frame: '#F5C478',
  },
  cups: {
    skyTop: '#132B4C',
    skyMid: '#1E2D56',
    skyBot: '#131D38',
    aura: '#78DCFA',
    primary: '#F8DA8A',
    secondary: '#69D4F5',
    jewel: '#F596B6',
    frame: '#D9E2F8',
  },
  swords: {
    skyTop: '#21224A',
    skyMid: '#1A2444',
    skyBot: '#12162E',
    aura: '#A8B8FF',
    primary: '#E6F0FF',
    secondary: '#9FB8F5',
    jewel: '#C68EF8',
    frame: '#D6DDF5',
  },
  pentacles: {
    skyTop: '#14382E',
    skyMid: '#1B3438',
    skyBot: '#122021',
    aura: '#7CE3AE',
    primary: '#FFD870',
    secondary: '#67D69C',
    jewel: '#F2869A',
    frame: '#F0D58C',
  },
}

function getCardPalette(card: TarotCard): CardPalette {
  if (card.suit === 'major') {
    return MAJOR_PALETTES[card.number] ?? MAJOR_PALETTES[0]
  }
  return SUIT_PALETTES[card.suit]
}

function renderMajorArtwork(num: number, p: CardPalette) {
  switch (num) {
    case 0: // Fool: Sunburst, rainbow cliff, white rose & flying star
      return (
        <g>
          <path d="M28 242 Q84 200 124 218 L192 242 V264 H28 Z" fill={p.secondary} fillOpacity="0.22" />
          <path d="M28 248 Q78 212 118 228 T192 214" fill="none" stroke={p.secondary} strokeWidth="1.8" />
          <circle cx="110" cy="126" r="30" fill={p.primary} fillOpacity="0.24" />
          <circle cx="110" cy="126" r="18" fill={p.primary} />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((d) => (
            <line key={d} x1="110" y1="90" x2="110" y2="100" stroke={p.primary} strokeWidth="1.8" strokeLinecap="round" transform={`rotate(${d} 110 126)`} />
          ))}
          <path d="M110 158 L118 178 L138 184 L118 190 L110 210 L102 190 L82 184 L102 178 Z" fill="#FFF7E2" stroke={p.jewel} strokeWidth="1.2" />
          <circle cx="110" cy="184" r="6" fill={p.jewel} />
          <path d="M62 152 Q72 142 82 152 Q92 142 100 150" fill="none" stroke="#FFF6DE" strokeWidth="1.4" strokeOpacity="0.85" />
        </g>
      )
    case 1: // Magician: Lemniscate, glowing crimson wand & 4 elemental jewels
      return (
        <g>
          <ellipse cx="110" cy="176" rx="54" ry="54" fill={p.secondary} fillOpacity="0.14" />
          <path
            d="M78 112 C78 98, 100 98, 110 112 C120 126, 142 126, 142 112 C142 98, 120 98, 110 112 C100 126, 78 126, 78 112 Z"
            fill="none"
            stroke={p.primary}
            strokeWidth="2.4"
          />
          <line x1="110" y1="134" x2="110" y2="232" stroke={p.primary} strokeWidth="3.2" strokeLinecap="round" />
          <polygon points="110,122 120,138 110,148 100,138" fill={p.jewel} stroke="#FFF8E7" strokeWidth="1.1" />
          {/* 4 colorful elemental orbs */}
          <circle cx="66" cy="166" r="13" fill={p.secondary} fillOpacity="0.32" stroke={p.secondary} strokeWidth="1.5" />
          <circle cx="154" cy="166" r="13" fill={p.jewel} fillOpacity="0.3" stroke={p.jewel} strokeWidth="1.5" />
          <polygon points="66,200 78,220 54,220" fill={p.primary} fillOpacity="0.34" stroke={p.primary} strokeWidth="1.5" />
          <polygon points="154,220 166,200 142,200" fill="#7CE3B0" fillOpacity="0.34" stroke="#7CE3B0" strokeWidth="1.5" />
        </g>
      )
    case 2: // High Priestess: Pillars B & J, triple moon crown, sapphire veil & ruby pomegranates
      return (
        <g>
          <rect x="44" y="106" width="22" height="142" rx="4" fill="#182348" stroke={p.secondary} strokeWidth="1.4" />
          <rect x="154" y="106" width="22" height="142" rx="4" fill="#DCE8FF" fillOpacity="0.2" stroke={p.primary} strokeWidth="1.4" />
          <text x="55" y="182" textAnchor="middle" fill={p.secondary} fontSize="13" fontFamily="Cinzel, serif" fontWeight="700">B</text>
          <text x="165" y="182" textAnchor="middle" fill={p.primary} fontSize="13" fontFamily="Cinzel, serif" fontWeight="700">J</text>
          {/* Triple Moon */}
          <circle cx="110" cy="136" r="20" fill={p.primary} fillOpacity="0.88" stroke={p.secondary} strokeWidth="1.4" />
          <path d="M88 122 A14 14 0 0 0 88 150 A10 10 0 0 1 88 122 Z" fill={p.secondary} />
          <path d="M132 122 A14 14 0 0 1 132 150 A10 10 0 0 0 132 122 Z" fill={p.secondary} />
          {/* Crescent Water & Ruby Gems */}
          <path d="M78 214 Q110 238 142 214 Q110 226 78 214 Z" fill={p.secondary} />
          <circle cx="110" cy="186" r="9" fill={p.jewel} stroke="#FFE9F0" strokeWidth="1.1" />
          <circle cx="92" cy="196" r="5" fill={p.jewel} fillOpacity="0.8" />
          <circle cx="128" cy="196" r="5" fill={p.jewel} fillOpacity="0.8" />
        </g>
      )
    case 3: // Empress: Venus Rose Halo, 12 Stars, Emerald Garden
      return (
        <g>
          <path d="M28 232 Q72 204 110 224 T192 218 V264 H28 Z" fill={p.secondary} fillOpacity="0.26" />
          <circle cx="110" cy="162" r="34" fill={p.jewel} fillOpacity="0.24" stroke={p.primary} strokeWidth="2.2" />
          <circle cx="110" cy="162" r="21" fill={p.jewel} fillOpacity="0.45" />
          <line x1="110" y1="196" x2="110" y2="240" stroke={p.primary} strokeWidth="2.4" strokeLinecap="round" />
          <line x1="92" y1="218" x2="128" y2="218" stroke={p.primary} strokeWidth="2.4" strokeLinecap="round" />
          {[-42, -26, -10, 10, 26, 42].map((dx, i) => (
            <path
              key={i}
              d={`M${110 + dx} ${102 + Math.abs(dx) * 0.25} l2 5 5 2 -5 2 -2 5 -2-5 -5-2 5-2z`}
              fill={i % 2 === 0 ? p.primary : '#FFF5DC'}
            />
          ))}
        </g>
      )
    case 4: // Emperor: Imperial Ruby-Gold Crown & Royal Shield
      return (
        <g>
          <path d="M64 134 L78 104 L98 122 L110 98 L122 122 L142 104 L156 134 Z" fill={p.primary} stroke="#FFF3CC" strokeWidth="1.2" />
          <circle cx="110" cy="122" r="5" fill={p.secondary} />
          <path d="M68 148 H152 V188 C152 218 110 238 110 238 C110 238 68 218 68 188 Z" fill={p.secondary} fillOpacity="0.34" stroke={p.primary} strokeWidth="2" />
          <circle cx="110" cy="176" r="14" fill="none" stroke={p.jewel} strokeWidth="2.2" />
          <line x1="110" y1="190" x2="110" y2="224" stroke={p.jewel} strokeWidth="2.2" />
          <line x1="94" y1="204" x2="126" y2="204" stroke={p.jewel} strokeWidth="2.2" />
        </g>
      )
    case 5: // Hierophant: Crossed Gold & Turquoise Keys + Triple Halo
      return (
        <g>
          <circle cx="110" cy="142" r="36" fill={p.secondary} fillOpacity="0.2" stroke={p.primary} strokeWidth="1.2" strokeDasharray="4 4" />
          <circle cx="110" cy="142" r="22" fill={p.primary} fillOpacity="0.3" stroke={p.primary} strokeWidth="1.8" />
          <polygon points="110,124 122,142 110,160 98,142" fill={p.jewel} />
          <line x1="72" y1="226" x2="148" y2="156" stroke={p.primary} strokeWidth="3" strokeLinecap="round" />
          <line x1="148" y1="226" x2="72" y2="156" stroke={p.jewel} strokeWidth="3" strokeLinecap="round" />
          <circle cx="72" cy="226" r="11" fill={p.primary} fillOpacity="0.35" stroke={p.primary} strokeWidth="2" />
          <circle cx="148" cy="226" r="11" fill={p.jewel} fillOpacity="0.35" stroke={p.jewel} strokeWidth="2" />
        </g>
      )
    case 6: // Lovers: Rose-Gold Twin Rings, Angelic Sunburst & Heart Jewel
      return (
        <g>
          <circle cx="110" cy="126" r="24" fill={p.primary} fillOpacity="0.32" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((d) => (
            <line key={d} x1="110" y1="92" x2="110" y2="104" stroke={p.primary} strokeWidth="1.6" transform={`rotate(${d} 110 126)`} />
          ))}
          <circle cx="90" cy="190" r="32" fill={p.secondary} fillOpacity="0.28" stroke={p.secondary} strokeWidth="2" />
          <circle cx="130" cy="190" r="32" fill={p.jewel} fillOpacity="0.24" stroke={p.jewel} strokeWidth="2" />
          <path d="M110 174 C103 164, 90 172, 110 198 C130 172, 117 164, 110 174 Z" fill={p.secondary} stroke="#FFF3F7" strokeWidth="1.2" />
          <path d="M110 108 L116 122 L130 126 L116 130 L110 144 L104 130 L90 126 L104 122 Z" fill={p.primary} />
        </g>
      )
    case 7: // Chariot: Starry Cobalt Canopy, Winged Sun Wheel & Twin Crescents
      return (
        <g>
          <polygon points="110,98 164,136 148,224 72,224 56,136" fill={p.secondary} fillOpacity="0.16" stroke={p.primary} strokeWidth="1.6" />
          <path d="M56 176 Q82 152 110 176 Q138 152 164 176" fill={p.jewel} fillOpacity="0.34" stroke={p.jewel} strokeWidth="1.6" />
          <circle cx="110" cy="180" r="24" fill="#141F46" stroke={p.primary} strokeWidth="2.2" />
          <circle cx="110" cy="180" r="8" fill={p.primary} />
          <line x1="86" y1="180" x2="134" y2="180" stroke={p.primary} strokeWidth="1.6" />
          <line x1="110" y1="156" x2="110" y2="204" stroke={p.primary} strokeWidth="1.6" />
          <circle cx="76" cy="126" r="5" fill={p.secondary} />
          <circle cx="144" cy="126" r="5" fill={p.primary} />
        </g>
      )
    case 8: // Strength: Solar Lion Emblem, Infinity Halo & Emerald Wreath
      return (
        <g>
          <path
            d="M80 116 C80 102, 100 102, 110 116 C120 130, 140 130, 140 116 C140 102, 120 102, 110 116 C100 130, 80 130, 80 116 Z"
            fill="none"
            stroke={p.primary}
            strokeWidth="2.3"
          />
          <circle cx="110" cy="186" r="38" fill={p.secondary} fillOpacity="0.28" stroke={p.primary} strokeWidth="2" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((d) => (
            <polygon key={d} points="110,140 115,152 105,152" fill={p.primary} transform={`rotate(${d} 110 186)`} />
          ))}
          <circle cx="110" cy="186" r="22" fill={p.primary} fillOpacity="0.45" />
          <polygon points="110,168 124,196 96,196" fill={p.jewel} stroke="#FFF6E0" strokeWidth="1.2" />
        </g>
      )
    case 9: // Hermit: Glowing Golden Lantern with Cyan Star over Snowy Peaks
      return (
        <g>
          <polygon points="28,250 78,196 122,250" fill={p.secondary} fillOpacity="0.2" />
          <polygon points="94,250 148,186 192,250" fill={p.secondary} fillOpacity="0.28" />
          <circle cx="110" cy="164" r="46" fill={p.primary} fillOpacity="0.2" />
          <path d="M84 128 H136 L146 206 H74 Z" fill="#172448" fillOpacity="0.72" stroke={p.primary} strokeWidth="2" />
          <path d="M94 128 C94 104 126 104 126 128" fill="none" stroke={p.primary} strokeWidth="2.2" />
          <polygon points="110,142 130,178 90,178" fill={p.primary} fillOpacity="0.85" />
          <polygon points="110,190 130,154 90,154" fill={p.jewel} fillOpacity="0.75" />
          <circle cx="110" cy="166" r="6" fill="#FFFDF4" />
        </g>
      )
    case 10: // Wheel of Fortune: Jewelled 8-Spoke Destiny Wheel
      return (
        <g>
          <circle cx="110" cy="172" r="52" fill={p.secondary} fillOpacity="0.16" stroke={p.primary} strokeWidth="2.4" />
          <circle cx="110" cy="172" r="38" fill="#191D48" stroke={p.secondary} strokeWidth="1.6" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((d) => (
            <line key={d} x1="110" y1="120" x2="110" y2="160" stroke={p.primary} strokeWidth="1.9" transform={`rotate(${d} 110 172)`} />
          ))}
          <circle cx="110" cy="172" r="14" fill={p.jewel} stroke={p.primary} strokeWidth="2" />
          {[
            [56, 114, p.primary],
            [164, 114, p.secondary],
            [56, 232, p.jewel],
            [164, 232, '#78E0B4'],
          ].map(([cx, cy, col], i) => (
            <circle key={i} cx={cx as number} cy={cy as number} r="7" fill={col as string} fillOpacity="0.82" stroke="#FFF6E5" strokeWidth="1" />
          ))}
        </g>
      )
    case 11: // Justice: Jade-Ruby Balanced Scales & Gleaming Sword
      return (
        <g>
          <circle cx="110" cy="168" r="48" fill={p.secondary} fillOpacity="0.14" />
          <line x1="110" y1="100" x2="110" y2="234" stroke="#F4F7FF" strokeWidth="3.2" strokeLinecap="round" />
          <polygon points="110,94 116,108 104,108" fill={p.primary} />
          <line x1="62" y1="146" x2="158" y2="146" stroke={p.primary} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M66 146 L50 188 H82 Z" fill={p.secondary} fillOpacity="0.4" stroke={p.primary} strokeWidth="1.5" />
          <path d="M154 146 L138 188 H170 Z" fill={p.jewel} fillOpacity="0.4" stroke={p.primary} strokeWidth="1.5" />
          <line x1="90" y1="214" x2="130" y2="214" stroke={p.primary} strokeWidth="3" strokeLinecap="round" />
          <circle cx="110" cy="146" r="7" fill={p.jewel} stroke={p.primary} strokeWidth="1.4" />
        </g>
      )
    case 12: // Hanged Man: Living Tree Beam, Inverted Halo & Mystic Ripples
      return (
        <g>
          <line x1="56" y1="114" x2="164" y2="114" stroke={p.primary} strokeWidth="4" strokeLinecap="round" />
          <circle cx="62" cy="114" r="5" fill={p.secondary} />
          <circle cx="158" cy="114" r="5" fill={p.secondary} />
          <line x1="110" y1="114" x2="110" y2="188" stroke={p.primary} strokeWidth="2" />
          <polygon points="110,192 84,146 136,146" fill={p.jewel} fillOpacity="0.34" stroke={p.secondary} strokeWidth="1.8" />
          <circle cx="110" cy="206" r="24" fill={p.primary} fillOpacity="0.28" stroke={p.primary} strokeWidth="1.8" strokeDasharray="3 3" />
          <circle cx="110" cy="206" r="10" fill={p.primary} />
        </g>
      )
    case 13: // Death: Crimson-Gold Dawn Eclipse over Dark Peaks & Mystic White Rose
      return (
        <g>
          <path d="M28 214 L76 174 L110 202 L148 168 L192 214 V262 H28 Z" fill="#1D1230" stroke={p.secondary} strokeWidth="1.2" />
          <path d="M66 200 A44 44 0 0 1 154 200 Z" fill={p.primary} fillOpacity="0.45" />
          <path d="M82 200 A28 28 0 0 1 138 200 Z" fill={p.secondary} fillOpacity="0.72" />
          {[0, 30, 60, 90, 120, 150, 180].map((d) => (
            <line key={d} x1="110" y1="142" x2="110" y2="154" stroke={p.primary} strokeWidth="1.8" transform={`rotate(${d - 90} 110 200)`} />
          ))}
          {/* Mystic Rose */}
          <circle cx="110" cy="126" r="18" fill="#FFF4E6" fillOpacity="0.92" stroke={p.primary} strokeWidth="1.6" />
          <circle cx="110" cy="126" r="9" fill={p.secondary} />
          <circle cx="110" cy="126" r="3.5" fill={p.primary} />
        </g>
      )
    case 14: // Temperance: Twin Gold Chalices & Rainbow Stream
      return (
        <g>
          <polygon points="110,100 128,132 92,132" fill={p.primary} fillOpacity="0.42" stroke={p.primary} strokeWidth="1.6" />
          <path d="M58 134 H92 L82 162 H68 Z" fill={p.primary} stroke="#FFF5D9" strokeWidth="1.2" />
          <path d="M128 196 H162 L152 224 H138 Z" fill={p.primary} stroke="#FFF5D9" strokeWidth="1.2" />
          <path d="M82 158 C114 158, 102 198, 138 202" fill="none" stroke={p.secondary} strokeWidth="4" strokeLinecap="round" />
          <path d="M80 164 C118 152, 98 206, 140 202" fill="none" stroke={p.jewel} strokeWidth="2" strokeDasharray="3 3" />
          <path d="M40 242 Q110 226 180 242" fill="none" stroke={p.secondary} strokeWidth="1.8" strokeOpacity="0.7" />
        </g>
      )
    case 15: // Devil: Ruby Inverted Pentagram, Violet Flame & Golden Chains
      return (
        <g>
          <circle cx="110" cy="160" r="46" fill={p.secondary} fillOpacity="0.18" stroke={p.primary} strokeWidth="1.8" />
          <polygon points="110,202 82,126 148,174 72,174 138,126" fill={p.secondary} fillOpacity="0.42" stroke={p.primary} strokeWidth="1.6" />
          <circle cx="110" cy="162" r="9" fill={p.jewel} stroke="#FFE6EC" strokeWidth="1.2" />
          <ellipse cx="82" cy="224" rx="16" ry="7" fill="none" stroke={p.primary} strokeWidth="2.2" />
          <ellipse cx="138" cy="224" rx="16" ry="7" fill="none" stroke={p.primary} strokeWidth="2.2" />
          <line x1="98" y1="224" x2="122" y2="224" stroke={p.secondary} strokeWidth="2" strokeDasharray="3 3" />
        </g>
      )
    case 16: // Tower: Storm Spire, Blazing Lightning Bolt & Falling Crown
      return (
        <g>
          <path d="M86 244 L94 148 H126 L134 244 Z" fill="#2A2044" stroke={p.jewel} strokeWidth="1.6" />
          <rect x="104" y="170" width="12" height="18" rx="6" fill={p.secondary} />
          <path d="M88 136 L98 116 L110 128 L122 116 L132 136 Z" fill={p.primary} transform="rotate(14 110 128)" />
          <polyline points="164,98 124,136 142,142 98,186" fill="none" stroke={p.primary} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="64" cy="154" r="4" fill={p.secondary} />
          <circle cx="158" cy="176" r="4.5" fill={p.primary} />
        </g>
      )
    case 17: // Star: Blazing 8-Point Cyan-Gold Star, 7 Jewel Stars & Shimmering Pond
      return (
        <g>
          <path d="M28 228 Q70 214 110 228 T192 228 V262 H28 Z" fill={p.jewel} fillOpacity="0.28" />
          <path d="M40 238 Q110 226 180 238" fill="none" stroke={p.secondary} strokeWidth="2" />
          <circle cx="110" cy="158" r="42" fill={p.secondary} fillOpacity="0.22" />
          <path
            d="M110 104 L121 146 L164 158 L121 170 L110 212 L99 170 L56 158 L99 146 Z"
            fill={p.primary}
            stroke="#FFFDF2"
            strokeWidth="1.2"
          />
          <circle cx="110" cy="158" r="9" fill={p.secondary} />
          {[
            [64, 114, '#7CE8FF'],
            [156, 114, '#FFD97D'],
            [52, 162, '#F7A6C8'],
            [168, 162, '#7DF0C4'],
            [68, 202, '#FFD97D'],
            [152, 202, '#7CE8FF'],
          ].map(([x, y, col], i) => (
            <circle key={i} cx={x as number} cy={y as number} r="4.2" fill={col as string} />
          ))}
        </g>
      )
    case 18: // Moon: Luminous Amber Crescent, Amethyst Towers & Shimmering Tide
      return (
        <g>
          <path d="M28 226 Q72 212 110 226 T192 226 V262 H28 Z" fill={p.jewel} fillOpacity="0.28" />
          <rect x="52" y="172" width="20" height="58" rx="2" fill={p.secondary} fillOpacity="0.34" stroke={p.secondary} strokeWidth="1.4" />
          <rect x="148" y="172" width="20" height="58" rx="2" fill={p.secondary} fillOpacity="0.34" stroke={p.secondary} strokeWidth="1.4" />
          <circle cx="110" cy="138" r="34" fill={p.primary} fillOpacity="0.18" />
          <path d="M124 108 A30 30 0 1 0 124 168 A22 22 0 1 1 124 108 Z" fill={p.primary} stroke="#FFF8DC" strokeWidth="1.2" />
          <path d="M96 246 Q110 214 124 246" fill="none" stroke={p.primary} strokeWidth="2.2" />
        </g>
      )
    case 19: // Sun: Blazing 16-Ray Golden Sun with Coral-Ruby Petals
      return (
        <g>
          <circle cx="110" cy="168" r="54" fill={p.primary} fillOpacity="0.2" />
          {Array.from({ length: 16 }).map((_, i) => (
            <polygon
              key={i}
              points="110,104 115,128 105,128"
              fill={i % 2 === 0 ? p.primary : p.secondary}
              transform={`rotate(${i * 22.5} 110 168)`}
            />
          ))}
          <circle cx="110" cy="168" r="34" fill={p.primary} stroke="#FFF9E0" strokeWidth="2" />
          <circle cx="110" cy="168" r="21" fill={p.secondary} fillOpacity="0.55" />
          <circle cx="110" cy="168" r="10" fill="#FFF7D4" />
        </g>
      )
    case 20: // Judgement: Golden Trumpet Rays, Pearl-Blue Wings & Rising Star
      return (
        <g>
          <path d="M110 138 C82 110 48 118 44 156 C68 152 88 158 110 176" fill={p.secondary} fillOpacity="0.42" stroke="#EEF7FF" strokeWidth="1.5" />
          <path d="M110 138 C138 110 172 118 176 156 C152 152 132 158 110 176" fill={p.secondary} fillOpacity="0.42" stroke="#EEF7FF" strokeWidth="1.5" />
          <polygon points="104,102 116,102 113,154 107,154" fill={p.primary} />
          <circle cx="110" cy="206" r="22" fill={p.jewel} fillOpacity="0.34" stroke={p.primary} strokeWidth="2" />
          <path d="M96 206 H124 M110 192 V220" stroke={p.primary} strokeWidth="2.4" strokeLinecap="round" />
        </g>
      )
    default: // 21 World: Lush Emerald & Gold Laurel Wreath, Ruby Ribbons & Prism Star
      return (
        <g>
          <ellipse cx="110" cy="170" rx="44" ry="58" fill={p.secondary} fillOpacity="0.16" stroke={p.secondary} strokeWidth="6" strokeDasharray="8 4" />
          <ellipse cx="110" cy="170" rx="44" ry="58" fill="none" stroke={p.primary} strokeWidth="1.6" />
          {/* Top & Bottom Crimson Ribbons */}
          <path d="M96 112 Q110 120 124 112 L118 102 L110 110 L102 102 Z" fill={p.jewel} />
          <path d="M96 228 Q110 220 124 228 L118 238 L110 230 L102 238 Z" fill={p.jewel} />
          <path d="M110 136 L119 161 L144 170 L119 179 L110 204 L101 179 L76 170 L101 161 Z" fill={p.primary} stroke="#FFFDF4" strokeWidth="1.2" />
          <circle cx="110" cy="170" r="7" fill={p.secondary} />
          {[
            [52, 108, '#FFD96B'],
            [168, 108, '#6CE3F5'],
            [52, 232, '#F788A6'],
            [168, 232, '#6CE0AF'],
          ].map(([x, y, col], i) => (
            <circle key={i} cx={x as number} cy={y as number} r="5.5" fill={col as string} stroke="#FFF8EB" strokeWidth="1" />
          ))}
        </g>
      )
  }
}

function SuitEmblem({
  suit,
  p,
  scale = 1,
}: {
  suit: Exclude<SuitType, 'major'>
  p: CardPalette
  scale?: number
}) {
  return (
    <g transform={`scale(${scale})`} strokeLinecap="round" strokeLinejoin="round">
      {suit === 'wands' && (
        <>
          <line x1="0" y1="-22" x2="0" y2="23" stroke={p.primary} strokeWidth="3.2" />
          <path d="M0 -13 C9 -20, 14 -10, 4 -5 Z" fill={p.jewel} stroke="#DDFCEB" strokeWidth="0.8" />
          <path d="M0 -1 C-10 -6, -13 4, -4 8 Z" fill={p.jewel} stroke="#DDFCEB" strokeWidth="0.8" />
          <polygon points="0,-30 6,-19 0,-14 -6,-19" fill={p.secondary} stroke={p.primary} strokeWidth="1" />
        </>
      )}
      {suit === 'cups' && (
        <>
          <path d="M-16 -17 H16 C16 2, 8 10, 0 10 C-8 10, -16 2, -16 -17 Z" fill={p.primary} stroke="#FFF6DB" strokeWidth="1.2" />
          <path d="M-11 -14 Q0 -6 11 -14" fill="none" stroke={p.secondary} strokeWidth="2.4" />
          <circle cx="0" cy="-21" r="3.5" fill={p.jewel} />
          <line x1="0" y1="10" x2="0" y2="22" stroke={p.primary} strokeWidth="2.8" />
          <line x1="-11" y1="22" x2="11" y2="22" stroke={p.primary} strokeWidth="2.8" />
        </>
      )}
      {suit === 'swords' && (
        <>
          <polygon points="0,-30 4.5,-20 2.2,10 -2.2,10 -4.5,-20" fill={p.primary} stroke="#FFFFFF" strokeWidth="0.8" />
          <line x1="0" y1="-26" x2="0" y2="10" stroke={p.secondary} strokeWidth="1.1" />
          <line x1="-14" y1="10" x2="14" y2="10" stroke="#F6D585" strokeWidth="3" />
          <line x1="0" y1="10" x2="0" y2="22" stroke="#F6D585" strokeWidth="2.4" />
          <circle cx="0" cy="24" r="4" fill={p.jewel} stroke="#FFF2D2" strokeWidth="1" />
        </>
      )}
      {suit === 'pentacles' && (
        <>
          <circle cx="0" cy="0" r="21" fill={p.primary} stroke="#FFF6D6" strokeWidth="1.4" />
          <circle cx="0" cy="0" r="16.5" fill="#18362B" stroke={p.secondary} strokeWidth="1" />
          <polygon points="0,-14 9,11 -13,-4 13,-4 -9,11" fill={p.primary} stroke="#FFF5D4" strokeWidth="0.8" />
          <circle cx="0" cy="0" r="3.5" fill={p.jewel} />
        </>
      )}
    </g>
  )
}

function renderMinorArtwork(suit: Exclude<SuitType, 'major'>, number: number, p: CardPalette) {
  if (number === 1) {
    return (
      <g>
        <circle cx="110" cy="170" r="54" fill={p.aura} fillOpacity="0.2" />
        <circle cx="110" cy="170" r="42" fill="none" stroke={p.primary} strokeWidth="1.2" strokeDasharray="4 4" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((d) => (
          <line key={d} x1="110" y1="112" x2="110" y2="122" stroke={p.secondary} strokeWidth="1.6" transform={`rotate(${d} 110 170)`} />
        ))}
        <g transform="translate(110, 170)">
          <SuitEmblem suit={suit} p={p} scale={1.55} />
        </g>
      </g>
    )
  }

  if (number >= 11) {
    return (
      <g>
        <circle cx="110" cy="176" r="52" fill={p.aura} fillOpacity="0.18" stroke={p.primary} strokeWidth="1.2" />
        {/* Distinct Polychrome Court Crown / Crest */}
        {number === 11 && (
          <path d="M84 128 L110 108 L136 128 L110 120 Z" fill={p.secondary} stroke={p.primary} strokeWidth="1.4" />
        )}
        {number === 12 && (
          <g>
            <path d="M76 130 L110 102 L144 130 L110 118 Z" fill={p.primary} stroke="#FFF4D4" strokeWidth="1.3" />
            <circle cx="110" cy="116" r="5" fill={p.jewel} />
          </g>
        )}
        {number === 13 && (
          <g>
            <path d="M74 132 L88 106 L110 122 L132 106 L146 132 Z" fill={p.jewel} stroke={p.primary} strokeWidth="1.5" />
            <circle cx="88" cy="106" r="3.5" fill={p.primary} />
            <circle cx="110" cy="114" r="4.5" fill="#FFF7DE" />
            <circle cx="132" cy="106" r="3.5" fill={p.primary} />
          </g>
        )}
        {number === 14 && (
          <g>
            <path d="M70 134 L82 104 L98 122 L110 98 L122 122 L138 104 L150 134 Z" fill={p.primary} stroke="#FFF6DB" strokeWidth="1.4" />
            <circle cx="110" cy="122" r="5" fill={p.jewel} />
            <circle cx="88" cy="124" r="3.5" fill={p.secondary} />
            <circle cx="132" cy="124" r="3.5" fill={p.secondary} />
          </g>
        )}
        <g transform="translate(110, 182)">
          <SuitEmblem suit={suit} p={p} scale={1.32} />
        </g>
      </g>
    )
  }

  const pipCoords: Record<number, Array<[number, number]>> = {
    2: [[110, 134], [110, 204]],
    3: [[110, 126], [80, 198], [140, 198]],
    4: [[80, 136], [140, 136], [80, 202], [140, 202]],
    5: [[78, 130], [142, 130], [110, 168], [78, 208], [142, 208]],
    6: [[80, 126], [140, 126], [80, 168], [140, 168], [80, 210], [140, 210]],
    7: [[80, 122], [140, 122], [110, 150], [80, 180], [140, 180], [80, 212], [140, 212]],
    8: [[80, 118], [140, 118], [80, 152], [140, 152], [80, 186], [140, 186], [80, 220], [140, 220]],
    9: [[76, 120], [144, 120], [76, 154], [144, 154], [110, 170], [76, 188], [144, 188], [76, 222], [144, 222]],
    10: [[76, 116], [144, 116], [110, 136], [76, 156], [144, 156], [76, 188], [144, 188], [110, 206], [76, 224], [144, 224]],
  }

  const coords = pipCoords[number] ?? [[110, 170]]
  const scale = number <= 3 ? 0.92 : number <= 6 ? 0.72 : 0.56

  return (
    <g>
      <circle cx="110" cy="170" r="56" fill={p.aura} fillOpacity="0.12" />
      {coords.map(([x, y], idx) => (
        <g key={idx} transform={`translate(${x}, ${y})`}>
          <SuitEmblem suit={suit} p={p} scale={scale} />
        </g>
      ))}
    </g>
  )
}

interface TarotCardFaceProps {
  card: TarotCard
  isReversed?: boolean
  lang?: LangCode
  className?: string
}

const REVERSED_SVG_LABEL: Record<LangCode, string> = {
  ko: '역방향 ↺',
  en: 'REVERSED ↺',
  es: 'INVERTIDA ↺',
  fr: 'INVERSÉE ↺',
  ru: 'ПЕРЕВЁРН. ↺',
}

const UPRIGHT_ARIA_LABEL: Record<LangCode, string> = {
  ko: '정방향',
  en: 'Upright',
  es: 'Al derecho',
  fr: 'Endroit',
  ru: 'Прямая',
}

export const TarotCardFace: React.FC<TarotCardFaceProps> = ({
  card,
  isReversed = false,
  lang = 'ko',
  className = '',
}) => {
  const p = getCardPalette(card)
  const bgId = `bg-${card.id}`
  const auraId = `aura-${card.id}`
  const frameId = `frame-${card.id}`

  const displayName = getCardDisplayName(card, lang)
  const titleFontSize =
    displayName.length <= 9
      ? 15.5
      : displayName.length <= 13
        ? 13.5
        : displayName.length <= 17
          ? 11.6
          : 10.2
  const subLabel =
    lang === 'en'
      ? getLocalizedSuitMeta(card.suit, 'en').label.toUpperCase()
      : card.nameEn.toUpperCase()
  const subFontSize = subLabel.length <= 16 ? 9 : subLabel.length <= 21 ? 8 : 7.2
  const titleFontFamily =
    lang === 'ko'
      ? 'Gowun Batang, serif'
      : 'Georgia, "Times New Roman", serif'

  return (
    <svg
      viewBox="0 0 220 360"
      className={`tarot-svg ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`${displayName} (${isReversed ? REVERSED_SVG_LABEL[lang] : UPRIGHT_ARIA_LABEL[lang]})`}
    >
      <defs>
        <linearGradient id={bgId} x1="0" y1="0" x2="0.7" y2="1">
          <stop offset="0%" stopColor={p.skyTop} />
          <stop offset="50%" stopColor={p.skyMid} />
          <stop offset="100%" stopColor={p.skyBot} />
        </linearGradient>
        <radialGradient id={auraId} cx="50%" cy="46%" r="50%">
          <stop offset="0%" stopColor={p.aura} stopOpacity="0.34" />
          <stop offset="58%" stopColor={p.secondary} stopOpacity="0.1" />
          <stop offset="100%" stopColor={p.skyBot} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={frameId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF2C6" />
          <stop offset="50%" stopColor={p.frame} />
          <stop offset="100%" stopColor="#FAE1A0" />
        </linearGradient>
      </defs>

      {/* Rich Multi-Tone Card Body */}
      <rect x="2" y="2" width="216" height="356" rx="16" fill={`url(#${bgId})`} stroke={`url(#${frameId})`} strokeWidth="2.1" />
      <rect x="9" y="9" width="202" height="342" rx="11" fill="none" stroke={`url(#${frameId})`} strokeWidth="0.9" strokeOpacity="0.72" />

      {/* Art Nouveau Cathedral Arch Window */}
      <path
        d="M22 272 V108 A88 60 0 0 1 198 108 V272 Z"
        fill={`url(#${auraId})`}
        stroke={`url(#${frameId})`}
        strokeWidth="1.1"
        strokeOpacity="0.75"
      />

      {/* Twinkling Multi-Color Corner Stars */}
      <circle cx="36" cy="96" r="2.2" fill={p.primary} />
      <circle cx="184" cy="96" r="2.2" fill={p.secondary} />
      <circle cx="34" cy="248" r="1.9" fill={p.jewel} />
      <circle cx="186" cy="248" r="1.9" fill={p.primary} />
      <circle cx="52" cy="74" r="1.4" fill="#FFF8E8" fillOpacity="0.7" />
      <circle cx="168" cy="74" r="1.4" fill="#FFF8E8" fillOpacity="0.7" />

      {/* Top Numeral Plaque */}
      <rect x="74" y="20" width="72" height="24" rx="12" fill="#0D1022" fillOpacity="0.65" stroke={`url(#${frameId})`} strokeWidth="0.9" />
      <text
        x="110"
        y="37"
        textAnchor="middle"
        fill="#FFF3CF"
        fontSize="13.5"
        fontFamily="Cinzel, serif"
        fontWeight="700"
        letterSpacing="2"
      >
        {card.roman}
      </text>

      {/* Main Polychrome Illustration (rotates 180° on reversed) */}
      <g transform={isReversed ? 'rotate(180 110 170)' : undefined}>
        {card.suit === 'major'
          ? renderMajorArtwork(card.number, p)
          : renderMinorArtwork(card.suit, card.number, p)}
      </g>

      {/* Reversed Badge */}
      {isReversed && (
        <g>
          <rect x="64" y="256" width="92" height="20" rx="10" fill="#351629" stroke="#F59AB3" strokeWidth="1" />
          <text
            x="110"
            y="269.5"
            textAnchor="middle"
            fill="#FFD1DF"
            fontSize="9.2"
            fontFamily="Noto Sans KR, system-ui, sans-serif"
            fontWeight="700"
          >
            {REVERSED_SVG_LABEL[lang]}
          </text>
        </g>
      )}

      {/* Ornate Bottom Name Plaque */}
      <rect x="20" y="284" width="180" height="54" rx="10" fill="#0C0F21" fillOpacity="0.72" stroke={`url(#${frameId})`} strokeWidth="0.9" />
      <text
        x="110"
        y="309"
        textAnchor="middle"
        fill="#FFF9EC"
        fontSize={titleFontSize}
        fontFamily={titleFontFamily}
        fontWeight="700"
        letterSpacing="0.2"
      >
        {displayName}
      </text>
      <text
        x="110"
        y="328"
        textAnchor="middle"
        fill={p.primary}
        fontSize={subFontSize}
        fontFamily="Cinzel, Georgia, serif"
        letterSpacing="1.1"
      >
        {subLabel}
      </text>
    </svg>
  )
}
