import React from 'react'
import { Clock, Trash2, X } from 'lucide-react'
import { getCardById } from '../data/deck'
import { getQuestionById } from '../data/questions'
import type { SavedReading } from '../types/tarot'
import type { LangCode } from '../i18n/lang'
import { getCardDisplayName } from '../i18n/cardsI18n'
import { getLocalizedCategories, localizeQuestion } from '../i18n/questionsI18n'
import { UI_DICT } from '../i18n/ui'
import { formatReadingDate } from '../utils/storage'

interface HistoryDrawerProps {
  lang: LangCode
  open: boolean
  readings: SavedReading[]
  onClose: () => void
  onSelectReading: (entry: SavedReading) => void
  onDeleteReading: (id: string) => void
}

export const HistoryDrawer: React.FC<HistoryDrawerProps> = ({
  lang,
  open,
  readings,
  onClose,
  onSelectReading,
  onDeleteReading,
}) => {
  if (!open) return null

  const ui = UI_DICT[lang]
  const localizedCats = getLocalizedCategories(lang)

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside className="drawer-panel" onClick={(e) => e.stopPropagation()} aria-label={ui.historyTitle(readings.length)}>
        <div className="sheet-handle" style={{ marginTop: 10, marginBottom: 4 }} />
        <div
          style={{
            padding: '10px 18px 14px',
            borderBottom: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Clock size={17} color="#E6C278" />
            <h3 className="serif-title" style={{ fontSize: '1.06rem' }}>
              {ui.historyTitle(readings.length)}
            </h3>
          </div>
          <button
            type="button"
            className="icon-circle-btn"
            style={{ width: 32, height: 32 }}
            onClick={onClose}
            aria-label={ui.btnClose}
          >
            <X size={16} />
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {readings.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '48px 16px', color: 'var(--text-muted)', fontSize: '0.88rem' }}>
              {ui.historyEmpty}
            </div>
          ) : (
            readings.map((entry) => {
              const cardLabels = entry.drawnCards
                .map((d) => {
                  const c = getCardById(d.cardId)
                  return c
                    ? `${getCardDisplayName(c, lang)}${d.isReversed ? `(${ui.reversedShortTag})` : ''}`
                    : ''
                })
                .filter(Boolean)
                .join(' · ')

              const rawQ = getQuestionById(entry.questionId)
              const displayQTitle = rawQ ? localizeQuestion(rawQ, lang).title : entry.questionTitle
              const displayCatTitle =
                localizedCats.find((c) => c.id === entry.categoryId)?.shortTitle ?? entry.categoryTitle

              return (
                <div
                  key={entry.id}
                  style={{
                    padding: 14,
                    borderRadius: 14,
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 6,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.74rem', gap: 8 }}>
                    <span style={{ color: 'var(--gold)' }}>{displayCatTitle}</span>
                    <span style={{ color: 'var(--text-muted)', flexShrink: 0 }}>{formatReadingDate(entry.timestamp, lang)}</span>
                  </div>

                  <button
                    type="button"
                    style={{ textAlign: 'left', padding: 0 }}
                    onClick={() => {
                      onSelectReading(entry)
                      onClose()
                    }}
                  >
                    <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)' }}>
                      {displayQTitle}
                    </div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--mint)', marginTop: 4 }}>
                      🃏 {cardLabels}
                    </div>
                    {entry.userNote && (
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 4 }}>
                        “{entry.userNote}”
                      </div>
                    )}
                  </button>

                  <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 2 }}>
                    <button
                      type="button"
                      className="nav-back-btn"
                      style={{ height: 30, fontSize: '0.73rem', padding: '0 10px', color: 'var(--rose)', borderColor: 'rgba(230,152,170,0.35)' }}
                      onClick={() => onDeleteReading(entry.id)}
                    >
                      <Trash2 size={12} />
                      <span>{ui.btnDelete}</span>
                    </button>
                  </div>
                </div>
              )
            })
          )}
        </div>
      </aside>
    </div>
  )
}
