import React, { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, RefreshCw, Sparkles } from 'lucide-react'
import type { TarotQuestion } from '../types/tarot'
import type { LangCode } from '../i18n/lang'
import { UI_DICT } from '../i18n/ui'
import { TarotCardBack } from './TarotCardArtwork'

interface ShuffleScreenProps {
  lang: LangCode
  question: TarotQuestion
  userNote: string
  allowReversed: boolean
  onToggleReversed: () => void
  onShuffleAction: () => void
  onProceedToPick: () => void
  onBack: () => void
}

export const ShuffleScreen: React.FC<ShuffleScreenProps> = ({
  lang,
  question,
  userNote,
  allowReversed,
  onToggleReversed,
  onShuffleAction,
  onProceedToPick,
  onBack,
}) => {
  const ui = UI_DICT[lang]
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
          <span>{ui.btnBack}</span>
        </button>

        <button
          type="button"
          className={`toggle-chip ${allowReversed ? 'on' : ''}`}
          onClick={onToggleReversed}
        >
          <span className="toggle-switch" />
          <span>{ui.reversedShort}</span>
        </button>
      </div>

      <section className="glass-panel shuffle-stage">
        <span className="step-badge" style={{ marginBottom: 2 }}>
          {ui.shuffleBadge(shuffleCount)}
        </span>

        <h1 className="serif-title" style={{ fontSize: '1.18rem' }}>
          {ui.shuffleTitle}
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
          {isShuffling ? ui.shuffleBusy : ui.shuffleReady(question.cardCount)}
        </div>
      </section>

      <div className="sticky-action-bar">
        <button
          type="button"
          className="btn-secondary"
          style={{ flex: '0 0 auto', padding: '12px 14px' }}
          onClick={triggerShuffle}
          disabled={isShuffling}
        >
          <RefreshCw size={15} style={{ flexShrink: 0 }} />
          <span>{ui.btnShuffleMore}</span>
        </button>

        <button
          type="button"
          className="btn-primary"
          style={{ flex: 1 }}
          onClick={onProceedToPick}
          disabled={isShuffling}
        >
          <Sparkles size={16} style={{ flexShrink: 0 }} />
          <span>{ui.btnGoPick(question.cardCount)}</span>
          <ArrowRight size={15} style={{ flexShrink: 0 }} />
        </button>
      </div>
    </div>
  )
}
