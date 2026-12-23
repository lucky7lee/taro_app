import React from 'react'
import { ArrowLeft, ArrowRight, Feather, Lock, Sparkles } from 'lucide-react'
import type { Category, SubCategory, TarotQuestion } from '../types/tarot'

interface PersonalNoteScreenProps {
  category: Category
  subCategory: SubCategory
  question: TarotQuestion
  userNote: string
  onChangeNote: (value: string) => void
  onBack: () => void
  onProceed: () => void
}

const MAX_LEN = 180

export const PersonalNoteScreen: React.FC<PersonalNoteScreenProps> = ({
  category,
  subCategory,
  question,
  userNote,
  onChangeNote,
  onBack,
  onProceed,
}) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div>
        <button type="button" className="btn-ghost" onClick={onBack}>
          <ArrowLeft size={16} />
          <span>질문 다시 고르기</span>
        </button>
      </div>

      <section className="glass-panel note-panel">
        <div className="eyebrow" style={{ color: category.accent }}>
          <Sparkles size={12} />
          <span>
            {category.shortTitle} › {subCategory.title}
          </span>
        </div>

        <h2 className="serif-title" style={{ fontSize: '1.18rem' }}>
          {question.title}
        </h2>
        <p style={{ margin: '6px 0 0', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
          {question.subtitle}
        </p>

        {/* Card count & spread slots */}
        <div className="spread-guide-box">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
            <div style={{ fontWeight: 700, fontSize: '0.86rem', color: 'var(--gold-bright)' }}>
              ✦ 총 {question.cardCount}장의 카드를 뽑습니다
            </div>
            <span className={`card-count-badge c${question.cardCount}`}>
              {question.cardCount}장 스프레드
            </span>
          </div>

          <div className="spread-slot-stack">
            {question.slots.map((slot, idx) => (
              <div key={slot.index} className="spread-slot-item">
                <div style={{ fontSize: '0.73rem', color: 'var(--gold)', fontWeight: 600 }}>
                  {idx + 1}번째 · {slot.label}
                </div>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                  {slot.description}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Optional personal note */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
          <label
            htmlFor="tarot-personal-note"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '0.88rem',
              fontWeight: 600,
              color: 'var(--text-primary)',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Feather size={14} color="#E6C278" />
              추가로 하고 싶은 이야기
              <span style={{ color: 'var(--text-muted)', fontWeight: 400, fontSize: '0.76rem' }}>
                (선택)
              </span>
            </span>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              {userNote.length}/{MAX_LEN}
            </span>
          </label>

          <textarea
            id="tarot-personal-note"
            className="note-textarea"
            maxLength={MAX_LEN}
            value={userNote}
            onChange={(e) => onChangeNote(e.target.value)}
            placeholder={question.notePlaceholder}
          />

          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: 5,
              fontSize: '0.72rem',
              color: 'var(--text-muted)',
              lineHeight: 1.48,
            }}
          >
            <Lock size={12} style={{ flexShrink: 0, marginTop: 3, color: 'var(--gold-dim)' }} />
            <span>
              적어주신 이야기는 서버로 전송되지 않고 기기 안에만 머물며,
              마음을 모아 카드에 집중하기 위한 개인화 공간입니다.
            </span>
          </div>
        </div>
      </section>

      {/* Fixed Thumb-Zone Sticky Action Bar */}
      <div className="sticky-action-bar">
        <button
          type="button"
          className="btn-secondary"
          style={{ flex: '0 0 auto', padding: '12px 14px', fontSize: '0.84rem' }}
          onClick={() => {
            onChangeNote('')
            onProceed()
          }}
        >
          건너뛰기
        </button>

        <button type="button" className="btn-primary" style={{ flex: 1 }} onClick={onProceed}>
          <Sparkles size={16} />
          <span>{userNote.trim() ? '이야기 담아 카드 섞기' : '마음 모아 카드 섞기'}</span>
          <ArrowRight size={15} />
        </button>
      </div>
    </div>
  )
}
