import React from 'react'
import { ArrowRight, Sparkles, Star } from 'lucide-react'
import { TAROT_DECK } from '../data/deck'
import { TarotCardFace } from './TarotCardArtwork'

interface HomeScreenProps {
  allowReversed: boolean
  onToggleReversed: () => void
  onStartSelect: () => void
  onQuickDaily: () => void
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  allowReversed,
  onToggleReversed,
  onStartSelect,
  onQuickDaily,
}) => {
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
            <TarotCardFace card={moonCard} />
          </div>
          <div className="hero-mini-card center">
            <TarotCardFace card={starCard} />
          </div>
          <div className="hero-mini-card right">
            <TarotCardFace card={sunCard} />
          </div>
        </div>
      </div>

      {/* Luxury Title Block */}
      <div className="home-brand-block">
        <div className="home-kicker">✦ ARCANA ATELIER ✦</div>
        <h1 className="serif-title home-title">별빛 타로</h1>
        <p className="home-subtitle">78장의 정통 카드가 비추는 오늘의 답</p>
      </div>

      {/* Tactile Luxury Action Dock */}
      <div className="home-control-card">
        <button
          type="button"
          className="btn-primary home-primary-cta"
          onClick={onStartSelect}
        >
          <Sparkles size={18} />
          <span>고민별 질문 고르기</span>
          <ArrowRight size={17} />
        </button>

        <button
          type="button"
          className="btn-secondary home-secondary-cta"
          onClick={onQuickDaily}
        >
          <Star size={16} color="#F2CE82" />
          <span>오늘의 운세 1장</span>
        </button>

        <div className="home-option-row">
          <div className="home-option-label">
            <span>역방향 포함</span>
            <small>{allowReversed ? '정·역 156가지 해석' : '정방향 78가지 해석'}</small>
          </div>
          <button
            type="button"
            className={`toggle-chip ${allowReversed ? 'on' : ''}`}
            onClick={onToggleReversed}
            aria-pressed={allowReversed}
            aria-label="역방향 카드 포함 여부"
          >
            <span className="toggle-switch" />
            <span>{allowReversed ? 'ON' : 'OFF'}</span>
          </button>
        </div>
      </div>
    </section>
  )
}
