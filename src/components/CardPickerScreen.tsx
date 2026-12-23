import React, { useState } from 'react'
import { ArrowLeft, ArrowRight, RotateCcw, Sparkles } from 'lucide-react'
import type { DrawnCard, TarotCard, TarotQuestion } from '../types/tarot'
import { TarotCardBack, TarotCardFace } from './TarotCardArtwork'

export interface DealtDeckCard {
  card: TarotCard
  isReversed: boolean
  deckIndex: number
}

interface CardPickerScreenProps {
  question: TarotQuestion
  dealtDeck: DealtDeckCard[]
  pickedCards: DrawnCard[]
  pickedDeckIndices: number[]
  onPickCard: (dealt: DealtDeckCard) => void
  onResetPicks: () => void
  onViewResult: () => void
  onBackToShuffle: () => void
}

export const CardPickerScreen: React.FC<CardPickerScreenProps> = ({
  question,
  dealtDeck,
  pickedCards,
  pickedDeckIndices,
  onPickCard,
  onResetPicks,
  onViewResult,
  onBackToShuffle,
}) => {
  const [previewCard, setPreviewCard] = useState<DrawnCard | null>(null)
  const requiredCount = question.cardCount
  const remaining = requiredCount - pickedCards.length
  const isComplete = remaining <= 0
  const nextSlot = question.slots[pickedCards.length]

  return (
    <div className="picker-wrap">
      <div className="page-nav-bar" style={{ marginBottom: 2 }}>
        <button type="button" className="nav-back-btn" onClick={onBackToShuffle}>
          <ArrowLeft size={15} />
          <span>다시 섞기</span>
        </button>

        {pickedCards.length > 0 && (
          <button
            type="button"
            className="nav-back-btn"
            onClick={() => {
              setPreviewCard(null)
              onResetPicks()
            }}
          >
            <RotateCcw size={14} />
            <span>초기화</span>
          </button>
        )}
      </div>

      {/* Concise Status Header */}
      <section className="glass-panel picker-banner">
        <div style={{ minWidth: 0 }}>
          <h1 className="serif-title" style={{ fontSize: '1.08rem' }}>
            {isComplete
              ? `${requiredCount}장 선택 완료`
              : `카드 ${remaining}장을 골라주세요`}
          </h1>
          <div style={{ marginTop: 3, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
            {isComplete
              ? '아래 버튼으로 해석을 확인하세요'
              : `${nextSlot.index + 1}번째 · ${nextSlot.shortLabel}`}
          </div>
        </div>

        <div
          style={{
            flexShrink: 0,
            padding: '6px 13px',
            borderRadius: 12,
            background: isComplete ? 'rgba(130, 207, 163, 0.18)' : 'rgba(232, 196, 122, 0.14)',
            border: `1px solid ${isComplete ? 'rgba(130, 207, 163, 0.55)' : 'rgba(232, 196, 122, 0.45)'}`,
            fontFamily: 'var(--font-display)',
            fontSize: '1.02rem',
            fontWeight: 700,
            color: isComplete ? '#b4f0cd' : 'var(--gold-bright)',
          }}
        >
          {pickedCards.length} / {requiredCount}
        </div>
      </section>

      {/* Persistent Selected Cards Tray */}
      <section className="glass-panel selected-tray">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.78rem' }}>
          <span style={{ fontWeight: 700, color: 'var(--gold-bright)' }}>선택한 카드</span>
          {pickedCards.length > 0 && (
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>탭하여 키워드 보기</span>
          )}
        </div>

        <div className={`selected-slots-grid cols-${requiredCount}`}>
          {question.slots.map((slot, idx) => {
            const picked = pickedCards[idx]
            const isNext = !picked && idx === pickedCards.length
            return (
              <div key={slot.index} className="spread-slot-card">
                <span className="slot-position-tag">
                  {idx + 1}. {slot.shortLabel}
                </span>

                {picked ? (
                  <div
                    className="revealed-card-wrap"
                    onClick={() => setPreviewCard(picked)}
                  >
                    <TarotCardFace card={picked.card} isReversed={picked.isReversed} />
                  </div>
                ) : (
                  <div className={`empty-slot-frame ${isNext ? 'next-target' : ''}`}>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', opacity: 0.8 }}>
                      {idx + 1}
                    </span>
                    <span style={{ fontSize: '0.7rem' }}>
                      {isNext ? '선택' : slot.shortLabel}
                    </span>
                  </div>
                )}

                {picked && (
                  <div style={{ textAlign: 'center', fontSize: '0.76rem', lineHeight: 1.3 }}>
                    <div style={{ fontWeight: 700 }}>{picked.card.nameKo}</div>
                    <div style={{ fontSize: '0.68rem', color: picked.isReversed ? 'var(--rose)' : 'var(--mint)' }}>
                      {picked.isReversed ? '역방향' : '정방향'}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {previewCard && (
          <div
            style={{
              marginTop: 12,
              padding: '10px 12px',
              borderRadius: 11,
              background: 'rgba(10, 12, 24, 0.82)',
              border: '1px solid rgba(232, 196, 122, 0.34)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8,
            }}
          >
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--gold-bright)' }}>
                {previewCard.card.nameKo} ({previewCard.isReversed ? '역' : '정'})
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                {(previewCard.isReversed ? previewCard.card.reversed : previewCard.card.upright).keywords
                  .map((k) => `#${k}`)
                  .join(' ')}
              </div>
            </div>
            <button
              type="button"
              className="nav-back-btn"
              style={{ height: 30, padding: '0 10px', fontSize: '0.74rem' }}
              onClick={() => setPreviewCard(null)}
            >
              닫기
            </button>
          </div>
        )}
      </section>

      {/* Swipeable Deck */}
      <section className="glass-panel deck-spread-panel">
        <div style={{ textAlign: 'center', fontSize: '0.76rem', color: 'var(--text-muted)' }}>
          {isComplete ? '선택이 완료되었습니다' : '← 좌우로 밀어 카드를 탭하세요 →'}
        </div>

        <div className="deck-fan-scroll">
          <div className="deck-fan-track">
            {dealtDeck.map((dealt, i) => {
              const isPicked = pickedDeckIndices.includes(dealt.deckIndex)
              const mid = (dealtDeck.length - 1) / 2
              const offset = i - mid
              const rotate = offset * 0.85
              const liftY = Math.abs(offset) * Math.abs(offset) * 0.13

              return (
                <button
                  key={dealt.deckIndex}
                  type="button"
                  disabled={isComplete || isPicked}
                  className={`deck-card-btn ${isPicked ? 'picked' : ''}`}
                  style={{
                    transform: `translateY(${liftY}px) rotate(${rotate}deg)`,
                    zIndex: i + 1,
                  }}
                  onClick={() => onPickCard(dealt)}
                  aria-label={`${i + 1}번째 카드 선택`}
                >
                  <TarotCardBack compact />
                </button>
              )
            })}
          </div>
        </div>
      </section>

      <div className="sticky-action-bar">
        <button
          type="button"
          className="btn-primary"
          style={{ width: '100%' }}
          disabled={!isComplete}
          onClick={onViewResult}
        >
          <Sparkles size={17} />
          <span>{isComplete ? '해석 보기' : `${remaining}장 더 선택해주세요`}</span>
          {isComplete && <ArrowRight size={16} />}
        </button>
      </div>
    </div>
  )
}
