import React, { useMemo, useState } from 'react'
import { ArrowLeft, Search, Sparkles, X } from 'lucide-react'
import { SUIT_META, TAROT_DECK } from '../data/deck'
import type { SuitType, TarotCard } from '../types/tarot'
import { TarotCardFace } from './TarotCardArtwork'

interface EncyclopediaScreenProps {
  onBackHome: () => void
}

type FilterSuit = 'all' | SuitType

export const EncyclopediaScreen: React.FC<EncyclopediaScreenProps> = ({ onBackHome }) => {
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
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <button type="button" className="btn-ghost" onClick={onBackHome}>
          <ArrowLeft size={16} />
          <span>메뉴로</span>
        </button>
        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
          78장 정통 타로 아카이브 (정·역방향 수록)
        </span>
      </div>

      <section className="glass-panel" style={{ padding: '18px 14px' }}>
        <div className="eyebrow">
          <Sparkles size={12} />
          <span>78 ARCANA ENCYCLOPEDIA</span>
        </div>
        <h2 className="serif-title" style={{ fontSize: '1.2rem', marginBottom: 12 }}>
          78장 타로 카드 도감
        </h2>

        <div style={{ position: 'relative', marginBottom: 12 }}>
          <Search
            size={16}
            style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="카드 이름이나 키워드 검색..."
            style={{
              width: '100%',
              padding: '10px 14px 10px 38px',
              borderRadius: 12,
              background: 'rgba(8, 10, 20, 0.78)',
              border: '1px solid var(--border-subtle)',
              fontSize: '16px',
              outline: 'none',
            }}
          />
        </div>

        <div className="h-scroll-strip" style={{ marginBottom: 14 }}>
          {(
            [
              ['all', '전체 78'],
              ['major', '메이저 22'],
              ['wands', '완드 14'],
              ['cups', '컵 14'],
              ['swords', '소드 14'],
              ['pentacles', '펜타클 14'],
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
              <div style={{ marginTop: 8, fontSize: '0.84rem', fontWeight: 600 }}>
                {card.nameKo}
              </div>
              <div style={{ fontSize: '0.71rem', color: 'var(--text-muted)' }}>
                {SUIT_META[card.suit].labelKo}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Card Detail Modal */}
      {selectedCard && inspectData && (
        <div className="modal-backdrop" onClick={() => setSelectedCard(null)}>
          <div
            className="modal-card"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedCard.nameKo} 상세 설명`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sheet-handle" />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <div>
                <div style={{ fontSize: '0.74rem', color: 'var(--gold)' }}>
                  {SUIT_META[selectedCard.suit].labelKo} · {selectedCard.astrology}
                </div>
                <h3 className="serif-title" style={{ fontSize: '1.24rem' }}>
                  {selectedCard.nameKo} ({selectedCard.nameEn})
                </h3>
              </div>
              <button type="button" className="btn-ghost" onClick={() => setSelectedCard(null)}>
                <X size={18} />
              </button>
            </div>

            <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap', marginBottom: 16 }}>
              <div style={{ width: 132, flexShrink: 0, margin: '0 auto' }}>
                <TarotCardFace card={selectedCard} isReversed={inspectReversed} />
              </div>

              <div style={{ flex: 1, minWidth: 220, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    type="button"
                    className={`sub-pill ${!inspectReversed ? 'active' : ''}`}
                    style={{ flex: 1, padding: '8px 10px', fontSize: '0.82rem' }}
                    onClick={() => setInspectReversed(false)}
                  >
                    정방향 ✦
                  </button>
                  <button
                    type="button"
                    className={`sub-pill ${inspectReversed ? 'active' : ''}`}
                    style={{ flex: 1, padding: '8px 10px', fontSize: '0.82rem' }}
                    onClick={() => setInspectReversed(true)}
                  >
                    역방향 ↺
                  </button>
                </div>

                <div className="keyword-row">
                  {inspectData.keywords.map((kw) => (
                    <span key={kw} className="keyword-chip">
                      #{kw}
                    </span>
                  ))}
                </div>

                <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--gold-bright)' }}>
                  {inspectData.summary}
                </div>

                <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                  {inspectData.essence}
                </p>
              </div>
            </div>

            <div className="advice-callout" style={{ marginBottom: 12 }}>
              <strong style={{ color: '#a6e3be' }}>핵심 조언 · </strong>
              {inspectData.advice}
            </div>

            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', textAlign: 'center' }}>
              ✦ 확언: “{selectedCard.affirmation}”
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
