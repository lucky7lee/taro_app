import React, { useCallback, useMemo, useState } from 'react'
import { BookOpen, Clock, Compass, Home, Sparkles, Volume2, VolumeX } from 'lucide-react'
import { CATEGORIES, getCategoryById, getQuestionById, getSubCategoryById } from './data/questions'
import { getCardById, TAROT_DECK } from './data/deck'
import type { AppStep, CategoryId, DrawnCard, SavedReading, TarotCard, TarotQuestion } from './types/tarot'
import { generateFullReading } from './utils/readingEngine'
import { soundEngine } from './utils/sound'
import {
  deleteReadingFromHistory,
  loadSavedReadings,
  saveReadingToHistory,
} from './utils/storage'
import { HomeScreen } from './components/HomeScreen'
import {
  CategorySelectScreen,
  QuestionSelectScreen,
  SubCategorySelectScreen,
} from './components/QuestionSelector'
import { PersonalNoteScreen } from './components/PersonalNoteScreen'
import { ShuffleScreen } from './components/ShuffleScreen'
import { CardPickerScreen, type DealtDeckCard } from './components/CardPickerScreen'
import { ResultScreen } from './components/ResultScreen'
import { HistoryDrawer } from './components/HistoryDrawer'
import { EncyclopediaScreen } from './components/EncyclopediaScreen'

function shuffleFull78Deck(allowReversed: boolean): DealtDeckCard[] {
  const copy = [...TAROT_DECK]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy.map((card, idx) => ({
    card,
    isReversed: allowReversed ? Math.random() < 0.35 : false,
    deckIndex: idx,
  }))
}

