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
import { ELEMENT_META } from '../data/deck'
import type { FullReadingResult } from '../utils/readingEngine'
import { buildShareText, downloadReadingShareImage } from '../utils/shareCard'
import { TarotCardFace } from './TarotCardArtwork'

interface ResultScreenProps {
  reading: FullReadingResult
  userNote: string
  onGoHome: () => void
  onDrawAnother: () => void
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  reading,
  userNote,
  onGoHome,
  onDrawAnother,
}) => {
  const [selectedTab, setSelectedTab] = useState<number | 'all'>(0)
  const [shareModalOpen, setShareModalOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  const elementInfo = ELEMENT_META[reading.dominantElement]
  const shareText = buildShareText(reading, userNote)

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
          title: `별빛 타로 · ${reading.question.title}`,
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
        <h1 className="serif-title" style={{ fontSize: '1.22rem' }}>
          {reading.question.title}
        </h1>

        {userNote.trim() && (
          <div className="user-note-quote">
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.73rem', color: 'var(--gold)', fontWeight: 600, marginBottom: 3 }}>
              <Quote size={12} />
              <span>나의 이야기</span>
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
                <TarotCardFace card={drawn.card} isReversed={drawn.isReversed} />
              </div>
              <div style={{ textAlign: 'center', fontSize: '0.77rem', lineHeight: 1.3 }}>
                <div style={{ fontWeight: 700 }}>{drawn.card.nameKo}</div>
                <div style={{ fontSize: '0.68rem', color: drawn.isReversed ? 'var(--rose)' : 'var(--mint)' }}>
                  {drawn.isReversed ? '역방향' : '정방향'}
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
          <h2 className="serif-title" style={{ fontSize: '1.06rem', marginTop: 10 }}>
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
            <span>선택지 비교</span>
          </div>
          <h2 className="serif-title" style={{ fontSize: '1.05rem', marginBottom: 10 }}>
            {reading.optionComparison.title}
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 12 }}>
            <div style={{ padding: 11, borderRadius: 11, background: 'rgba(10, 12, 24, 0.55)', border: reading.optionComparison.winner === 'A' ? '1px solid var(--gold)' : '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', fontWeight: 600 }}>
                <span>{reading.optionComparison.optionALabel}</span>
                <span style={{ color: 'var(--gold-bright)' }}>{reading.optionComparison.optionAScore}점</span>
              </div>
              <div className="meter-track">
                <div className="meter-fill" style={{ width: `${reading.optionComparison.optionAScore}%` }} />
              </div>
            </div>

            <div style={{ padding: 11, borderRadius: 11, background: 'rgba(10, 12, 24, 0.55)', border: reading.optionComparison.winner === 'B' ? '1px solid var(--gold)' : '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', fontWeight: 600 }}>
                <span>{reading.optionComparison.optionBLabel}</span>
                <span style={{ color: 'var(--gold-bright)' }}>{reading.optionComparison.optionBScore}점</span>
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
          ✦ 총평
        </div>
        <h2 className="serif-title" style={{ fontSize: '1.12rem', marginBottom: 8 }}>
          {reading.overallTitle}
        </h2>
        <p style={{ margin: '0 0 14px', fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.72 }}>
          {reading.overallSummary}
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 8,
            paddingTop: 12,
            borderTop: '1px solid var(--border-subtle)',
          }}
        >
          <div style={{ padding: '8px', borderRadius: 10, background: 'rgba(255,255,255,0.04)', textAlign: 'center' }}>
            <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>조화 지수</div>
            <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--gold-bright)', marginTop: 2 }}>
              {reading.overallScore}점
            </div>
          </div>

          <div style={{ padding: '8px', borderRadius: 10, background: 'rgba(255,255,255,0.04)', textAlign: 'center' }}>
            <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>중심 원소</div>
            <div style={{ fontSize: '0.86rem', fontWeight: 700, color: elementInfo.color, marginTop: 2 }}>
              {elementInfo.symbol} {elementInfo.labelKo.split(' ')[0]}
            </div>
          </div>

          <div style={{ padding: '8px 6px', borderRadius: 10, background: 'rgba(255,255,255,0.04)', textAlign: 'center' }}>
            <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>행운 컬러</div>
            <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 4, fontSize: '0.73rem', fontWeight: 600, marginTop: 3, maxWidth: '100%' }}>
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
              <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 88 }}>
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
            aria-label="카드별 해석 선택"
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
              전체
            </button>
          </div>
        )}

        {visibleReadings.map((pos) => {
          const cardObj = reading.drawnCards[pos.slotIndex].card
          return (
            <article key={`${cardObj.id}-${pos.slotIndex}`} className="glass-panel reading-detail-card">
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
                <div>
                  <span className="slot-position-tag">
                    {pos.slotIndex + 1}번째 · {pos.slotLabel}
                  </span>
                  <h3 className="serif-title" style={{ fontSize: '1.12rem', marginTop: 7 }}>
                    {pos.cardNameKo}
                  </h3>
                </div>

                <span
                  className={`verdict-badge ${pos.isReversed ? 'no' : 'yes'}`}
                  style={{ fontSize: '0.72rem', padding: '3px 10px' }}
                >
                  {pos.isReversed ? '역방향' : '정방향'}
                </span>
              </div>

              <div className="keyword-row">
                {pos.keywords.map((kw) => (
                  <span key={kw} className="keyword-chip">
                    #{kw}
                  </span>
                ))}
              </div>

              <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-primary)', lineHeight: 1.74 }}>
                {pos.categoryInsight}
              </p>

              <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.66 }}>
                {pos.essence}
              </p>

              <div className="advice-callout">
                <strong style={{ color: '#b4f0cd' }}>조언 · </strong>
                {pos.advice}
              </div>
            </article>
          )
        })}
      </section>

      {/* Authentic Tarot Timing Forecast, 4-Element Balance & Astrology */}
      <section className="glass-panel" style={{ padding: '18px 16px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 6 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.82rem', fontWeight: 700, color: 'var(--gold-bright)' }}>
              <Clock size={14} />
              <span>예상 흐름 시기</span>
            </div>
            <span className="slot-chip" style={{ color: 'var(--gold-bright)', border: '1px solid rgba(232,196,122,0.34)' }}>
              {reading.timingForecast.paceLabel}
            </span>
          </div>
          <div className="serif-title" style={{ fontSize: '1rem', marginBottom: 4 }}>
            {reading.timingForecast.windowLabel}
          </div>
          <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
            {reading.timingForecast.detail}
          </p>
        </div>

        {/* 4-Element Energy Balance */}
        <div style={{ paddingTop: 12, borderTop: '1px solid var(--border-subtle)' }}>
          <div style={{ fontSize: '0.78rem', color: 'var(--gold)', fontWeight: 700, marginBottom: 8 }}>
            ✦ 4원소 에너지 분포 & 균형 보완
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6, marginBottom: 10 }}>
            {reading.elementBalance.map((el) => (
              <div
                key={el.element}
                style={{
                  padding: '7px 4px',
                  borderRadius: 10,
                  background: 'rgba(255,255,255,0.04)',
                  border: el.count > 0 ? `1px solid ${el.color}55` : '1px solid rgba(255,255,255,0.06)',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '0.72rem', color: el.color, fontWeight: 700 }}>
                  {el.symbol} {el.label}
                </div>
                <div style={{ fontSize: '0.82rem', fontWeight: 700, marginTop: 2 }}>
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
            ✦ 점성학 행성 공명 · {reading.astrologyInsight.title}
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
            <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>행운의 숫자</div>
            <div style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--gold-bright)', marginTop: 2 }}>
              {reading.luckyNumber}
            </div>
          </div>
          <div style={{ padding: '8px 10px', borderRadius: 10, background: 'rgba(255,255,255,0.04)', textAlign: 'center' }}>
            <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>행운의 방위</div>
            <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-primary)', marginTop: 3 }}>
              {reading.luckyDirection}
            </div>
          </div>
        </div>
      </section>

      {/* Shadow Card (Bottom of the 78-card Deck — Authentic Tarot Master Reading!) */}
      {reading.shadowCardInsight && (
        <section className="glass-panel" style={{ padding: '18px 16px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.78rem', fontWeight: 700, color: '#D3B2FA', marginBottom: 10 }}>
            <Eye size={14} />
            <span>덱 바닥의 숨은 카드 (무의식 배경)</span>
          </div>

          <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
            <div style={{ width: 82, flexShrink: 0 }}>
              <TarotCardFace
                card={reading.shadowCardInsight.card}
                isReversed={reading.shadowCardInsight.isReversed}
              />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="serif-title" style={{ fontSize: '0.96rem', color: 'var(--gold-bright)', marginBottom: 5 }}>
                {reading.shadowCardInsight.headline}
              </div>
              <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                {reading.shadowCardInsight.message}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Multi-Card Synergy Insights (All Real Tarot Patterns!) */}
      {reading.synergies.length > 0 && (
        <section style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ fontSize: '0.9rem', fontWeight: 700, fontFamily: 'var(--font-serif)', paddingLeft: 2 }}>
            카드 조합 & 정통 시너지 분석
          </div>
          <div className="synergy-stack">
            {reading.synergies.map((syn, idx) => (
              <div key={idx} className="synergy-card">
                <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--gold)' }}>
                  ✦ {syn.tag}
                </span>
                <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: '0.96rem' }}>
                  {syn.title}
                </div>
                <p style={{ margin: '2px 0 0', fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.64 }}>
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
            추천 행동 ·{' '}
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
            주의할 태도 ·{' '}
          </strong>
          {reading.dontGuide}
        </div>
      </section>

      {/* Affirmation */}
      <section className="affirmation-banner">
        <div style={{ fontSize: '0.72rem', color: 'var(--gold)', fontWeight: 700, marginBottom: 6 }}>
          ✦ 오늘의 확언 ✦
        </div>
        <p className="serif-title" style={{ fontSize: '1.04rem', color: 'var(--gold-bright)' }}>
          “{reading.affirmation}”
        </p>
      </section>

      {/* Final 3-Button Action Bar */}
      <section className="result-action-dock" aria-label="리딩 완료 메뉴">
        <button type="button" className="btn-primary" style={{ width: '100%' }} onClick={onDrawAnother}>
          <RefreshCw size={17} />
          <span>다른 고민 뽑기</span>
        </button>

        <div className="result-action-secondary-row">
          <button type="button" className="btn-secondary" onClick={onGoHome}>
            <Home size={16} />
            <span>메뉴로 가기</span>
          </button>

          <button
            type="button"
            className="btn-secondary"
            style={{ borderColor: 'var(--border-gold)', color: 'var(--gold-bright)' }}
            onClick={() => setShareModalOpen(true)}
          >
            <Share2 size={16} />
            <span>결과 공유하기</span>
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
            aria-label="타로 결과 공유"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sheet-handle" />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <h3 className="serif-title" style={{ fontSize: '1.1rem' }}>
                결과 공유하기
              </h3>
              <button
                type="button"
                className="icon-circle-btn"
                style={{ width: 32, height: 32 }}
                onClick={() => setShareModalOpen(false)}
                aria-label="닫기"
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
                <span>{copied ? '복사되었습니다!' : '텍스트 복사하기'}</span>
              </button>

              <button
                type="button"
                className="btn-secondary"
                style={{ width: '100%' }}
                onClick={() => downloadReadingShareImage(reading, userNote)}
              >
                <Download size={16} />
                <span>결과 이미지 저장 (PNG)</span>
              </button>

              {typeof navigator !== 'undefined' && typeof navigator.share === 'function' && (
                <button type="button" className="btn-secondary" style={{ width: '100%' }} onClick={handleNativeShare}>
                  <Share2 size={16} />
                  <span>바로 공유하기</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
