import React, { useState } from 'react'
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw, Sparkles } from 'lucide-react'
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
      {/* Compact Header Controls */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <button type="button" className="btn-ghost" onClick={onBackToShuffle}>
          <ArrowLeft size={16} />
          <span>다시 섞기</span>
        </button>

        {pickedCards.length > 0 && (
          <button
            type="button"
            className="btn-ghost"
            onClick={() => {
              setPreviewCard(null)
              onResetPicks()
            }}
          >
            <RotateCcw size={14} />
            <span>다시 고르기</span>
          </button>
        )}
      </div>

      {/* Clear Mobile Instruction Banner */}
      <section className="glass-panel picker-banner">
        <div style={{ minWidth: 0 }}>
          <div className="eyebrow" style={{ marginBottom: 3 }}>
            <Sparkles size={12} />
            <span>{question.spreadName}</span>
          </div>
          <h2 className="serif-title" style={{ fontSize: '1.05rem' }}>
            {isComplete
              ? `${requiredCount}장의 카드 선택 완료!`
              : `끌리는 카드 ${remaining}장을 골라주세요`}
          </h2>
          <p style={{ margin: '3px 0 0', fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
            {isComplete
              ? '선택한 카드를 확인한 뒤 아래 버튼으로 해석을 열어보세요.'
              : `다음 자리: ${nextSlot.index + 1}. ${nextSlot.label}`}
          </p>
        </div>

        <div
          style={{
            flexShrink: 0,
            padding: '7px 12px',
            borderRadius: 12,
            background: isComplete ? 'rgba(123, 199, 157, 0.16)' : 'rgba(230, 194, 120, 0.12)',
            border: `1px solid ${isComplete ? 'rgba(123, 199, 157, 0.5)' : 'rgba(230, 194, 120, 0.4)'}`,
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>선택</div>
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.05rem',
              fontWeight: 700,
              color: isComplete ? '#a6e3be' : 'var(--gold-bright)',
            }}
          >
            {pickedCards.length}/{requiredCount}
          </div>
        </div>
      </section>

      {/* PERSISTENT SELECTED CARDS TRAY — Fits 1~3 cards in ONE clean mobile row! */}
      <section className="glass-panel selected-tray">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--gold-bright)', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <CheckCircle2 size={14} />
            <span>내가 선택한 카드</span>
          </div>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
            {pickedCards.length > 0 ? '카드 탭 시 키워드 미리보기' : '해석 전까지 계속 표시돼요'}
          </span>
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
                    title={`${picked.card.nameKo} 미리보기`}
                  >
                    <TarotCardFace card={picked.card} isReversed={picked.isReversed} />
                  </div>
                ) : (
                  <div className={`empty-slot-frame ${isNext ? 'next-target' : ''}`}>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', opacity: 0.75 }}>
                      {idx + 1}
                    </span>
                    <span style={{ fontSize: '0.68rem', lineHeight: 1.3 }}>
                      {isNext ? '카드 선택' : slot.shortLabel}
                    </span>
                  </div>
                )}

                {picked && (
                  <div style={{ textAlign: 'center', fontSize: '0.74rem', lineHeight: 1.3 }}>
                    <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                      {picked.card.nameKo}
                    </div>
                    <div style={{ fontSize: '0.67rem', color: picked.isReversed ? 'var(--rose)' : 'var(--mint)' }}>
                      {picked.isReversed ? '역방향' : '정방향'}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Keyword quick peek */}
        {previewCard && (
          <div
            style={{
              marginTop: 12,
              padding: '10px 12px',
              borderRadius: 11,
              background: 'rgba(10, 12, 24, 0.78)',
              border: '1px solid rgba(230, 194, 120, 0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8,
            }}
          >
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--gold-bright)' }}>
                [{previewCard.slot.shortLabel}] {previewCard.card.nameKo} ({previewCard.isReversed ? '역' : '정'})
              </div>
              <div style={{ fontSize: '0.73rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                {(previewCard.isReversed ? previewCard.card.reversed : previewCard.card.upright).keywords
                  .map((k) => `#${k}`)
                  .join(' ')}
              </div>
            </div>
            <button
              type="button"
              className="btn-ghost"
              style={{ fontSize: '0.74rem', padding: '4px 8px' }}
              onClick={() => setPreviewCard(null)}
            >
              닫기
            </button>
          </div>
        )}
      </section>

      {/* Mobile Touch-Swipeable Card Deck */}
      <section className="glass-panel deck-spread-panel">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 6px', fontSize: '0.74rem' }}>
          <span style={{ color: 'var(--text-secondary)' }}>
            {isComplete ? '선택 완료 · 아래 버튼으로 해석을 보세요' : '← 좌우로 밀어 카드를 탭하세요 →'}
          </span>
          <span style={{ color: 'var(--text-muted)' }}>78장 덱</span>
        </div>

        <div className="deck-fan-scroll">
          <div className="deck-fan-track">
            {dealtDeck.map((dealt, i) => {
              const isPicked = pickedDeckIndices.includes(dealt.deckIndex)
              const mid = (dealtDeck.length - 1) / 2
              const offset = i - mid
              const rotate = offset * 0.9
              const liftY = Math.abs(offset) * Math.abs(offset) * 0.14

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
                  aria-label={`${i + 1}번째 타로 카드 선택`}
                >
                  <TarotCardBack compact />
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Fixed Thumb-Zone CTA */}
      <div className="sticky-action-bar">
        <button
          type="button"
          className="btn-primary"
          style={{ width: '100%' }}
          disabled={!isComplete}
          onClick={onViewResult}
        >
          <Sparkles size={17} />
          <span>
            {isComplete
              ? `선택한 ${requiredCount}장 최종 해석 보기`
              : `${remaining}장 더 선택하면 해석이 열립니다`}
          </span>
          {isComplete && <ArrowRight size={16} />}
        </button>
      </div>
    </div>
  )
}