const PROGRESS_STEPS: AppStep[] = [
  'select-category',
  'select-subcategory',
  'select-question',
  'write-note',
  'shuffle',
  'pick-cards',
  'result',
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
  const [shadowCard, setShadowCard] = useState<{ card: TarotCard; isReversed: boolean } | undefined>(undefined)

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

  const handleStartCategorySelect = () => {
    soundEngine.playSoftTap()
    setStep('select-category')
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
    setShadowCard(undefined)
    setStep('write-note')
    scrollToTop()
  }

  const handleSelectCategory = (id: CategoryId) => {
    soundEngine.playSoftTap()
    const cat = getCategoryById(id) ?? CATEGORIES[0]
    setSelectedCategoryId(cat.id)
    setSelectedSubId(cat.subCategories[0].id)
    setStep('select-subcategory')
    scrollToTop()
  }

  const handleSelectSubCategory = (subId: string) => {
    soundEngine.playSoftTap()
    setSelectedSubId(subId)
    setStep('select-question')
    scrollToTop()
  }

  const handleSelectQuestion = (q: TarotQuestion) => {
    soundEngine.playSoftTap()
    setSelectedQuestion(q)
    setUserNote('')
    setPickedCards([])
    setPickedDeckIndices([])
    setShadowCard(undefined)
    setStep('write-note')
    scrollToTop()
  }

  const handleEnterShuffle = () => {
    soundEngine.playShuffle()
    setDealtDeck(shuffleFull78Deck(allowReversed))
    setPickedCards([])
    setPickedDeckIndices([])
    setShadowCard(undefined)
    setStep('shuffle')
    scrollToTop()
  }

  const handleManualShuffle = () => {
    soundEngine.playShuffle()
    setDealtDeck(shuffleFull78Deck(allowReversed))
  }

  const handleProceedToPick = () => {
    soundEngine.playSoftTap()
    setDealtDeck(shuffleFull78Deck(allowReversed))
    setPickedCards([])
    setPickedDeckIndices([])
    setShadowCard(undefined)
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

    // Authentic bottom-of-the-deck Shadow Card (unpicked bottom card of shuffled 78-card deck)
    const remainingBottom = [...dealtDeck]
      .reverse()
      .find((d) => !pickedDeckIndices.includes(d.deckIndex))
    const resolvedShadow = remainingBottom
      ? { card: remainingBottom.card, isReversed: remainingBottom.isReversed }
      : undefined
    setShadowCard(resolvedShadow)

    const meta = getSubCategoryById(selectedQuestion.subCategoryId)
    const entry: SavedReading = {
      id: `reading-${Date.now()}`,
      timestamp: Date.now(),
      categoryId: selectedQuestion.categoryId,
      categoryTitle: meta?.category.shortTitle ?? '타로',
      subCategoryTitle: meta?.subCategory.title ?? '',
      questionId: selectedQuestion.id,
      questionTitle: selectedQuestion.title,
      userNote: userNote.trim(),
      drawnCards: pickedCards.map((d) => ({
        cardId: d.card.id,
        isReversed: d.isReversed,
        slotIndex: d.slot.index,
      })),
      shadowCard: resolvedShadow
        ? { cardId: resolvedShadow.card.id, isReversed: resolvedShadow.isReversed }
        : undefined,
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

    const savedShadowCard = entry.shadowCard ? getCardById(entry.shadowCard.cardId) : undefined

    soundEngine.playSoftTap()
    setSelectedCategoryId(q.categoryId)
    setSelectedSubId(q.subCategoryId)
    setSelectedQuestion(q)
    setUserNote(entry.userNote)
    setPickedCards(reconstructed)
    setShadowCard(
      savedShadowCard && entry.shadowCard
        ? { card: savedShadowCard, isReversed: entry.shadowCard.isReversed }
        : undefined
    )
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
    setShadowCard(undefined)
    setStep('select-category')
    scrollToTop()
  }

  const activeCategory = useMemo(
    () => getCategoryById(selectedCategoryId) ?? CATEGORIES[0],
    [selectedCategoryId]
  )

  const activeSubCategory = useMemo(
    () =>
      activeCategory.subCategories.find((s) => s.id === selectedSubId) ??
      activeCategory.subCategories[0],
    [activeCategory, selectedSubId]
  )

  const readingResult = useMemo(() => {
    if (step !== 'result' || !selectedQuestion || pickedCards.length !== selectedQuestion.cardCount) {
      return null
    }
    return generateFullReading(selectedQuestion, pickedCards, shadowCard)
  }, [step, selectedQuestion, pickedCards, shadowCard])

  const progressIdx = PROGRESS_STEPS.indexOf(step)
  const progressPct = progressIdx >= 0 ? ((progressIdx + 1) / PROGRESS_STEPS.length) * 100 : 0
  const showBottomNav = step === 'home' || step === 'encyclopedia'
  const hasStickyCta = step === 'write-note' || step === 'shuffle' || step === 'pick-cards'

  return (
    <>
      <div className="starfield" aria-hidden="true" />

      <div className="app-viewport">
        <div className="app-shell">
          {/* Header: [별빛 타로] + [홈으로] grouped immediately next to brand, Speaker on far side */}
          <header className="app-header">
            <div className="header-inner">
              <div className="header-brand-group">
                <button type="button" className="brand-btn" onClick={handleGoHome}>
                  <span className="brand-mark">
                    <Sparkles size={15} />
                  </span>
                  <span className="brand-name">별빛 타로</span>
                </button>

                {step !== 'home' && (
                  <button type="button" className="nav-home-btn" onClick={handleGoHome}>
                    <Home size={14} />
                    <span>홈으로</span>
                  </button>
                )}
              </div>

              <div className="header-actions">
                <button
                  type="button"
                  className="icon-circle-btn"
                  onClick={toggleSound}
                  aria-label={soundEnabled ? '효과음 끄기' : '효과음 켜기'}
                >
                  {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
                </button>
              </div>
            </div>

            {progressIdx >= 0 && (
              <div className="progress-strip">
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${progressPct}%` }} />
                </div>
              </div>
            )}
          </header>

          {/* Main Screen Content */}
          <main className={`main-container ${hasStickyCta ? 'with-sticky-cta' : ''}`}>
            {step === 'home' && (
              <HomeScreen
                allowReversed={allowReversed}
                onToggleReversed={handleToggleReversed}
                onStartSelect={handleStartCategorySelect}
                onQuickDaily={handleQuickDaily}
              />
            )}

            {step === 'select-category' && (
              <CategorySelectScreen
                onSelectCategory={handleSelectCategory}
                onSelectQuestionDirect={(q) => {
                  setSelectedCategoryId(q.categoryId)
                  setSelectedSubId(q.subCategoryId)
                  handleSelectQuestion(q)
                }}
              />
            )}

            {step === 'select-subcategory' && (
              <SubCategorySelectScreen
                category={activeCategory}
                onSelectSubCategory={handleSelectSubCategory}
                onBack={() => {
                  soundEngine.playSoftTap()
                  setStep('select-category')
                  scrollToTop()
                }}
              />
            )}

            {step === 'select-question' && (
              <QuestionSelectScreen
                category={activeCategory}
                subCategory={activeSubCategory}
                onSelectQuestion={handleSelectQuestion}
                onBack={() => {
                  soundEngine.playSoftTap()
                  setStep('select-subcategory')
                  scrollToTop()
                }}
              />
            )}

            {step === 'write-note' && selectedQuestion && (
              <PersonalNoteScreen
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

            {step === 'result' && readingResult && (
              <ResultScreen
                reading={readingResult}
                userNote={userNote}
                onGoHome={handleGoHome}
                onDrawAnother={handleDrawAnother}
              />
            )}

            {step === 'encyclopedia' && <EncyclopediaScreen />}
          </main>

          {/* Clean Bottom Navigation */}
          {showBottomNav && (
            <nav className="bottom-nav" aria-label="하단 메뉴">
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
                onClick={handleStartCategorySelect}
              >
                <Compass size={19} />
                <span>질문</span>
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
                <span>도감</span>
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
                <span>기록{savedReadings.length > 0 ? `(${savedReadings.length})` : ''}</span>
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
