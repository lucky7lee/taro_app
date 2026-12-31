import React, { useMemo, useState } from 'react'
import { ArrowLeft, ChevronRight, Search, X } from 'lucide-react'
import type { Category, CategoryId, SubCategory, TarotQuestion } from '../types/tarot'
import type { LangCode } from '../i18n/lang'
import { getLocalizedAllQuestions, getLocalizedCategories } from '../i18n/questionsI18n'
import { UI_DICT } from '../i18n/ui'
import { CategoryIcon } from './CategoryIcon'

/* Page 1: Big Category Selection (12 Categories + Instant Search across 122 Questions) */
interface CategorySelectScreenProps {
  lang: LangCode
  onSelectCategory: (id: CategoryId) => void
  onSelectQuestionDirect: (q: TarotQuestion) => void
}

export const CategorySelectScreen: React.FC<CategorySelectScreenProps> = ({
  lang,
  onSelectCategory,
  onSelectQuestionDirect,
}) => {
  const ui = UI_DICT[lang]
  const [query, setQuery] = useState('')

  const categories = useMemo(() => getLocalizedCategories(lang), [lang])
  const allQuestions = useMemo(() => getLocalizedAllQuestions(lang), [lang])

  const matchedQuestions = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    return allQuestions
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.slots.some((s) => s.label.toLowerCase().includes(q))
      )
      .slice(0, 12)
  }, [query, allQuestions])

  return (
    <div>
      <div className="page-head">
        <span className="step-badge">{ui.step1Badge(categories.length, allQuestions.length)}</span>
        <h1 className="page-title">{ui.step1Title}</h1>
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
          placeholder={ui.searchPlaceholder}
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
            aria-label={ui.clearSearchAria}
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
              {ui.searchEmpty}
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
                  <span className={`card-count-badge c${q.cardCount}`}>
                    {ui.cardCountBadge(q.cardCount)}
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
            ))
          )}
        </div>
      ) : (
        <div className="category-grid-clean">
          {categories.map((cat) => (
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
  lang: LangCode
  category: Category
  onSelectSubCategory: (subId: string) => void
  onBack: () => void
}

export const SubCategorySelectScreen: React.FC<SubCategorySelectScreenProps> = ({
  lang,
  category,
  onSelectSubCategory,
  onBack,
}) => {
  const ui = UI_DICT[lang]
  return (
    <div>
      <div className="page-nav-bar">
        <button type="button" className="nav-back-btn" onClick={onBack}>
          <ArrowLeft size={15} />
          <span>{ui.backToCategories}</span>
        </button>
      </div>

      <div className="page-head">
        <span className="step-badge" style={{ borderColor: category.accent, color: category.accent }}>
          {ui.step2Badge(category.shortTitle)}
        </span>
        <h1 className="page-title">{ui.step2Title}</h1>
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
              <div className="serif-title" style={{ fontSize: '1.04rem' }}>
                {sub.title}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 4 }}>
                {ui.questionCountLabel(sub.questions.length)}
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
  lang: LangCode
  category: Category
  subCategory: SubCategory
  onSelectQuestion: (q: TarotQuestion) => void
  onBack: () => void
}

export const QuestionSelectScreen: React.FC<QuestionSelectScreenProps> = ({
  lang,
  category,
  subCategory,
  onSelectQuestion,
  onBack,
}) => {
  const ui = UI_DICT[lang]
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
          {ui.step3Badge(subCategory.title)}
        </span>
        <h1 className="page-title">{ui.step3Title}</h1>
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
                {ui.cardCountBadge(q.cardCount)}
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
