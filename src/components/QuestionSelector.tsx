import React from 'react'
import { ArrowLeft, ChevronRight } from 'lucide-react'
import { CATEGORIES } from '../data/questions'
import type { Category, CategoryId, SubCategory, TarotQuestion } from '../types/tarot'
import { CategoryIcon } from './CategoryIcon'

const SHORT_TAGS: Record<CategoryId, string> = {
  daily: '하루 · 주간 흐름',
  love: '속마음 · 인연',
  relationship: '소통 · 관계',
  money: '재물 · 소비',
  career: '이직 · 시험',
  choice: 'Yes / No · 선택',
  healing: '위로 · 마음 회복',
}

/* Page 1: Big Category Selection */
interface CategorySelectScreenProps {
  onSelectCategory: (id: CategoryId) => void
}

export const CategorySelectScreen: React.FC<CategorySelectScreenProps> = ({
  onSelectCategory,
}) => {
  return (
    <div>
      <div className="page-head">
        <span className="step-badge">1단계 · 큰 주제</span>
        <h1 className="page-title">어떤 고민을 비춰볼까요?</h1>
      </div>

      <div className="category-grid-clean">
        {CATEGORIES.map((cat, idx) => {
          const isLastOdd = idx === CATEGORIES.length - 1 && CATEGORIES.length % 2 === 1
          return (
            <button
              key={cat.id}
              type="button"
              className={`category-tile ${isLastOdd ? 'span-full' : ''}`}
              style={{ '--cat-accent': cat.accent } as React.CSSProperties}
              onClick={() => onSelectCategory(cat.id)}
            >
              <div className="cat-icon-box">
                <CategoryIcon name={cat.iconName} size={20} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="cat-tile-title">{cat.shortTitle}</div>
                <div className="cat-tile-tag">{SHORT_TAGS[cat.id]}</div>
              </div>
              {isLastOdd && <ChevronRight size={18} color="rgba(232,196,122,0.75)" />}
            </button>
          )
        })}
      </div>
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
