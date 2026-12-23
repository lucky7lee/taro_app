import React, { useState } from 'react'
import {
  Check,
  Compass,
  Copy,
  Download,
  Home,
  Layers,
  Quote,
  RefreshCw,
  Share2,
  Sparkles,
  X,
} from 'lucide-react'
import { ELEMENT_META, SUIT_META } from '../data/deck'
import type { FullReadingResult } from '../utils/readingEngine'
import { buildShareText, downloadReadingShareImage } from '../utils/shareCard'
import { TarotCardFace } from './TarotCardArtwork'

interface ResultScreenProps {
  reading: FullReadingResult
  categoryTitle: string
  subCategoryTitle: string
  userNote: string
  onGoHome: () => void
  onDrawAnother: () => void
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  reading,
  categoryTitle,
  subCategoryTitle,
  userNote,
  onGoHome,
  onDrawAnother,
}) => {
  const [activeCardIdx, setActiveCardIdx] = useState(0)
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
          title: `별빛 타로 리딩 · ${reading.question.title}`,
          text: shareText,
        })
        return
      } catch {
        // User cancelled or unsupported
      }
    }
    setShareModalOpen(true)
  }

  const scrollToDetail = (idx: number) => {
    setActiveCardIdx(idx)
    const el = document.getElementById(`card-detail-${idx}`)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  const getVerdictClass = (verdict: string) => {
    if (verdict === 'strong_yes' || verdict === 'soft_yes') return 'yes'
    if (verdict === 'neutral') return 'neutral'
    return 'no'
  }

  return (
    <div className="result-wrap">
      {/* Hero Summary & Drawn Cards Row */}
      <section className="glass-panel result-hero">
        <div className="eyebrow">
          <Sparkles size={12} />
          <span>
            {categoryTitle} › {subCategoryTitle}
          </span>
        </div>

        <h1 className="serif-title" style={{ fontSize: '1.24rem' }}>
          {reading.question.title}
        </h1>

        <div style={{ marginTop: 5, fontSize: '0.71rem', color: 'var(--text-muted)' }}>
          {reading.combinationCountLabel}
        </div>

        {/* User Personal Note */}
        {userNote.trim() && (
          <div className="user-note-quote">
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.72rem', color: 'var(--gold)', fontWeight: 600, marginBottom: 3 }}>
              <Quote size={12} />
              <span>당신이 카드에 건넨 이야기</span>
            </div>
            <div style={{ fontSize: '0.84rem', color: 'var(--text-primary)', lineHeight: 1.52 }}>
              “{userNote.trim()}”
            </div>
          </div>
        )}

        {/* Drawn Cards in Clean 1/2/3 Mobile Grid */}
        <div className={`selected-slots-grid cols-${reading.drawnCards.length}`} style={{ marginTop: 16 }}>
          {reading.drawnCards.map((drawn, idx) => (
            <div key={`${drawn.card.id}-${idx}`} className="spread-slot-card">
              <span className="slot-position-tag">
                {idx + 1}. {drawn.slot.shortLabel}
              </span>
              <div
                className={`result-card-frame ${activeCardIdx === idx ? 'active' : ''}`}
                onClick={() => scrollToDetail(idx)}
                title="탭하여 상세 해석 보기"
              >
                <TarotCardFace card={drawn.card} isReversed={drawn.isReversed} />
              </div>
              <div style={{ textAlign: 'center', fontSize: '0.75rem', lineHeight: 1.3 }}>
                <div style={{ fontWeight: 700 }}>{drawn.card.nameKo}</div>
                <div style={{ fontSize: '0.67rem', color: drawn.isReversed ? 'var(--rose)' : 'var(--mint)' }}>
                  {drawn.isReversed ? '역방향' : '정방향'} · {SUIT_META[drawn.card.suit].elementKo.split(' ')[0]}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Optional Yes / No Oracle Verdict */}
      {reading.yesNoSummary && (
        <section className="oracle-box">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
            <span className={`verdict-badge ${getVerdictClass(reading.yesNoSummary.verdict)}`}>
              <Compass size={13} />
              <span>{reading.yesNoSummary.badgeLabel}</span>
            </span>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.86rem', color: 'var(--gold-bright)', fontWeight: 600 }}>
              긍정 지수 {reading.yesNoSummary.score}%
            </span>
          </div>
          <h2 className="serif-title" style={{ fontSize: '1.05rem', marginTop: 10 }}>
            {reading.yesNoSummary.title}
          </h2>
          <p style={{ margin: '6px 0 0', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
            {reading.yesNoSummary.description}
          </p>
          <div className="meter-track">
            <div className="meter-fill" style={{ width: `${reading.yesNoSummary.score}%` }} />
          </div>
        </section>
      )}

      {/* Optional A vs B Option Comparison */}
      {reading.optionComparison && (
        <section className="oracle-box">
          <div className="eyebrow" style={{ marginBottom: 4 }}>
            <Layers size={12} />
            <span>선택지 에너지 비교</span>
          </div>
          <h2 className="serif-title" style={{ fontSize: '1.05rem', marginBottom: 10 }}>
            {reading.optionComparison.title}
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 12 }}>
            <div style={{ padding: 11, borderRadius: 11, background: 'rgba(10, 12, 24, 0.55)', border: reading.optionComparison.winner === 'A' ? '1px solid var(--gold)' : '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 600 }}>
                <span>{reading.optionComparison.optionALabel}</span>
                <span style={{ color: 'var(--gold-bright)' }}>{reading.optionComparison.optionAScore}점</span>
              </div>
              <div className="meter-track">
                <div className="meter-fill" style={{ width: `${reading.optionComparison.optionAScore}%` }} />
              </div>
            </div>

            <div style={{ padding: 11, borderRadius: 11, background: 'rgba(10, 12, 24, 0.55)', border: reading.optionComparison.winner === 'B' ? '1px solid var(--gold)' : '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 600 }}>
                <span>{reading.optionComparison.optionBLabel}</span>
                <span style={{ color: 'var(--gold-bright)' }}>{reading.optionComparison.optionBScore}점</span>
              </div>
              <div className="meter-track">
                <div className="meter-fill" style={{ width: `${reading.optionComparison.optionBScore}%` }} />
              </div>
            </div>
          </div>

          <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
            {reading.optionComparison.explanation}
          </p>
        </section>
      )}

      {/* Overall Summary */}
      <section className="glass-panel" style={{ padding: '18px 16px' }}>
        <div className="eyebrow">
          <Sparkles size={12} />
          <span>전체 흐름 총평</span>
        </div>
        <h2 className="serif-title" style={{ fontSize: '1.12rem', marginBottom: 8 }}>
          {reading.overallTitle}
        </h2>
        <p style={{ margin: '0 0 14px', fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.72 }}>
          {reading.overallSummary}
        </p>

        {/* 3 Compact Mobile Metrics */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 7,
            paddingTop: 12,
            borderTop: '1px solid var(--border-subtle)',
          }}
        >
          <div style={{ padding: '8px 9px', borderRadius: 10, background: 'rgba(255,255,255,0.03)', textAlign: 'center' }}>
            <div style={{ fontSize: '0.67rem', color: 'var(--text-muted)' }}>조화 지수</div>
            <div style={{ fontSize: '0.94rem', fontWeight: 700, color: 'var(--gold-bright)', marginTop: 2 }}>
              {reading.overallScore}점
            </div>
          </div>

          <div style={{ padding: '8px 9px', borderRadius: 10, background: 'rgba(255,255,255,0.03)', textAlign: 'center' }}>
            <div style={{ fontSize: '0.67rem', color: 'var(--text-muted)' }}>중심 원소</div>
            <div style={{ fontSize: '0.82rem', fontWeight: 600, color: elementInfo.color, marginTop: 3 }}>
              {elementInfo.symbol} {elementInfo.labelKo.split(' ')[0]}
            </div>
          </div>

          <div style={{ padding: '8px 9px', borderRadius: 10, background: 'rgba(255,255,255,0.03)', textAlign: 'center' }}>
            <div style={{ fontSize: '0.67rem', color: 'var(--text-muted)' }}>행운 컬러</div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: '0.76rem', fontWeight: 600, marginTop: 3 }}>
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  background: reading.luckyColor.hex,
                  border: '1px solid rgba(255,255,255,0.45)',
                  flexShrink: 0,
                }}
              />
              <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 74 }}>
                {reading.luckyColor.name}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Per-Card Detailed Readings */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
        <div className="section-head" style={{ margin: '4px 0 0' }}>
          <h2 className="section-title">카드별 심층 해석 ({reading.positionReadings.length}장)</h2>
        </div>

        {reading.positionReadings.map((pos, idx) => {
          const cardObj = reading.drawnCards[idx].card
          return (
            <article
              key={`${cardObj.id}-${idx}`}
              id={`card-detail-${idx}`}
              className="glass-panel reading-detail-card"
              style={{
                borderColor: activeCardIdx === idx ? 'var(--border-gold)' : 'var(--border-subtle)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
                <div>
                  <span className="slot-position-tag">
                    {idx + 1}번째 · {pos.slotLabel}
                  </span>
                  <h3 className="serif-title" style={{ fontSize: '1.08rem', marginTop: 6 }}>
                    {pos.cardNameKo}{' '}
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.76rem', color: 'var(--text-muted)', fontWeight: 400 }}>
                      {pos.cardNameEn}
                    </span>
                  </h3>
                </div>

                <span
                  className={`verdict-badge ${pos.isReversed ? 'no' : 'yes'}`}
                  style={{ fontSize: '0.7rem', padding: '3px 9px', flexShrink: 0 }}
                >
                  {pos.isReversed ? '역방향 ↺' : '정방향 ✦'}
                </span>
              </div>

              <div className="keyword-row">
                {pos.keywords.map((kw) => (
                  <span key={kw} className="keyword-chip">
                    #{kw}
                  </span>
                ))}
              </div>

              <div style={{ fontSize: '0.85rem', color: 'var(--gold-bright)', fontWeight: 600 }}>
                {pos.roleLead}
              </div>

              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-primary)', lineHeight: 1.72 }}>
                {pos.categoryInsight}
              </p>

              <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                <strong style={{ color: 'var(--text-primary)' }}>카드 본질 · </strong>
                {pos.essence}
              </p>

              <div className="advice-callout">
                <strong style={{ color: '#a6e3be' }}>실천 조언 · </strong>
                {pos.advice}
              </div>
            </article>
          )
        })}
      </div>

      {/* Multi-Card Synergy Insights */}
      {reading.synergies.length > 0 && (
        <section>
          <div className="section-head" style={{ marginTop: 4 }}>
            <div>
              <h2 className="section-title">카드 조합 & 시너지 분석</h2>
              <div className="section-sub">원소 · 정역 흐름 · 아르카나 비중 · 수비학 종합</div>
            </div>
          </div>

          <div className="synergy-stack">
            {reading.synergies.map((syn, idx) => (
              <div key={idx} className="synergy-card">
                <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--gold)' }}>
                  ✦ {syn.tag}
                </span>
                <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)' }}>
                  {syn.title}
                </div>
                <p style={{ margin: '2px 0 0', fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.62 }}>
                  {syn.body}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Action Steps */}
      <section className="glass-panel" style={{ padding: '18px 16px' }}>
        <div className="eyebrow">
          <Sparkles size={12} />
          <span>오늘 바로 실천할 가이드</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
          {reading.actionSteps.map((stepText, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                gap: 9,
                alignItems: 'flex-start',
                fontSize: '0.84rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.58,
              }}
            >
              <span
                style={{
                  flexShrink: 0,
                  width: 20,
                  height: 20,
                  borderRadius: '50%',
                  background: 'rgba(230, 194, 120, 0.16)',
                  border: '1px solid rgba(230, 194, 120, 0.45)',
                  color: 'var(--gold-bright)',
                  display: 'grid',
                  placeItems: 'center',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  marginTop: 2,
                }}
              >
                {i + 1}
              </span>
              <span>{stepText}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Affirmation */}
      <section className="affirmation-banner">
        <div style={{ fontSize: '0.7rem', color: 'var(--gold)', letterSpacing: '0.12em', marginBottom: 6 }}>
          ✦ TODAY&apos;S AFFIRMATION · 오늘의 확언 ✦
        </div>
        <p className="serif-title" style={{ fontSize: '1.02rem', color: 'var(--gold-bright)' }}>
          “{reading.affirmation}”
        </p>
      </section>

      {/* REQUIRED FINAL 3-BUTTON ACTION DOCK (Mobile Thumb-First!) */}
      <section className="result-action-dock" aria-label="리딩 완료 후 이동 메뉴">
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

      {/* Mobile Bottom Sheet Share Modal */}
      {shareModalOpen && (
        <div className="modal-backdrop" onClick={() => setShareModalOpen(false)}>
          <div
            className="modal-card"
            role="dialog"
            aria-modal="true"
            aria-label="타로 리딩 결과 공유하기"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sheet-handle" />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <h3 className="serif-title" style={{ fontSize: '1.1rem' }}>
                타로 리딩 결과 공유하기
              </h3>
              <button type="button" className="btn-ghost" onClick={() => setShareModalOpen(false)} aria-label="닫기">
                <X size={18} />
              </button>
            </div>

            <pre
              style={{
                whiteSpace: 'pre-wrap',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.79rem',
                lineHeight: 1.58,
                padding: 12,
                borderRadius: 12,
                background: 'rgba(8, 10, 20, 0.8)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-secondary)',
                maxHeight: 200,
                overflowY: 'auto',
                margin: '0 0 14px',
              }}
            >
              {shareText}
            </pre>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
              <button type="button" className="btn-primary" style={{ width: '100%' }} onClick={handleCopyText}>
                {copied ? <Check size={16} /> : <Copy size={16} />}
                <span>{copied ? '클립보드에 복사되었습니다!' : '결과 텍스트 복사하기'}</span>
              </button>

              <button
                type="button"
                className="btn-secondary"
                style={{ width: '100%' }}
                onClick={() => downloadReadingShareImage(reading, userNote)}
              >
                <Download size={16} />
                <span>스마트폰용 결과 카드 저장 (PNG)</span>
              </button>

              {typeof navigator !== 'undefined' && typeof navigator.share === 'function' && (
                <button type="button" className="btn-secondary" style={{ width: '100%' }} onClick={handleNativeShare}>
                  <Share2 size={16} />
                  <span>카카오톡 · 메시지로 바로 공유</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
