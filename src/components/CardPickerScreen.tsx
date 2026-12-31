import React, { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, RotateCcw, Sparkles } from 'lucide-react'
import type { DrawnCard, TarotCard, TarotQuestion } from '../types/tarot'
import type { LangCode } from '../i18n/lang'
import { getCardDisplayName, getLocalizedCardContent } from '../i18n/cardsI18n'
import { UI_DICT } from '../i18n/ui'
import { TarotCardBack, TarotCardFace } from './TarotCardArtwork'

export interface DealtDeckCard {
  card: TarotCard
  isReversed: boolean
  deckIndex: number
}

interface CardPickerScreenProps {
  lang: LangCode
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
  lang,
  question,
  dealtDeck,
  pickedCards,
  pickedDeckIndices,
  onPickCard,
  onResetPicks,
  onViewResult,
  onBackToShuffle,
}) => {
  const ui = UI_DICT[lang]
  const [previewCard, setPreviewCard] = useState<DrawnCard | null>(null)
  const scrollRef = useRef<HTMLDivElement | null>(null)

  const requiredCount = question.cardCount
  const remaining = requiredCount - pickedCards.length
  const isComplete = remaining <= 0
  const nextSlot = question.slots[pickedCards.length]

  const scrollDeckTo = (ratio: number) => {
    const el = scrollRef.current
    if (!el) return
    const maxScroll = el.scrollWidth - el.clientWidth
    el.scrollTo({ left: maxScroll * ratio, behavior: 'smooth' })
  }

  return (
    <div className="picker-wrap">
      <div className="page-nav-bar" style={{ marginBottom: 2 }}>
        <button type="button" className="nav-back-btn" onClick={onBackToShuffle}>
          <ArrowLeft size={15} />
          <span>{ui.btnReshuffle}</span>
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
            <span>{ui.btnReset}</span>
          </button>
        )}
      </div>

      {/* Concise Status Header */}
      <section className="glass-panel picker-banner">
        <div style={{ minWidth: 0 }}>
          <h1 className="serif-title" style={{ fontSize: '1.06rem' }}>
            {isComplete ? ui.pickerDoneTitle(requiredCount) : ui.pickerNeedTitle(remaining)}
          </h1>
          <div style={{ marginTop: 3, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
            {isComplete
              ? ui.pickerDoneSub
              : ui.pickerNextSlot(nextSlot.index + 1, nextSlot.shortLabel)}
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

      {/* ABOVE: Full 78-Card Interactive Selection Deck */}
      <section className="glass-panel deck-spread-panel">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 6px', gap: 6, flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
            {isComplete ? ui.deckCompleteText : ui.deckSwipeHint(dealtDeck.length)}
          </span>

          {!isComplete && (
            <div style={{ display: 'flex', gap: 4 }}>
              {[
                { label: ui.deckJumpStart, ratio: 0 },
                { label: ui.deckJumpMid, ratio: 0.5 },
                { label: ui.deckJumpEnd, ratio: 1 },
              ].map((pos) => (
                <button
                  key={pos.label}
                  type="button"
                  onClick={() => scrollDeckTo(pos.ratio)}
                  style={{
                    fontSize: '0.68rem',
                    padding: '3px 8px',
                    borderRadius: 999,
                    background: 'rgba(255, 255, 255, 0.06)',
                    border: '1px solid rgba(232, 196, 122, 0.24)',
                    color: 'var(--gold-bright)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {pos.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="deck-fan-scroll" ref={scrollRef}>
          <div className="deck-fan-track">
            {dealtDeck.map((dealt, i) => {
              const isPicked = pickedDeckIndices.includes(dealt.deckIndex)
              return (
                <button
                  key={dealt.deckIndex}
                  type="button"
                  disabled={isComplete || isPicked}
                  className={`deck-card-btn ${isPicked ? 'picked' : ''}`}
                  style={{
                    marginLeft: i === 0 ? 0 : -46,
                    zIndex: i + 1,
                  }}
                  onClick={() => onPickCard(dealt)}
                  aria-label={`#${i + 1}`}
                >
                  <TarotCardBack compact />
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* BELOW: Persistent Selected Cards Tray */}
      <section className="glass-panel selected-tray">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.78rem', gap: 8 }}>
          <span style={{ fontWeight: 700, color: 'var(--gold-bright)' }}>{ui.selectedTrayTitle}</span>
          {pickedCards.length > 0 && (
            <span style={{ fontSize: '0.71rem', color: 'var(--text-muted)' }}>{ui.tapForKeywords}</span>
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
                    <TarotCardFace card={picked.card} isReversed={picked.isReversed} lang={lang} />
                  </div>
                ) : (
                  <div className={`empty-slot-frame ${isNext ? 'next-target' : ''}`}>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', opacity: 0.8 }}>
                      {idx + 1}
                    </span>
                    <span style={{ fontSize: '0.68rem', lineHeight: 1.25 }}>
                      {isNext ? ui.slotPickWord : slot.shortLabel}
                    </span>
                  </div>
                )}

                {picked && (
                  <div style={{ textAlign: 'center', fontSize: '0.74rem', lineHeight: 1.3, width: '100%' }}>
                    <div style={{ fontWeight: 700, wordBreak: 'break-word' }}>
                      {getCardDisplayName(picked.card, lang)}
                    </div>
                    <div style={{ fontSize: '0.67rem', color: picked.isReversed ? 'var(--rose)' : 'var(--mint)' }}>
                      {picked.isReversed ? ui.reversed : ui.upright}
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
                {getCardDisplayName(previewCard.card, lang)} ({previewCard.isReversed ? ui.reversedShortTag : ui.uprightShort})
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                {getLocalizedCardContent(previewCard.card, previewCard.isReversed, question.categoryId, lang)
                  .keywords.map((k) => `#${k}`)
                  .join(' ')}
              </div>
            </div>
            <button
              type="button"
              className="nav-back-btn"
              style={{ height: 30, padding: '0 10px', fontSize: '0.74rem', flexShrink: 0 }}
              onClick={() => setPreviewCard(null)}
            >
              {ui.btnClose}
            </button>
          </div>
        )}
      </section>

      <div className="sticky-action-bar">
        <button
          type="button"
          className="btn-primary"
          style={{ width: '100%' }}
          disabled={!isComplete}
          onClick={onViewResult}
        >
          <Sparkles size={17} style={{ flexShrink: 0 }} />
          <span>{isComplete ? ui.btnViewReading : ui.btnNeedMoreCards(remaining)}</span>
          {isComplete && <ArrowRight size={16} style={{ flexShrink: 0 }} />}
        </button>
      </div>
    </div>
  )
}
