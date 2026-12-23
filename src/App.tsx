import React, { useCallback, useMemo, useState } from 'react'
import { BookOpen, Clock, Compass, Home, Sparkles, Volume2, VolumeX } from 'lucide-react'
import { CATEGORIES, getCategoryById, getQuestionById, getSubCategoryById } from './data/questions'
import { getCardById, TAROT_DECK } from './data/deck'
import type { AppStep, CategoryId, DrawnCard, SavedReading, TarotQuestion } from './types/tarot'
import { generateFullReading } from './utils/readingEngine'
import { soundEngine } from './utils/sound'
import {
  deleteReadingFromHistory,
  loadSavedReadings,
  saveReadingToHistory,
} from './utils/storage'
import { HomeScreen } from './components/HomeScreen'
import { QuestionSelector } from './components/QuestionSelector'
import { PersonalNoteScreen } from './components/PersonalNoteScreen'
import { ShuffleScreen } from './components/ShuffleScreen'
import { CardPickerScreen, type DealtDeckCard } from './components/CardPickerScreen'
import { ResultScreen } from './components/ResultScreen'
import { HistoryDrawer } from './components/HistoryDrawer'
import { EncyclopediaScreen } from './components/EncyclopediaScreen'

function shuffleAndDealDeck(allowReversed: boolean, dealCount = 22): DealtDeckCard[] {
  const copy = [...TAROT_DECK]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy.slice(0, dealCount).map((card, idx) => ({
    card,
    isReversed: allowReversed ? Math.random() < 0.34 : false,
    deckIndex: idx,
  }))
}

const FLOW_STEPS: Array<{ step: AppStep; label: string }> = [
  { step: 'select-question', label: '질문 선택' },
  { step: 'write-note', label: '이야기 적기' },
  { step: 'shuffle', label: '카드 섞기' },
  { step: 'pick-cards', label: '카드 뽑기' },
  { step: 'result', label: '해석 보기' },
]

