import React, { useMemo, useState } from 'react'
import { Search, X } from 'lucide-react'
import { TAROT_DECK } from '../data/deck'
import type { SuitType, TarotCard } from '../types/tarot'
import type { LangCode } from '../i18n/lang'
import {
  getCardDisplayName,
  getLocalizedCardContent,
  getLocalizedSuitMeta,
} from '../i18n/cardsI18n'
import { UI_DICT } from '../i18n/ui'
import { TarotCardFace } from './TarotCardArtwork'

type FilterSuit = 'all' | SuitType

interface EncyclopediaScreenProps {
  lang: LangCode
}

export const EncyclopediaScreen: React.FC<EncyclopediaScreenProps> = ({ lang }) => {
  const ui = UI_DICT[lang]
  const [suitFilter, setSuitFilter] = useState<FilterSuit>('all')
  const [search, setSearch] = useState('')
  const [selectedCard, setSelectedCard] = useState<TarotCard | null>(null)
  const [inspectReversed, setInspectReversed] = useState(false)

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return TAROT_DECK.filter((card) => {
      if (suitFilter !== 'all' && card.suit !== suitFilter) return false
      if (!q) return true
      const localizedName = getCardDisplayName(card, lang).toLowerCase()
      const localizedView = getLocalizedCardContent(card, false, 'daily', lang)
      return (
        localizedName.includes(q) ||
        card.nameKo.toLowerCase().includes(q) ||
        card.nameEn.toLowerCase().includes(q) ||
        localizedView.keywords.some((k) => k.toLowerCase().includes(q))
      )
    })
  }, [suitFilter, search, lang])

  const inspectView = selectedCard
    ? getLocalizedCardContent(selectedCard, inspectReversed, 'daily', lang)
    : null

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="page-head" style={{ marginBottom: 4 }}>
        <h1 className="page-title">{ui.encyclopediaTitle}</h1>
      </div>

      <section className="glass-panel" style={{ padding: '16px 14px' }}>
        <div style={{ position: 'relative', marginBottom: 12 }}>
          <Search
            size={16}
            style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={ui.encyclopediaSearch}
            style={{
              width: '100%',
              padding: '10px 14px 10px 38px',
              borderRadius: 12,
              background: 'rgba(8, 10, 20, 0.8)',
              border: '1px solid var(--border-subtle)',
              fontSize: '16px',
              outline: 'none',
            }}
          />
        </div>

        <div className="h-scroll-strip" style={{ marginBottom: 12 }}>
          {(
            [
              ['all', ui.suitAll],
              ['major', ui.suitMajor],
              ['wands', ui.suitWands],
              ['cups', ui.suitCups],
              ['swords', ui.suitSwords],
              ['pentacles', ui.suitPentacles],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              className={`sub-pill ${suitFilter === key ? 'active' : ''}`}
              onClick={() => setSuitFilter(key)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="encyclopedia-grid">
          {filtered.map((card) => (
            <button
              key={card.id}
              type="button"
              className="encyclopedia-item"
              onClick={() => {
                setSelectedCard(card)
                setInspectReversed(false)
              }}
            >
              <TarotCardFace card={card} lang={lang} />
              <div style={{ marginTop: 6, fontSize: '0.73rem', fontWeight: 600, lineHeight: 1.25, wordBreak: 'break-word' }}>
                {getCardDisplayName(card, lang)}
              </div>
            </button>
          ))}
        </div>
      </section>

      {selectedCard && inspectView && (
        <div className="modal-backdrop" onClick={() => setSelectedCard(null)}>
          <div
            className="modal-card"
            role="dialog"
            aria-modal="true"
            aria-label={inspectView.name}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sheet-handle" />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, gap: 8 }}>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: '0.73rem', color: 'var(--gold)' }}>
                  {getLocalizedSuitMeta(selectedCard.suit, lang).label}
                </div>
                <h3 className="serif-title" style={{ fontSize: '1.18rem' }}>
                  {inspectView.name}
                </h3>
              </div>
              <button
                type="button"
                className="icon-circle-btn"
                style={{ width: 32, height: 32, flexShrink: 0 }}
                onClick={() => setSelectedCard(null)}
                aria-label={ui.btnClose}
              >
                <X size={16} />
              </button>
            </div>

            <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', marginBottom: 14 }}>
              <div style={{ width: 108, flexShrink: 0 }}>
                <TarotCardFace card={selectedCard} isReversed={inspectReversed} lang={lang} />
              </div>

              <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 9 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
                  <button
                    type="button"
                    className={`card-tab-btn ${!inspectReversed ? 'active' : ''}`}
                    style={{ border: '1px solid var(--border-subtle)' }}
                    onClick={() => setInspectReversed(false)}
                  >
                    {ui.upright}
                  </button>
                  <button
                    type="button"
                    className={`card-tab-btn ${inspectReversed ? 'active' : ''}`}
                    style={{ border: '1px solid var(--border-subtle)' }}
                    onClick={() => setInspectReversed(true)}
                  >
                    {ui.reversed}
                  </button>
                </div>

                <div className="keyword-row">
                  {inspectView.keywords.map((kw) => (
                    <span key={kw} className="keyword-chip">
                      #{kw}
                    </span>
                  ))}
                </div>

                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                  {inspectView.essence}
                </p>
              </div>
            </div>

            <div className="advice-callout">
              <strong style={{ color: '#b4f0cd' }}>{ui.advicePrefix}</strong>
              {inspectView.advice}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
