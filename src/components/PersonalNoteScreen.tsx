import React from 'react'
import { ArrowLeft, ArrowRight, Feather, Lock, Sparkles } from 'lucide-react'
import type { TarotQuestion } from '../types/tarot'
import type { LangCode } from '../i18n/lang'
import { UI_DICT } from '../i18n/ui'

interface PersonalNoteScreenProps {
  lang: LangCode
  question: TarotQuestion
  userNote: string
  onChangeNote: (value: string) => void
  onBack: () => void
  onProceed: () => void
}

const MAX_LEN = 180

export const PersonalNoteScreen: React.FC<PersonalNoteScreenProps> = ({
  lang,
  question,
  userNote,
  onChangeNote,
  onBack,
  onProceed,
}) => {
  const ui = UI_DICT[lang]
  return (
    <div>
      <div className="page-nav-bar">
        <button type="button" className="nav-back-btn" onClick={onBack}>
          <ArrowLeft size={15} />
          <span>{ui.backToQuestions}</span>
        </button>
        <span className={`card-count-badge c${question.cardCount}`}>
          {ui.cardCountLong(question.cardCount)}
        </span>
      </div>

      <section className="glass-panel note-panel">
        <div>
          <h1 className="serif-title" style={{ fontSize: '1.16rem' }}>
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
              gap: 8,
              fontSize: '0.86rem',
              fontWeight: 600,
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
              <Feather size={14} color="#E8C47A" style={{ flexShrink: 0 }} />
              <span>{ui.noteLabel}</span>{' '}
              <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>{ui.noteOptional}</span>
            </span>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', flexShrink: 0 }}>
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
            <Lock size={12} color="#B4924E" style={{ flexShrink: 0 }} />
            <span>{ui.notePrivacy}</span>
          </div>
        </div>
      </section>

      <div className="sticky-action-bar">
        <button
          type="button"
          className="btn-secondary"
          style={{ flex: '0 0 auto', padding: '12px 15px' }}
          onClick={() => {
            onChangeNote('')
            onProceed()
          }}
        >
          {ui.btnSkip}
        </button>

        <button type="button" className="btn-primary" style={{ flex: 1 }} onClick={onProceed}>
          <Sparkles size={16} style={{ flexShrink: 0 }} />
          <span>{ui.btnShuffle}</span>
          <ArrowRight size={15} style={{ flexShrink: 0 }} />
        </button>
      </div>
    </div>
  )
}
