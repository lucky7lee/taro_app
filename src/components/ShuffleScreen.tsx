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
    }, 1050)
    return () => window.clearTimeout(timer)
  }, [])

  const triggerShuffle = () => {
    setIsShuffling(true)
    setShuffleCount((c) => c + 1)
    onShuffleAction()
    window.setTimeout(() => {
      setIsShuffling(false)
    }, 900)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <button type="button" className="btn-ghost" onClick={onBack}>
          <ArrowLeft size={16} />
          <span>이전</span>
        </button>

        <button
          type="button"
          className={`toggle-chip ${allowReversed ? 'on' : ''}`}
          onClick={onToggleReversed}
        >
          <span className="toggle-switch" />
          <span>역방향 {allowReversed ? '포함' : '제외'}</span>
        </button>
      </div>

      <section className="glass-panel shuffle-stage">
        <div className="eyebrow">
          <Sparkles size={12} />
          <span>78장 덱 셔플 · {shuffleCount}회 섞음</span>
        </div>

        <h2 className="serif-title" style={{ fontSize: '1.22rem' }}>
          질문을 마음속으로 되뇌며
          <br />
          카드를 섞어 주세요
        </h2>

        <p style={{ margin: '8px 0 0', fontSize: '0.82rem', color: 'var(--gold-bright)', fontWeight: 600 }}>
          {question.title}
        </p>

        {userNote.trim() && (
          <div
            style={{
              margin: '10px auto 0',
              padding: '8px 12px',
              borderRadius: 10,
              background: 'rgba(230, 194, 120, 0.08)',
              border: '1px solid rgba(230, 194, 120, 0.22)',
              fontSize: '0.78rem',
              color: 'var(--text-secondary)',
            }}
          >
            “{userNote.trim()}”
          </div>
        )}

        {/* Animated Card Stack */}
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

        <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--gold)' }}>
          {isShuffling
            ? '78장의 카드가 질문에 공명하며 섞이고 있습니다...'
            : `준비가 되셨다면 카드를 펼쳐 ${question.cardCount}장을 골라주세요.`}
        </p>
      </section>

      {/* Thumb-Zone Sticky Action Bar */}
      <div className="sticky-action-bar">
        <button
          type="button"
          className="btn-secondary"
          style={{ flex: '0 0 auto', padding: '12px 14px', fontSize: '0.85rem' }}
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
          <span>카드 펼치고 {question.cardCount}장 뽑기</span>
          <ArrowRight size={15} />
        </button>
      </div>
    </div>
  )
}
