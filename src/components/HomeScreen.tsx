import React from 'react'
import { ArrowRight, ChevronRight, Sparkles, Star } from 'lucide-react'
import { CATEGORIES } from '../data/questions'
import { TAROT_DECK } from '../data/deck'
import type { CategoryId, SavedReading } from '../types/tarot'
import { TarotCardFace } from './TarotCardArtwork'
import { CategoryIcon } from './CategoryIcon'
import { formatReadingDate } from '../utils/storage'

interface HomeScreenProps {
  allowReversed: boolean
  onToggleReversed: () => void
  onStartSelect: (categoryId?: CategoryId) => void
  onQuickDaily: () => void
  onOpenEncyclopedia: () => void
  recentReadings: SavedReading[]
  onOpenSavedReading: (entry: SavedReading) => void
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  allowReversed,
  onToggleReversed,
  onStartSelect,
  onQuickDaily,
  recentReadings,
  onOpenSavedReading,
}) => {
  const starCard = TAROT_DECK[17]
  const sunCard = TAROT_DECK[19]
  const moonCard = TAROT_DECK[18]

  return (
    <div>
      {/* Mobile-First Hero Card */}
      <section className="glass-panel home-hero">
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

        <div className="eyebrow">
          <Sparkles size={12} />
          <span>78장 정통 덱 · 365만+ 조합 해석</span>
        </div>

        <h1 className="serif-title home-title">
          오늘의 고민을 조용히 꺼내 놓으면
          <br />
          78장의 카드가 답을 비춥니다
        </h1>

        <p className="home-desc">
          질문을 고르면 꼭 맞는 <strong>1~3장 스프레드</strong>를 안내하고,
          정·역방향과 카드 조합까지 깊이 풀어드립니다.
        </p>

        <div className="home-cta-stack">
          <button
            type="button"
            className="btn-primary"
            style={{ width: '100%' }}
            onClick={() => onStartSelect()}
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
            <Star size={16} color="#E6C278" />
            <span>오늘의 운세 1장 바로 뽑기</span>
          </button>
        </div>

        <div className="atelier-meta-bar">
          <button
            type="button"
            className={`toggle-chip ${allowReversed ? 'on' : ''}`}
            onClick={onToggleReversed}
            aria-pressed={allowReversed}
          >
            <span className="toggle-switch" />
            <span>역방향 카드 {allowReversed ? '포함' : '제외'}</span>
          </button>
          <span>✦ 100% 프라이빗 · 무료</span>
        </div>
      </section>

      {/* 7 Categories Mobile 2-Column Grid */}
      <div className="section-head">
        <div>
          <h2 className="section-title">어떤 고민을 비춰볼까요?</h2>
          <div className="section-sub">주제를 탭하면 세부 질문과 카드 수가 안내돼요</div>
        </div>
      </div>

      <div className="category-grid-mobile">
        {CATEGORIES.map((cat, idx) => {
          const totalQuestions = cat.subCategories.reduce(
            (sum, sub) => sum + sub.questions.length,
            0
          )
          const isLastOdd = idx === CATEGORIES.length - 1 && CATEGORIES.length % 2 === 1
          return (
            <button
              key={cat.id}
              type="button"
              className={`category-card ${isLastOdd ? 'span-full' : ''}`}
              style={
                {
                  '--cat-accent': cat.accent,
                  '--cat-glow': cat.glowColor,
                } as React.CSSProperties
              }
              onClick={() => onStartSelect(cat.id)}
            >
              <div className="cat-icon-box">
                <CategoryIcon name={cat.iconName} size={18} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="cat-title">{cat.shortTitle}</div>
                <div className="cat-sub">{cat.subtitle}</div>
                <div className="cat-count">
                  <span>
                    {cat.subCategories.length}개 주제 · {totalQuestions}질문
                  </span>
                  <ChevronRight size={13} />
                </div>
              </div>
            </button>
          )
        })}
      </div>

      {/* Recent Saved Readings */}
      {recentReadings.length > 0 && (
        <section style={{ marginTop: 22 }}>
          <div className="section-head" style={{ marginTop: 0 }}>
            <div>
              <h2 className="section-title">최근 열어본 리딩</h2>
              <div className="section-sub">내 기기에만 저장된 타로 기록</div>
            </div>
          </div>

          <div className="question-list">
            {recentReadings.slice(0, 2).map((entry) => (
              <button
                key={entry.id}
                type="button"
                className="question-item"
                style={{ padding: '13px 14px', gap: 4 }}
                onClick={() => onOpenSavedReading(entry)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--gold)' }}>
                  <span>{entry.categoryTitle}</span>
                  <span style={{ color: 'var(--text-muted)' }}>{formatReadingDate(entry.timestamp)}</span>
                </div>
                <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: '0.93rem' }}>
                  {entry.questionTitle}
                </div>
                {entry.userNote && (
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    “{entry.userNote}”
                  </div>
                )}
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
