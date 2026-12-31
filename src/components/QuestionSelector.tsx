import React, { useMemo, useState } from 'react'
import { ArrowLeft, ChevronRight, Search, X } from 'lucide-react'
import { ALL_QUESTIONS, CATEGORIES } from '../data/questions'
import type { Category, CategoryId, SubCategory, TarotQuestion } from '../types/tarot'
import { CategoryIcon } from './CategoryIcon'

/* Page 1: Big Category Selection (12 Categories + Instant Search across 122 Questions) */
interface CategorySelectScreenProps {
  onSelectCategory: (id: CategoryId) => void
  onSelectQuestionDirect: (q: TarotQuestion) => void
}

export const CategorySelectScreen: React.FC<CategorySelectScreenProps> = ({
  onSelectCategory,
  onSelectQuestionDirect,
}) => {
  const [query, setQuery] = useState('')

  const matchedQuestions = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    return ALL_QUESTIONS.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.slots.some((s) => s.label.toLowerCase().includes(q))
    ).slice(0, 12)
  }, [query])

  return (
    <div>
      <div className="page-head">
        <span className="step-badge">1단계 · 12개 주제 · {ALL_QUESTIONS.length}개 고민</span>
        <h1 className="page-title">어떤 고민을 비춰볼까요?</h1>
      </div>

      {/* Minimal Quick Search */}
      <div style={{ position: 'relative', marginBottom: 14 }}>
        <Search
          size={15}
          style={{
            position: 'absolute',
            left: 13,
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--text-muted)',
          }}
        />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="고민 검색 (예: 재회, 이직, 시험, 투자, 이사...)"
          style={{
            width: '100%',
            padding: '10px 36px 10px 36px',
            borderRadius: 13,
            background: 'rgba(16, 20, 38, 0.85)',
            border: '1px solid rgba(232, 196, 122, 0.22)',
            fontSize: '16px',
            outline: 'none',
          }}
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="검색어 지우기"
            style={{
              position: 'absolute',
              right: 10,
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--text-muted)',
              padding: 4,
            }}
          >
            <X size={15} />
          </button>
        )}
      </div>

      {query.trim() ? (
        <div className="choice-stack">
          {matchedQuestions.length === 0 ? (
            <div className="glass-panel" style={{ padding: '26px 16px', textAlign: 'center', fontSize: '0.86rem', color: 'var(--text-muted)' }}>
              일치하는 질문이 없습니다. 아래 주제에서 직접 골라보세요.
            </div>
          ) : (
            matchedQuestions.map((q) => (
              <button
                key={q.id}
                type="button"
                className="question-card"
                onClick={() => onSelectQuestionDirect(q)}
              >
                <div className="question-top">
                  <div className="question-title">{q.title}</div>
                  <span className={`card-count-badge c${q.cardCount}`}>{q.cardCount}장</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                  <div className="slot-preview-row">
                    {q.slots.map((slot, idx) => (
                      <span key={slot.index} className="slot-chip">
                        {idx + 1}. {slot.shortLabel}
                      </span>
                    ))}
                  </div>
                  <ChevronRight size={17} color="#E8C47A" style={{ flexShrink: 0 }} />
                </div>
              </button>
            ))
          )}
        </div>
      ) : (
        <div className="category-grid-clean">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className="category-tile"
              style={{ '--cat-accent': cat.accent } as React.CSSProperties}
              onClick={() => onSelectCategory(cat.id)}
            >
              <div className="cat-icon-box">
                <CategoryIcon name={cat.iconName} size={20} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="cat-tile-title">{cat.shortTitle}</div>
                <div className="cat-tile-tag">{cat.shortTag}</div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

/* Page 2: Sub-Category Selection */
interface SubCategorySelectScreenProps {
  category: Category
  onSelectSubCategory: (subId: string) => void
  onBack: () => void
}

export const SubCategorySelectScreen: React.FC<SubCategorySelectScreenProps> = ({
  category,
  onSelectSubCategory,
  onBack,
}) => {
  return (
    <div>
      <div className="page-nav-bar">
        <button type="button" className="nav-back-btn" onClick={onBack}>
          <ArrowLeft size={15} />
          <span>큰 주제</span>
        </button>
      </div>

      <div className="page-head">
        <span className="step-badge" style={{ borderColor: category.accent, color: category.accent }}>
          2단계 · {category.shortTitle}
        </span>
        <h1 className="page-title">세부 주제를 골라주세요</h1>
      </div>

      <div className="choice-stack">
        {category.subCategories.map((sub) => (
          <button
            key={sub.id}
            type="button"
            className="choice-card"
            onClick={() => onSelectSubCategory(sub.id)}
          >
            <div style={{ minWidth: 0 }}>
              <div className="serif-title" style={{ fontSize: '1.06rem' }}>
                {sub.title}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 4 }}>
                {sub.questions.length}개 질문
              </div>
            </div>
            <ChevronRight size={19} color="#E8C47A" style={{ flexShrink: 0 }} />
          </button>
        ))}
      </div>
    </div>
  )
}

/* Page 3: Specific Question Selection */
interface QuestionSelectScreenProps {
  category: Category
  subCategory: SubCategory
  onSelectQuestion: (q: TarotQuestion) => void
  onBack: () => void
}

export const QuestionSelectScreen: React.FC<QuestionSelectScreenProps> = ({
  category,
  subCategory,
  onSelectQuestion,
  onBack,
}) => {
  return (
    <div>
      <div className="page-nav-bar">
        <button type="button" className="nav-back-btn" onClick={onBack}>
          <ArrowLeft size={15} />
          <span>{category.shortTitle}</span>
        </button>
      </div>

      <div className="page-head">
        <span className="step-badge" style={{ borderColor: category.accent, color: category.accent }}>
          3단계 · {subCategory.title}
        </span>
        <h1 className="page-title">질문을 골라주세요</h1>
      </div>

      <div className="choice-stack">
        {subCategory.questions.map((q) => (
          <button
            key={q.id}
            type="button"
            className="question-card"
            onClick={() => onSelectQuestion(q)}
          >
            <div className="question-top">
              <div className="question-title">{q.title}</div>
              <span className={`card-count-badge c${q.cardCount}`}>
                {q.cardCount}장
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
              <div className="slot-preview-row">
                {q.slots.map((slot, idx) => (
                  <span key={slot.index} className="slot-chip">
                    {idx + 1}. {slot.shortLabel}
                  </span>
                ))}
              </div>
              <ChevronRight size={17} color="#E8C47A" style={{ flexShrink: 0 }} />
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
