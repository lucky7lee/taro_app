import React, { useMemo } from 'react'
import { ArrowLeft, ChevronRight, Layers, Sparkles } from 'lucide-react'
import { CATEGORIES } from '../data/questions'
import type { CategoryId, TarotQuestion } from '../types/tarot'
import { CategoryIcon } from './CategoryIcon'

interface QuestionSelectorProps {
  selectedCategoryId: CategoryId
  selectedSubId: string
  onSelectCategory: (id: CategoryId) => void
  onSelectSubCategory: (subId: string) => void
  onSelectQuestion: (q: TarotQuestion) => void
  onBackHome: () => void
}

export const QuestionSelector: React.FC<QuestionSelectorProps> = ({
  selectedCategoryId,
  selectedSubId,
  onSelectCategory,
  onSelectSubCategory,
  onSelectQuestion,
  onBackHome,
}) => {
  const activeCategory = useMemo(
    () => CATEGORIES.find((c) => c.id === selectedCategoryId) ?? CATEGORIES[0],
    [selectedCategoryId]
  )

  const activeSub = useMemo(
    () =>
      activeCategory.subCategories.find((s) => s.id === selectedSubId) ??
      activeCategory.subCategories[0],
    [activeCategory, selectedSubId]
  )

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <button type="button" className="btn-ghost" onClick={onBackHome}>
          <ArrowLeft size={16} />
          <span>홈으로</span>
        </button>
        <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
          대주제 › 중주제 › 질문
        </span>
      </div>

      {/* Step 1: Horizontally Swipeable Mobile Category Chips */}
      <section>
        <div className="eyebrow">
          <Sparkles size={12} />
          <span>1. 큰 주제 선택 (좌우 스크롤)</span>
        </div>

        <div className="h-scroll-strip" role="tablist" aria-label="타로 대주제">
          {CATEGORIES.map((cat) => {
            const isSelected = cat.id === activeCategory.id
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`cat-chip-btn ${isSelected ? 'selected' : ''}`}
                style={{ '--cat-accent': cat.accent } as React.CSSProperties}
                onClick={() => onSelectCategory(cat.id)}
              >
                <span style={{ color: cat.accent, display: 'inline-flex' }}>
                  <CategoryIcon name={cat.iconName} size={15} />
                </span>
                <span>{cat.shortTitle}</span>
              </button>
            )
          })}
        </div>
      </section>

      {/* Step 2 & 3 Combined Glass Panel for Mobile Ergonomics */}
      <section className="glass-panel" style={{ padding: '16px 14px' }}>
        <div className="eyebrow" style={{ color: activeCategory.accent }}>
          <Layers size={12} />
          <span>2. {activeCategory.title}</span>
        </div>

        <div className="h-scroll-strip" role="tablist" aria-label="세부 주제" style={{ marginBottom: 8 }}>
          {activeCategory.subCategories.map((sub) => {
            const isActive = sub.id === activeSub.id
            return (
              <button
                key={sub.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`sub-pill ${isActive ? 'active' : ''}`}
                onClick={() => onSelectSubCategory(sub.id)}
              >
                {sub.title}
              </button>
            )
          })}
        </div>

        <p style={{ margin: '0 0 14px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
          {activeSub.description}
        </p>

        <div className="eyebrow" style={{ marginBottom: 8 }}>
          <span>3. 질문을 탭하면 필요한 카드 수가 안내돼요</span>
        </div>

        <div className="question-list">
          {activeSub.questions.map((q) => (
            <button
              key={q.id}
              type="button"
              className="question-item"
              onClick={() => onSelectQuestion(q)}
            >
              <div className="question-top">
                <div className="question-title">{q.title}</div>
                <span className={`card-count-badge c${q.cardCount}`}>
                  {q.cardCount}장
                </span>
              </div>

              <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                {q.subtitle}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6, marginTop: 2 }}>
                <div className="slot-preview-row">
                  {q.slots.map((slot, idx) => (
                    <span key={slot.index} className="slot-chip">
                      {idx + 1}.{slot.shortLabel}
                    </span>
                  ))}
                </div>
                <ChevronRight size={15} color="#E6C278" style={{ flexShrink: 0 }} />
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}
