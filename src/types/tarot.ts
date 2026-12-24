export type CategoryId =
  | 'daily'
  | 'love'
  | 'relationship'
  | 'money'
  | 'career'
  | 'choice'
  | 'healing'

export type ElementType = 'fire' | 'water' | 'air' | 'earth' | 'spirit'
export type ArcanaType = 'major' | 'minor'
export type SuitType = 'major' | 'wands' | 'cups' | 'swords' | 'pentacles'

export type PositionRole =
  | 'overview'
  | 'past'
  | 'present'
  | 'future'
  | 'advice'
  | 'obstacle'
  | 'luck'
  | 'surface'
  | 'inner'
  | 'hidden'
  | 'optionA'
  | 'optionB'
  | 'yesno'
  | 'morning'
  | 'afternoon'
  | 'evening'
  | 'self'
  | 'other'
  | 'outcome'

export type YesNoVerdict =
  | 'strong_yes'
  | 'soft_yes'
  | 'neutral'
  | 'soft_no'
  | 'strong_no'

export interface CardOrientationData {
  keywords: [string, string, string, string]
  summary: string
  essence: string
  advice: string
  yesNo: YesNoVerdict
  energyScore: number
  categories: Record<CategoryId, string>
}

export interface TarotCard {
  id: string
  number: number
  roman: string
  nameKo: string
  nameEn: string
  arcana: ArcanaType
  suit: SuitType
  element: ElementType
  astrology: string
  luckyColor: {
    name: string
    hex: string
  }
  affirmation: string
  upright: CardOrientationData
  reversed: CardOrientationData
}

export interface SpreadSlot {
  index: number
  label: string
  shortLabel: string
  role: PositionRole
  description: string
}

export interface TarotQuestion {
  id: string
  categoryId: CategoryId
  subCategoryId: string
  title: string
  subtitle: string
  cardCount: 1 | 2 | 3
  spreadName: string
  slots: SpreadSlot[]
  notePlaceholder: string
  isYesNo?: boolean
  isOptionComparison?: boolean
}

export interface SubCategory {
  id: string
  categoryId: CategoryId
  title: string
  description: string
  questions: TarotQuestion[]
}

export interface Category {
  id: CategoryId
  title: string
  shortTitle: string
  subtitle: string
  accent: string
  glowColor: string
  iconName: 'sun' | 'heart' | 'users' | 'coins' | 'briefcase' | 'compass' | 'moon'
  subCategories: SubCategory[]
}

export interface DrawnCard {
  card: TarotCard
  isReversed: boolean
  slot: SpreadSlot
}

export interface SavedReading {
  id: string
  timestamp: number
  categoryId: CategoryId
  categoryTitle: string
  subCategoryTitle: string
  questionId: string
  questionTitle: string
  userNote: string
  drawnCards: Array<{
    cardId: string
    isReversed: boolean
    slotIndex: number
  }>
  shadowCard?: {
    cardId: string
    isReversed: boolean
  }
}

export type AppStep =
  | 'home'
  | 'select-category'
  | 'select-subcategory'
  | 'select-question'
  | 'write-note'
  | 'shuffle'
  | 'pick-cards'
  | 'result'
  | 'encyclopedia'