export default function App() {
  const [step, setStep] = useState<AppStep>('home')
  const [selectedCategoryId, setSelectedCategoryId] = useState<CategoryId>('daily')
  const [selectedSubId, setSelectedSubId] = useState<string>(CATEGORIES[0].subCategories[0].id)
  const [selectedQuestion, setSelectedQuestion] = useState<TarotQuestion | null>(null)
  const [userNote, setUserNote] = useState('')
  const [allowReversed, setAllowReversed] = useState(true)
  const [soundEnabled, setSoundEnabled] = useState(true)

  const [dealtDeck, setDealtDeck] = useState<DealtDeckCard[]>([])
  const [pickedCards, setPickedCards] = useState<DrawnCard[]>([])
  const [pickedDeckIndices, setPickedDeckIndices] = useState<number[]>([])

  const [savedReadings, setSavedReadings] = useState<SavedReading[]>(() => loadSavedReadings())
  const [historyOpen, setHistoryOpen] = useState(false)

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const toggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev
      soundEngine.enabled = next
      if (next) soundEngine.playSoftTap()
      return next
    })
  }

  const handleToggleReversed = () => {
    soundEngine.playSoftTap()
    setAllowReversed((prev) => !prev)
  }

  const handleStartSelect = (categoryId?: CategoryId) => {
    soundEngine.playSoftTap()
    const targetCatId = categoryId ?? selectedCategoryId
    const cat = getCategoryById(targetCatId) ?? CATEGORIES[0]
    setSelectedCategoryId(cat.id)
    setSelectedSubId(cat.subCategories[0].id)
    setStep('select-question')
    scrollToTop()
  }

  const handleQuickDaily = () => {
    soundEngine.playSoftTap()
    const dailyQuestion = getQuestionById('daily-one-card') ?? CATEGORIES[0].subCategories[0].questions[0]
    setSelectedCategoryId(dailyQuestion.categoryId)
    setSelectedSubId(dailyQuestion.subCategoryId)
    setSelectedQuestion(dailyQuestion)
    setUserNote('')
    setPickedCards([])
    setPickedDeckIndices([])
    setStep('write-note')
    scrollToTop()
  }

  const handleSelectCategory = (id: CategoryId) => {
    soundEngine.playSoftTap()
    const cat = getCategoryById(id) ?? CATEGORIES[0]
    setSelectedCategoryId(cat.id)
    setSelectedSubId(cat.subCategories[0].id)
  }

  const handleSelectQuestion = (q: TarotQuestion) => {
    soundEngine.playSoftTap()
    setSelectedQuestion(q)
    setUserNote('')
    setPickedCards([])
    setPickedDeckIndices([])
    setStep('write-note')
    scrollToTop()
  }

  const handleEnterShuffle = () => {
    soundEngine.playShuffle()
    setDealtDeck(shuffleAndDealDeck(allowReversed))
    setPickedCards([])
    setPickedDeckIndices([])
    setStep('shuffle')
    scrollToTop()
  }

  const handleManualShuffle = () => {
    soundEngine.playShuffle()
    setDealtDeck(shuffleAndDealDeck(allowReversed))
  }

  const handleProceedToPick = () => {
    soundEngine.playSoftTap()
    setDealtDeck(shuffleAndDealDeck(allowReversed))
    setPickedCards([])
    setPickedDeckIndices([])
    setStep('pick-cards')
    scrollToTop()
  }

  const handlePickCard = useCallback(
    (dealt: DealtDeckCard) => {
      if (!selectedQuestion) return
      if (pickedCards.length >= selectedQuestion.cardCount) return
      if (pickedDeckIndices.includes(dealt.deckIndex)) return

      soundEngine.playPick()
      const slot = selectedQuestion.slots[pickedCards.length]
      const nextCard: DrawnCard = {
        card: dealt.card,
        isReversed: dealt.isReversed,
        slot,
      }
      setPickedCards((prev) => [...prev, nextCard])
      setPickedDeckIndices((prev) => [...prev, dealt.deckIndex])
    },
    [selectedQuestion, pickedCards.length, pickedDeckIndices]
  )

  const handleResetPicks = () => {
    soundEngine.playSoftTap()
    setPickedCards([])
    setPickedDeckIndices([])
  }

  const handleViewResult = () => {
    if (!selectedQuestion || pickedCards.length < selectedQuestion.cardCount) return
    soundEngine.playReveal()

    const meta = getSubCategoryById(selectedQuestion.subCategoryId)
    const entry: SavedReading = {
      id: `reading-${Date.now()}`,
      timestamp: Date.now(),
      categoryId: selectedQuestion.categoryId,
      categoryTitle: meta?.category.title ?? '타로 리딩',
      subCategoryTitle: meta?.subCategory.title ?? '',
      questionId: selectedQuestion.id,
      questionTitle: selectedQuestion.title,
      userNote: userNote.trim(),
      drawnCards: pickedCards.map((d) => ({
        cardId: d.card.id,
        isReversed: d.isReversed,
        slotIndex: d.slot.index,
      })),
    }

    setSavedReadings(saveReadingToHistory(entry))
    setStep('result')
    scrollToTop()
  }

  const handleOpenSavedReading = (entry: SavedReading) => {
    const q = getQuestionById(entry.questionId)
    if (!q) return
    const reconstructed: DrawnCard[] = []
    for (const item of entry.drawnCards) {
      const card = getCardById(item.cardId)
      const slot = q.slots[item.slotIndex]
      if (card && slot) {
        reconstructed.push({
          card,
          isReversed: item.isReversed,
          slot,
        })
      }
    }
    if (reconstructed.length === 0) return

    soundEngine.playSoftTap()
    setSelectedCategoryId(q.categoryId)
    setSelectedSubId(q.subCategoryId)
    setSelectedQuestion(q)
    setUserNote(entry.userNote)
    setPickedCards(reconstructed)
    setStep('result')
    scrollToTop()
  }

  const handleDeleteSaved = (id: string) => {
    setSavedReadings(deleteReadingFromHistory(id))
  }

  const handleGoHome = () => {
    soundEngine.playSoftTap()
    setStep('home')
    scrollToTop()
  }

  const handleDrawAnother = () => {
    soundEngine.playSoftTap()
    setPickedCards([])
    setPickedDeckIndices([])
    setUserNote('')
    setStep('select-question')
    scrollToTop()
  }

  const activeQuestionMeta = useMemo(() => {
    if (!selectedQuestion) return null
    return getSubCategoryById(selectedQuestion.subCategoryId) ?? null
  }, [selectedQuestion])

  const readingResult = useMemo(() => {
    if (step !== 'result' || !selectedQuestion || pickedCards.length !== selectedQuestion.cardCount) {
      return null
    }
    return generateFullReading(selectedQuestion, pickedCards)
  }, [step, selectedQuestion, pickedCards])

  const activeFlowIndex = FLOW_STEPS.findIndex((f) => f.step === step)
  const showBottomNav = step === 'home' || step === 'encyclopedia'
  const hasStickyCta = step === 'write-note' || step === 'shuffle' || step === 'pick-cards'

  return (
    <>
      <div className="starfield" aria-hidden="true" />

      <div className="app-viewport">
        <div className="app-shell">
          {/* Compact Mobile Header */}
          <header className="app-header">
            <div className="header-inner">
              <button type="button" className="brand-btn" onClick={handleGoHome}>
                <span className="brand-mark">
                  <Sparkles size={15} />
                </span>
                <span className="brand-title">
                  <span className="brand-en">ARCANA ATELIER</span>
                  <span className="brand-ko">별빛 타로 아틀리에</span>
                </span>
              </button>

              <div className="header-actions">
                <button
                  type="button"
                  className="icon-circle-btn"
                  onClick={() => {
                    soundEngine.playSoftTap()
                    setHistoryOpen(true)
                  }}
                  aria-label="나의 타로 기록"
                  title="나의 타로 기록"
                >
                  <Clock size={16} />
                  {savedReadings.length > 0 && (
                    <span className="badge-dot">{savedReadings.length}</span>
                  )}
                </button>

                <button
                  type="button"
                  className="icon-circle-btn"
                  onClick={toggleSound}
                  aria-label={soundEnabled ? '효과음 끄기' : '효과음 켜기'}
                  title={soundEnabled ? '효과음 켜짐' : '효과음 꺼짐'}
                >
                  {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
                </button>
              </div>
            </div>

            {/* Compact 5-Segment Progress Strip */}
            {activeFlowIndex >= 0 && (
              <div className="mobile-step-strip" aria-label="타로 진행 단계">
                <div className="step-segments">
                  {FLOW_STEPS.map((item, idx) => (
                    <div
                      key={item.step}
                      className={`step-seg ${idx < activeFlowIndex ? 'done' : idx === activeFlowIndex ? 'active' : ''}`}
                    />
                  ))}
                </div>
                <div className="step-meta-row">
                  <span style={{ color: 'var(--gold-bright)', fontWeight: 600 }}>
                    {activeFlowIndex + 1} / {FLOW_STEPS.length} · {FLOW_STEPS[activeFlowIndex].label}
                  </span>
                  {selectedQuestion && activeFlowIndex >= 1 && (
                    <span style={{ color: 'var(--text-muted)' }}>
                      {selectedQuestion.cardCount}장 스프레드
                    </span>
                  )}
                </div>
              </div>
            )}
          </header>

          {/* Main Mobile Screen Content */}
          <main className={`main-container ${hasStickyCta ? 'with-sticky-cta' : ''}`}>
            {step === 'home' && (
              <HomeScreen
                allowReversed={allowReversed}
                onToggleReversed={handleToggleReversed}
                onStartSelect={handleStartSelect}
                onQuickDaily={handleQuickDaily}
                onOpenEncyclopedia={() => {
                  soundEngine.playSoftTap()
                  setStep('encyclopedia')
                  scrollToTop()
                }}
                recentReadings={savedReadings}
                onOpenSavedReading={handleOpenSavedReading}
              />
            )}

            {step === 'select-question' && (
              <QuestionSelector
                selectedCategoryId={selectedCategoryId}
                selectedSubId={selectedSubId}
                onSelectCategory={handleSelectCategory}
                onSelectSubCategory={(subId) => {
                  soundEngine.playSoftTap()
                  setSelectedSubId(subId)
                }}
                onSelectQuestion={handleSelectQuestion}
                onBackHome={handleGoHome}
              />
            )}

            {step === 'write-note' && selectedQuestion && activeQuestionMeta && (
              <PersonalNoteScreen
                category={activeQuestionMeta.category}
                subCategory={activeQuestionMeta.subCategory}
                question={selectedQuestion}
                userNote={userNote}
                onChangeNote={setUserNote}
                onBack={() => {
                  soundEngine.playSoftTap()
                  setStep('select-question')
                  scrollToTop()
                }}
                onProceed={handleEnterShuffle}
              />
            )}

            {step === 'shuffle' && selectedQuestion && (
              <ShuffleScreen
                question={selectedQuestion}
                userNote={userNote}
                allowReversed={allowReversed}
                onToggleReversed={handleToggleReversed}
                onShuffleAction={handleManualShuffle}
                onProceedToPick={handleProceedToPick}
                onBack={() => {
                  soundEngine.playSoftTap()
                  setStep('write-note')
                  scrollToTop()
                }}
              />
            )}

            {step === 'pick-cards' && selectedQuestion && (
              <CardPickerScreen
                question={selectedQuestion}
                dealtDeck={dealtDeck}
                pickedCards={pickedCards}
                pickedDeckIndices={pickedDeckIndices}
                onPickCard={handlePickCard}
                onResetPicks={handleResetPicks}
                onViewResult={handleViewResult}
                onBackToShuffle={() => {
                  soundEngine.playSoftTap()
                  setStep('shuffle')
                  scrollToTop()
                }}
              />
            )}

            {step === 'result' && readingResult && activeQuestionMeta && (
              <ResultScreen
                reading={readingResult}
                categoryTitle={activeQuestionMeta.category.title}
                subCategoryTitle={activeQuestionMeta.subCategory.title}
                userNote={userNote}
                onGoHome={handleGoHome}
                onDrawAnother={handleDrawAnother}
              />
            )}

            {step === 'encyclopedia' && <EncyclopediaScreen onBackHome={handleGoHome} />}
          </main>

          {/* Smartphone Native Bottom Tab Navigation */}
          {showBottomNav && (
            <nav className="bottom-nav" aria-label="하단 내비게이션">
              <button
                type="button"
                className={`bottom-nav-btn ${step === 'home' ? 'active' : ''}`}
                onClick={handleGoHome}
              >
                <Home size={19} />
                <span>홈</span>
              </button>

              <button
                type="button"
                className="bottom-nav-btn"
                onClick={() => handleStartSelect()}
              >
                <Compass size={19} />
                <span>고민 뽑기</span>
              </button>

              <button
                type="button"
                className={`bottom-nav-btn ${step === 'encyclopedia' ? 'active' : ''}`}
                onClick={() => {
                  soundEngine.playSoftTap()
                  setStep('encyclopedia')
                  scrollToTop()
                }}
              >
                <BookOpen size={19} />
                <span>78장 도감</span>
              </button>

              <button
                type="button"
                className="bottom-nav-btn"
                onClick={() => {
                  soundEngine.playSoftTap()
                  setHistoryOpen(true)
                }}
              >
                <Clock size={19} />
                <span>기록{savedReadings.length > 0 ? ` (${savedReadings.length})` : ''}</span>
              </button>
            </nav>
          )}
        </div>
      </div>

      <HistoryDrawer
        open={historyOpen}
        readings={savedReadings}
        onClose={() => setHistoryOpen(false)}
        onSelectReading={handleOpenSavedReading}
        onDeleteReading={handleDeleteSaved}
      />
    </>
  )
}
