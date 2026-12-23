import React, { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, RefreshCw, Sparkles } from 'lucide-react'
import type { TarotQuestion } from '../types/tarot'
import { TarotCardBack } from './TarotCardArtwork'

interface ShuffleScreenProps {
  question: TarotQuestion
  userNote: string
  allowReversed: boolean
  onToggleReversed: () => void
  onShuffleAction: () => void
  onProceedToPick: () => void
  onBack: () => void
}

export const ShuffleScreen: React.FC<ShuffleScreenProps> = ({
  question,
  userNote,
  allowReversed,
  onToggleReversed,
  onShuffleAction,
  onProceedToPick,
  onBack,
}) => {
  const [isShuffling, setIsShuffling] = useState(true)
  const [shuffleCount, setShuffleCount] = useState(1)

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsShuffling(false)
    }, 1000)
    return () => window.clearTimeout(timer)
  }, [])

  const triggerShuffle = () => {
    setIsShuffling(true)
    setShuffleCount((c) => c + 1)
    onShuffleAction()
    window.setTimeout(() => {
      setIsShuffling(false)
    }, 850)
  }

  return (
    <div>
      <div className="page-nav-bar">
        <button type="button" className="nav-back-btn" onClick={onBack}>
          <ArrowLeft size={15} />
          <span>이전</span>
        </button>

        <button
          type="button"
          className={`toggle-chip ${allowReversed ? 'on' : ''}`}
          onClick={onToggleReversed}
        >
          <span className="toggle-switch" />
          <span>역방향</span>
        </button>
      </div>

      <section className="glass-panel shuffle-stage">
        <span className="step-badge" style={{ marginBottom: 2 }}>
          78장 셔플 · {shuffleCount}회
        </span>

        <h1 className="serif-title" style={{ fontSize: '1.22rem' }}>
          질문을 떠올리며 카드를 섞어주세요
        </h1>

        <div style={{ fontSize: '0.84rem', color: 'var(--gold-bright)', fontWeight: 600 }}>
          {question.title}
        </div>

        {userNote.trim() && (
          <div
            style={{
              width: '100%',
              padding: '8px 12px',
              borderRadius: 10,
              background: 'rgba(232, 196, 122, 0.08)',
              border: '1px solid rgba(232, 196, 122, 0.22)',
              fontSize: '0.8rem',
              color: 'var(--text-secondary)',
            }}
          >
            “{userNote.trim()}”
          </div>
        )}

        <div className={`shuffle-deck-arena ${isShuffling ? 'shuffling' : ''}`}>
          {[0, 1, 2, 3, 4].map((idx) => (
            <div
              key={idx}
              className="shuffle-card-layer"
              style={{
                transform: isShuffling
                  ? undefined
                  : `translate(${(idx - 2) * 2.5}px, ${(idx - 2) * -1.8}px) rotate(${(idx - 2) * 1.4}deg)`,
                zIndex: idx + 1,
              }}
            >
              <TarotCardBack />
            </div>
          ))}
        </div>

        <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
          {isShuffling ? '카드를 섞고 있습니다...' : `카드를 펼쳐 ${question.cardCount}장을 골라주세요`}
        </div>
      </section>

      <div className="sticky-action-bar">
        <button
          type="button"
          className="btn-secondary"
          style={{ flex: '0 0 auto', padding: '12px 15px' }}
          onClick={triggerShuffle}
          disabled={isShuffling}
        >
          <RefreshCw size={15} />
          <span>더 섞기</span>
        </button>

        <button
          type="button"
          className="btn-primary"
          style={{ flex: 1 }}
          onClick={onProceedToPick}
          disabled={isShuffling}
        >
          <Sparkles size={16} />
          <span>{question.cardCount}장 뽑으러 가기</span>
          <ArrowRight size={15} />
        </button>
      </div>
    </div>
  )
}
