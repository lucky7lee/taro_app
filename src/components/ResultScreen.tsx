import React, { useState } from 'react'
import {
  Check,
  Clock,
  Compass,
  Copy,
  Download,
  Eye,
  Home,
  Layers,
  Quote,
  RefreshCw,
  Share2,
  ShieldAlert,
  Sparkles,
  X,
} from 'lucide-react'
import type { LangCode } from '../i18n/lang'
import { getCardDisplayName, getLocalizedElementMeta } from '../i18n/cardsI18n'
import { UI_DICT } from '../i18n/ui'
import type { FullReadingResult } from '../utils/readingEngine'
import { buildShareText, downloadReadingShareImage } from '../utils/shareCard'
import { TarotCardFace } from './TarotCardArtwork'

interface ResultScreenProps {
  lang: LangCode
  reading: FullReadingResult
  userNote: string
  onGoHome: () => void
  onDrawAnother: () => void
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  lang,
  reading,
  userNote,
  onGoHome,
  onDrawAnother,
}) => {
  const ui = UI_DICT[lang]
  const [selectedTab, setSelectedTab] = useState<number | 'all'>(0)
  const [shareModalOpen, setShareModalOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  const elementInfo = getLocalizedElementMeta(reading.dominantElement, lang)
  const shareText = buildShareText(reading, userNote, lang)

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(shareText)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = shareText
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    }
  }

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${ui.appName} · ${reading.question.title}`,
          text: shareText,
        })
        return
      } catch {
        // cancelled
      }
    }
    setShareModalOpen(true)
  }

  const handleCardClick = (idx: number) => {
    setSelectedTab(idx)
    const el = document.getElementById('detail-reading-section')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const getVerdictClass = (verdict: string) => {
    if (verdict === 'strong_yes' || verdict === 'soft_yes') return 'yes'
    if (verdict === 'neutral') return 'neutral'
    return 'no'
  }

  const visibleReadings =
    selectedTab === 'all'
      ? reading.positionReadings
      : [reading.positionReadings[selectedTab] ?? reading.positionReadings[0]]

  return (
    <div className="result-wrap">
      {/* Top Card Showcase */}
      <section className="glass-panel result-hero">
        <h1 className="serif-title" style={{ fontSize: '1.18rem' }}>
          {reading.question.title}
        </h1>

        {userNote.trim() && (
          <div className="user-note-quote">
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.73rem', color: 'var(--gold)', fontWeight: 600, marginBottom: 3 }}>
              <Quote size={12} />
              <span>{ui.myStoryLabel}</span>
            </div>
            <div>“{userNote.trim()}”</div>
          </div>
        )}

        <div className={`selected-slots-grid cols-${reading.drawnCards.length}`} style={{ marginTop: 16 }}>
          {reading.drawnCards.map((drawn, idx) => (
            <div key={`${drawn.card.id}-${idx}`} className="spread-slot-card">
              <span className="slot-position-tag">
                {idx + 1}. {drawn.slot.shortLabel}
              </span>
              <div
                className={`result-card-frame ${selectedTab === idx ? 'active' : ''}`}
                onClick={() => handleCardClick(idx)}
              >
                <TarotCardFace card={drawn.card} isReversed={drawn.isReversed} lang={lang} />
              </div>
              <div style={{ textAlign: 'center', fontSize: '0.74rem', lineHeight: 1.3, width: '100%' }}>
                <div style={{ fontWeight: 700, wordBreak: 'break-word' }}>
                  {getCardDisplayName(drawn.card, lang)}
                </div>
                <div style={{ fontSize: '0.67rem', color: drawn.isReversed ? 'var(--rose)' : 'var(--mint)' }}>
                  {drawn.isReversed ? ui.reversed : ui.upright}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Yes / No Verdict */}
      {reading.yesNoSummary && (
        <section className="oracle-box">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
            <span className={`verdict-badge ${getVerdictClass(reading.yesNoSummary.verdict)}`}>
              <Compass size={13} />
              <span>{reading.yesNoSummary.badgeLabel}</span>
            </span>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.9rem', color: 'var(--gold-bright)', fontWeight: 700 }}>
              {reading.yesNoSummary.score}%
            </span>
          </div>
          <h2 className="serif-title" style={{ fontSize: '1.04rem', marginTop: 10 }}>
            {reading.yesNoSummary.title}
          </h2>
          <p style={{ margin: '6px 0 0', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
            {reading.yesNoSummary.description}
          </p>
          <div className="meter-track">
            <div className="meter-fill" style={{ width: `${reading.yesNoSummary.score}%` }} />
          </div>
        </section>
      )}

      {/* A vs B Comparison */}
      {reading.optionComparison && (
        <section className="oracle-box">
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.76rem', color: 'var(--gold)', fontWeight: 700, marginBottom: 6 }}>
            <Layers size={13} />
            <span>{ui.optionCompareLabel}</span>
          </div>
          <h2 className="serif-title" style={{ fontSize: '1.03rem', marginBottom: 10 }}>
            {reading.optionComparison.title}
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 12 }}>
            <div style={{ padding: 11, borderRadius: 11, background: 'rgba(10, 12, 24, 0.55)', border: reading.optionComparison.winner === 'A' ? '1px solid var(--gold)' : '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, fontSize: '0.82rem', fontWeight: 600 }}>
                <span style={{ minWidth: 0 }}>{reading.optionComparison.optionALabel}</span>
                <span style={{ color: 'var(--gold-bright)', flexShrink: 0 }}>{ui.scoreUnit(reading.optionComparison.optionAScore)}</span>
              </div>
              <div className="meter-track">
                <div className="meter-fill" style={{ width: `${reading.optionComparison.optionAScore}%` }} />
              </div>
            </div>

            <div style={{ padding: 11, borderRadius: 11, background: 'rgba(10, 12, 24, 0.55)', border: reading.optionComparison.winner === 'B' ? '1px solid var(--gold)' : '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, fontSize: '0.82rem', fontWeight: 600 }}>
                <span style={{ minWidth: 0 }}>{reading.optionComparison.optionBLabel}</span>
                <span style={{ color: 'var(--gold-bright)', flexShrink: 0 }}>{ui.scoreUnit(reading.optionComparison.optionBScore)}</span>
              </div>
              <div className="meter-track">
                <div className="meter-fill" style={{ width: `${reading.optionComparison.optionBScore}%` }} />
              </div>
            </div>
          </div>

          <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
            {reading.optionComparison.explanation}
          </p>
        </section>
      )}

      {/* Overall Summary */}
      <section className="glass-panel" style={{ padding: '18px 16px' }}>
        <div style={{ fontSize: '0.76rem', color: 'var(--gold)', fontWeight: 700, marginBottom: 6 }}>
          {ui.overallLabel}
        </div>
        <h2 className="serif-title" style={{ fontSize: '1.1rem', marginBottom: 8 }}>
          {reading.overallTitle}
        </h2>
        <p style={{ margin: '0 0 14px', fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          {reading.overallSummary}
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: 8,
            paddingTop: 12,
            borderTop: '1px solid var(--border-subtle)',
          }}
        >
          <div style={{ padding: '8px 6px', borderRadius: 10, background: 'rgba(255,255,255,0.04)', textAlign: 'center', minWidth: 0 }}>
            <div style={{ fontSize: '0.67rem', color: 'var(--text-muted)' }}>{ui.harmonyIndex}</div>
            <div style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--gold-bright)', marginTop: 2 }}>
              {ui.scoreUnit(reading.overallScore)}
            </div>
          </div>

          <div style={{ padding: '8px 6px', borderRadius: 10, background: 'rgba(255,255,255,0.04)', textAlign: 'center', minWidth: 0 }}>
            <div style={{ fontSize: '0.67rem', color: 'var(--text-muted)' }}>{ui.mainElement}</div>
            <div style={{ fontSize: '0.84rem', fontWeight: 700, color: elementInfo.color, marginTop: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {elementInfo.symbol} {elementInfo.shortLabel}
            </div>
          </div>

          <div style={{ padding: '8px 6px', borderRadius: 10, background: 'rgba(255,255,255,0.04)', textAlign: 'center', minWidth: 0 }}>
            <div style={{ fontSize: '0.67rem', color: 'var(--text-muted)' }}>{ui.luckyColor}</div>
            <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 4, fontSize: '0.72rem', fontWeight: 600, marginTop: 3, maxWidth: '100%' }}>
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: '50%',
                  background: reading.luckyColor.hex,
                  border: '1px solid rgba(255,255,255,0.45)',
                  flexShrink: 0,
                }}
              />
              <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 82 }}>
                {reading.luckyColor.name}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Per-Card Detailed Interpretation Tabs */}
      <section id="detail-reading-section" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {reading.positionReadings.length > 1 && (
          <div
            className="card-tab-bar"
            style={{
              gridTemplateColumns: `repeat(${reading.positionReadings.length}, minmax(0, 1fr)) 54px`,
            }}
            role="tablist"
            aria-label={ui.tabAll}
          >
            {reading.positionReadings.map((pos, idx) => (
              <button
                key={pos.slotIndex}
                type="button"
                role="tab"
                aria-selected={selectedTab === idx}
                className={`card-tab-btn ${selectedTab === idx ? 'active' : ''}`}
                onClick={() => setSelectedTab(idx)}
              >
                {reading.drawnCards[idx].slot.shortLabel}
              </button>
            ))}
            <button
              type="button"
              role="tab"
              aria-selected={selectedTab === 'all'}
              className={`card-tab-btn ${selectedTab === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedTab('all')}
            >
              {ui.tabAll}
            </button>
          </div>
        )}

        {visibleReadings.map((pos) => {
          const cardObj = reading.drawnCards[pos.slotIndex].card
          return (
            <article key={`${cardObj.id}-${pos.slotIndex}`} className="glass-panel reading-detail-card">
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
                <div style={{ minWidth: 0 }}>
                  <span className="slot-position-tag">
                    {ui.slotOrdinal(pos.slotIndex + 1)} · {pos.slotLabel}
                  </span>
                  <h3 className="serif-title" style={{ fontSize: '1.1rem', marginTop: 7 }}>
                    {pos.cardName}
                  </h3>
                </div>

                <span
                  className={`verdict-badge ${pos.isReversed ? 'no' : 'yes'}`}
                  style={{ fontSize: '0.71rem', padding: '3px 10px', flexShrink: 0 }}
                >
                  {pos.isReversed ? ui.reversed : ui.upright}
                </span>
              </div>

              <div className="keyword-row">
                {pos.keywords.map((kw) => (
                  <span key={kw} className="keyword-chip">
                    #{kw}
                  </span>
                ))}
              </div>

              <p style={{ margin: 0, fontSize: '0.91rem', color: 'var(--text-primary)', lineHeight: 1.7 }}>
                {pos.categoryInsight}
              </p>

              <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.64 }}>
                {pos.essence}
              </p>

              <div className="advice-callout">
                <strong style={{ color: '#b4f0cd' }}>{ui.advicePrefix}</strong>
                {pos.advice}
              </div>
            </article>
          )
        })}
      </section>

      {/* Authentic Tarot Timing Forecast, 4-Element Balance & Astrology */}
      <section className="glass-panel" style={{ padding: '18px 16px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 6, flexWrap: 'wrap' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.82rem', fontWeight: 700, color: 'var(--gold-bright)' }}>
              <Clock size={14} />
              <span>{ui.timingTitle}</span>
            </div>
            <span className="slot-chip" style={{ color: 'var(--gold-bright)', border: '1px solid rgba(232,196,122,0.34)' }}>
              {reading.timingForecast.paceLabel}
            </span>
          </div>
          <div className="serif-title" style={{ fontSize: '0.98rem', marginBottom: 4 }}>
            {reading.timingForecast.windowLabel}
          </div>
          <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.64 }}>
            {reading.timingForecast.detail}
          </p>
        </div>

        {/* 4-Element Energy Balance */}
        <div style={{ paddingTop: 12, borderTop: '1px solid var(--border-subtle)' }}>
          <div style={{ fontSize: '0.78rem', color: 'var(--gold)', fontWeight: 700, marginBottom: 8 }}>
            {ui.elementBalanceTitle}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 6, marginBottom: 10 }}>
            {reading.elementBalance.map((el) => (
              <div
                key={el.element}
                style={{
                  padding: '7px 3px',
                  borderRadius: 10,
                  background: 'rgba(255,255,255,0.04)',
                  border: el.count > 0 ? `1px solid ${el.color}55` : '1px solid rgba(255,255,255,0.06)',
                  textAlign: 'center',
                  minWidth: 0,
                }}
              >
                <div style={{ fontSize: '0.68rem', color: el.color, fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {el.symbol} {el.label}
                </div>
                <div style={{ fontSize: '0.81rem', fontWeight: 700, marginTop: 2 }}>
                  {el.pct}%
                </div>
              </div>
            ))}
          </div>
          <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.62 }}>
            {reading.missingElementAdvice}
          </p>
        </div>

        {/* Astrology & Planetary Resonance */}
        <div style={{ paddingTop: 12, borderTop: '1px solid var(--border-subtle)' }}>
          <div style={{ fontSize: '0.78rem', color: '#C9A8F8', fontWeight: 700, marginBottom: 4 }}>
            {ui.astrologyPrefix}{reading.astrologyInsight.title}
          </div>
          <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.62 }}>
            {reading.astrologyInsight.body}
          </p>
        </div>

        {/* Lucky Number & Direction */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 8,
            paddingTop: 10,
            borderTop: '1px solid var(--border-subtle)',
          }}
        >
          <div style={{ padding: '8px 10px', borderRadius: 10, background: 'rgba(255,255,255,0.04)', textAlign: 'center' }}>
            <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>{ui.luckyNumberLabel}</div>
            <div style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--gold-bright)', marginTop: 2 }}>
              {reading.luckyNumber}
            </div>
          </div>
          <div style={{ padding: '8px 8px', borderRadius: 10, background: 'rgba(255,255,255,0.04)', textAlign: 'center', minWidth: 0 }}>
            <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>{ui.luckyDirectionLabel}</div>
            <div style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-primary)', marginTop: 3, lineHeight: 1.3 }}>
              {reading.luckyDirection}
            </div>
          </div>
        </div>
      </section>

      {/* Shadow Card */}
      {reading.shadowCardInsight && (
        <section className="glass-panel" style={{ padding: '18px 16px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.78rem', fontWeight: 700, color: '#D3B2FA', marginBottom: 10 }}>
            <Eye size={14} style={{ flexShrink: 0 }} />
            <span>{ui.shadowCardTitle}</span>
          </div>

          <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
            <div style={{ width: 82, flexShrink: 0 }}>
              <TarotCardFace
                card={reading.shadowCardInsight.card}
                isReversed={reading.shadowCardInsight.isReversed}
                lang={lang}
              />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="serif-title" style={{ fontSize: '0.94rem', color: 'var(--gold-bright)', marginBottom: 5 }}>
                {reading.shadowCardInsight.headline}
              </div>
              <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.64 }}>
                {reading.shadowCardInsight.message}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Multi-Card Synergy Insights */}
      {reading.synergies.length > 0 && (
        <section style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ fontSize: '0.9rem', fontWeight: 700, fontFamily: 'var(--font-serif)', paddingLeft: 2 }}>
            {ui.synergySectionTitle}
          </div>
          <div className="synergy-stack">
            {reading.synergies.map((syn, idx) => (
              <div key={idx} className="synergy-card">
                <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--gold)' }}>
                  ✦ {syn.tag}
                </span>
                <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: '0.95rem' }}>
                  {syn.title}
                </div>
                <p style={{ margin: '2px 0 0', fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.62 }}>
                  {syn.body}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Do & Don't Practical Advice */}
      <section className="glass-panel" style={{ padding: '18px 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div className="advice-callout">
          <strong style={{ color: '#b4f0cd' }}>
            <Sparkles size={13} style={{ verticalAlign: '-2px', marginRight: 4 }} />
            {ui.doPrefix}
          </strong>
          {reading.doGuide}
        </div>

        <div
          style={{
            padding: '12px 14px',
            borderRadius: 12,
            background: 'rgba(230, 152, 170, 0.09)',
            borderLeft: '3px solid var(--rose)',
            fontSize: '0.86rem',
            color: 'var(--text-primary)',
            lineHeight: 1.62,
          }}
        >
          <strong style={{ color: '#fac4d1' }}>
            <ShieldAlert size={13} style={{ verticalAlign: '-2px', marginRight: 4 }} />
            {ui.dontPrefix}
          </strong>
          {reading.dontGuide}
        </div>
      </section>

      {/* Affirmation */}
      <section className="affirmation-banner">
        <div style={{ fontSize: '0.72rem', color: 'var(--gold)', fontWeight: 700, marginBottom: 6 }}>
          {ui.affirmationTitle}
        </div>
        <p className="serif-title" style={{ fontSize: '1.02rem', color: 'var(--gold-bright)' }}>
          “{reading.affirmation}”
        </p>
      </section>

      {/* Final 3-Button Action Bar */}
      <section className="result-action-dock" aria-label={ui.btnAnotherWorry}>
        <button type="button" className="btn-primary" style={{ width: '100%' }} onClick={onDrawAnother}>
          <RefreshCw size={17} style={{ flexShrink: 0 }} />
          <span>{ui.btnAnotherWorry}</span>
        </button>

        <div className="result-action-secondary-row">
          <button type="button" className="btn-secondary" onClick={onGoHome}>
            <Home size={16} style={{ flexShrink: 0 }} />
            <span>{ui.btnGoMenu}</span>
          </button>

          <button
            type="button"
            className="btn-secondary"
            style={{ borderColor: 'var(--border-gold)', color: 'var(--gold-bright)' }}
            onClick={() => setShareModalOpen(true)}
          >
            <Share2 size={16} style={{ flexShrink: 0 }} />
            <span>{ui.btnShareResult}</span>
          </button>
        </div>
      </section>

      {/* Share Bottom Sheet */}
      {shareModalOpen && (
        <div className="modal-backdrop" onClick={() => setShareModalOpen(false)}>
          <div
            className="modal-card"
            role="dialog"
            aria-modal="true"
            aria-label={ui.shareModalTitle}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sheet-handle" />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <h3 className="serif-title" style={{ fontSize: '1.1rem' }}>
                {ui.shareModalTitle}
              </h3>
              <button
                type="button"
                className="icon-circle-btn"
                style={{ width: 32, height: 32 }}
                onClick={() => setShareModalOpen(false)}
                aria-label={ui.btnClose}
              >
                <X size={16} />
              </button>
            </div>

            <pre
              style={{
                whiteSpace: 'pre-wrap',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.8rem',
                lineHeight: 1.58,
                padding: 12,
                borderRadius: 12,
                background: 'rgba(8, 10, 20, 0.82)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-secondary)',
                maxHeight: 190,
                overflowY: 'auto',
                margin: '0 0 14px',
              }}
            >
              {shareText}
            </pre>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
              <button type="button" className="btn-primary" style={{ width: '100%' }} onClick={handleCopyText}>
                {copied ? <Check size={16} /> : <Copy size={16} />}
                <span>{copied ? ui.btnCopied : ui.btnCopyText}</span>
              </button>

              <button
                type="button"
                className="btn-secondary"
                style={{ width: '100%' }}
                onClick={() => downloadReadingShareImage(reading, userNote, lang)}
              >
                <Download size={16} />
                <span>{ui.btnSavePng}</span>
              </button>

              {typeof navigator !== 'undefined' && typeof navigator.share === 'function' && (
                <button type="button" className="btn-secondary" style={{ width: '100%' }} onClick={handleNativeShare}>
                  <Share2 size={16} />
                  <span>{ui.btnNativeShare}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
