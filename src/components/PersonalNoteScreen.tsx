import React from 'react'
import { ArrowLeft, ArrowRight, Feather, Lock, Sparkles } from 'lucide-react'
import type { TarotQuestion } from '../types/tarot'

interface PersonalNoteScreenProps {
  question: TarotQuestion
  userNote: string
  onChangeNote: (value: string) => void
  onBack: () => void
  onProceed: () => void
}

const MAX_LEN = 180

export const PersonalNoteScreen: React.FC<PersonalNoteScreenProps> = ({
  question,
  userNote,
  onChangeNote,
  onBack,
  onProceed,
}) => {
  return (
    <div>
      <div className="page-nav-bar">
        <button type="button" className="nav-back-btn" onClick={onBack}>
          <ArrowLeft size={15} />
          <span>질문 선택</span>
        </button>
        <span className={`card-count-badge c${question.cardCount}`}>
          총 {question.cardCount}장 뽑기
        </span>
      </div>

      <section className="glass-panel note-panel">
        <div>
          <h1 className="serif-title" style={{ fontSize: '1.18rem' }}>
            {question.title}
          </h1>
          <div className="slot-preview-row" style={{ marginTop: 10 }}>
            {question.slots.map((slot, idx) => (
              <span key={slot.index} className="slot-chip">
                {idx + 1}. {slot.shortLabel}
              </span>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <label
            htmlFor="tarot-personal-note"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '0.88rem',
              fontWeight: 600,
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Feather size={14} color="#E8C47A" />
              추가로 하고 싶은 이야기 <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>(선택)</span>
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

          <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.73rem', color: 'var(--text-muted)' }}>
            <Lock size={12} color="#B4924E" />
            <span>서버로 전송되지 않고 기기 안에만 머뭅니다.</span>
          </div>
        </div>
      </section>

      <div className="sticky-action-bar">
        <button
          type="button"
          className="btn-secondary"
          style={{ flex: '0 0 auto', padding: '12px 16px' }}
          onClick={() => {
            onChangeNote('')
            onProceed()
          }}
        >
          건너뛰기
        </button>

        <button type="button" className="btn-primary" style={{ flex: 1 }} onClick={onProceed}>
          <Sparkles size={16} />
          <span>카드 섞기</span>
          <ArrowRight size={15} />
        </button>
      </div>
    </div>
  )
}
