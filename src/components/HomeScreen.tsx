import React from 'react'
import { ArrowRight, Sparkles, Star } from 'lucide-react'
import { TAROT_DECK } from '../data/deck'
import type { LangCode } from '../i18n/lang'
import { UI_DICT } from '../i18n/ui'
import { TarotCardFace } from './TarotCardArtwork'

interface HomeScreenProps {
  lang: LangCode
  allowReversed: boolean
  onToggleReversed: () => void
  onStartSelect: () => void
  onQuickDaily: () => void
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  lang,
  allowReversed,
  onToggleReversed,
  onStartSelect,
  onQuickDaily,
}) => {
  const ui = UI_DICT[lang]
  const starCard = TAROT_DECK[17]
  const sunCard = TAROT_DECK[19]
  const moonCard = TAROT_DECK[18]

  return (
    <section className="home-atelier">
      {/* Celestial Arch Showcase */}
      <div className="home-celestial-stage">
        <div className="celestial-halo" aria-hidden="true" />
        <div className="celestial-ring" aria-hidden="true" />

        <div className="hero-card-fan" aria-hidden="true">
          <div className="hero-mini-card left">
            <TarotCardFace card={moonCard} lang={lang} />
          </div>
          <div className="hero-mini-card center">
            <TarotCardFace card={starCard} lang={lang} />
          </div>
          <div className="hero-mini-card right">
            <TarotCardFace card={sunCard} lang={lang} />
          </div>
        </div>
      </div>

      {/* Luxury Title Block */}
      <div className="home-brand-block">
        <div className="home-kicker">✦ ARCANA ATELIER ✦</div>
        <h1 className="serif-title home-title">{ui.appName}</h1>
        <p className="home-subtitle">{ui.homeSubtitle}</p>
      </div>

      {/* Tactile Luxury Action Dock */}
      <div className="home-control-card">
        <button
          type="button"
          className="btn-primary home-primary-cta"
          onClick={onStartSelect}
        >
          <Sparkles size={18} style={{ flexShrink: 0 }} />
          <span>{ui.homeBtnSelect}</span>
          <ArrowRight size={17} style={{ flexShrink: 0 }} />
        </button>

        <button
          type="button"
          className="btn-secondary home-secondary-cta"
          onClick={onQuickDaily}
        >
          <Star size={16} color="#F2CE82" style={{ flexShrink: 0 }} />
          <span>{ui.homeBtnDaily}</span>
        </button>

        <div className="home-option-row">
          <div className="home-option-label">
            <span>{ui.homeReversedLabel}</span>
            <small>{allowReversed ? ui.homeReversedOnDesc : ui.homeReversedOffDesc}</small>
          </div>
          <button
            type="button"
            className={`toggle-chip ${allowReversed ? 'on' : ''}`}
            onClick={onToggleReversed}
            aria-pressed={allowReversed}
            aria-label={ui.homeReversedLabel}
          >
            <span className="toggle-switch" />
            <span>{allowReversed ? 'ON' : 'OFF'}</span>
          </button>
        </div>
      </div>
    </section>
  )
}
