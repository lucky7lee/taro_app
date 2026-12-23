import React, { useMemo, useState } from 'react'
import { Search, X } from 'lucide-react'
import { SUIT_META, TAROT_DECK } from '../data/deck'
import type { SuitType, TarotCard } from '../types/tarot'
import { TarotCardFace } from './TarotCardArtwork'

type FilterSuit = 'all' | SuitType

export const EncyclopediaScreen: React.FC = () => {
  const [suitFilter, setSuitFilter] = useState<FilterSuit>('all')
  const [search, setSearch] = useState('')
  const [selectedCard, setSelectedCard] = useState<TarotCard | null>(null)
  const [inspectReversed, setInspectReversed] = useState(false)

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return TAROT_DECK.filter((card) => {
      if (suitFilter !== 'all' && card.suit !== suitFilter) return false
      if (!q) return true
      return (
        card.nameKo.toLowerCase().includes(q) ||
        card.nameEn.toLowerCase().includes(q) ||
        card.upright.keywords.some((k) => k.toLowerCase().includes(q))
      )
    })
  }, [suitFilter, search])

  const inspectData = selectedCard
    ? inspectReversed
      ? selectedCard.reversed
      : selectedCard.upright
    : null

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="page-head" style={{ marginBottom: 4 }}>
        <h1 className="page-title">78장 타로 도감</h1>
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
            placeholder="카드 이름 검색..."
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
              ['all', '전체 78'],
              ['major', '메이저'],
              ['wands', '완드'],
              ['cups', '컵'],
              ['swords', '소드'],
              ['pentacles', '펜타클'],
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
              <TarotCardFace card={card} />
              <div style={{ marginTop: 6, fontSize: '0.78rem', fontWeight: 600 }}>
                {card.nameKo}
              </div>
            </button>
          ))}
        </div>
      </section>

      {selectedCard && inspectData && (
        <div className="modal-backdrop" onClick={() => setSelectedCard(null)}>
          <div
            className="modal-card"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedCard.nameKo} 상세`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sheet-handle" />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <div>
                <div style={{ fontSize: '0.73rem', color: 'var(--gold)' }}>
                  {SUIT_META[selectedCard.suit].labelKo}
                </div>
                <h3 className="serif-title" style={{ fontSize: '1.2rem' }}>
                  {selectedCard.nameKo}
                </h3>
              </div>
              <button
                type="button"
                className="icon-circle-btn"
                style={{ width: 32, height: 32 }}
                onClick={() => setSelectedCard(null)}
                aria-label="닫기"
              >
                <X size={16} />
              </button>
            </div>

            <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', marginBottom: 14 }}>
              <div style={{ width: 112, flexShrink: 0 }}>
                <TarotCardFace card={selectedCard} isReversed={inspectReversed} />
              </div>

              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 9 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
                  <button
                    type="button"
                    className={`card-tab-btn ${!inspectReversed ? 'active' : ''}`}
                    style={{ border: '1px solid var(--border-subtle)' }}
                    onClick={() => setInspectReversed(false)}
                  >
                    정방향
                  </button>
                  <button
                    type="button"
                    className={`card-tab-btn ${inspectReversed ? 'active' : ''}`}
                    style={{ border: '1px solid var(--border-subtle)' }}
                    onClick={() => setInspectReversed(true)}
                  >
                    역방향
                  </button>
                </div>

                <div className="keyword-row">
                  {inspectData.keywords.map((kw) => (
                    <span key={kw} className="keyword-chip">
                      #{kw}
                    </span>
                  ))}
                </div>

                <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  {inspectData.essence}
                </p>
              </div>
            </div>

            <div className="advice-callout">
              <strong style={{ color: '#b4f0cd' }}>조언 · </strong>
              {inspectData.advice}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
