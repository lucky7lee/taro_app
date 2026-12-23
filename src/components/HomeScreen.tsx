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
    <section className="home-minimal">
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

      <div>
        <h1 className="serif-title home-title">별빛 타로</h1>
        <p className="home-subtitle">오늘의 마음을 비추는 78장의 카드</p>
      </div>

      <div className="home-cta-stack">
        <button
          type="button"
          className="btn-primary"
          style={{ width: '100%' }}
          onClick={onStartSelect}
        >
          <Sparkles size={17} />
          <span>고민별 질문 고르기</span>
          <ArrowRight size={16} />
        </button>

        <button
          type="button"
          className="btn-secondary"
          style={{ width: '100%' }}
          onClick={onQuickDaily}
        >
          <Star size={16} color="#E8C47A" />
          <span>오늘의 운세 1장</span>
        </button>
      </div>

      <button
        type="button"
        className={`toggle-chip ${allowReversed ? 'on' : ''}`}
        onClick={onToggleReversed}
        aria-pressed={allowReversed}
      >
        <span className="toggle-switch" />
        <span>역방향 포함</span>
      </button>
    </section>
  )
}
