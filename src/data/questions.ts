import type { Category, TarotQuestion } from '../types/tarot'
import { CATEGORIES_PART_1 } from './questionsPart1'
import { CATEGORIES_PART_2 } from './questionsPart2'

export const CATEGORIES: Category[] = [
  ...CATEGORIES_PART_1,
  ...CATEGORIES_PART_2,
]

export const ALL_QUESTIONS: TarotQuestion[] = CATEGORIES.flatMap((cat) =>
  cat.subCategories.flatMap((sub) => sub.questions)
)

export function getCategoryById(id: string): Category | undefined {
  return CATEGORIES.find((c) => c.id === id)
}

export function getQuestionById(id: string): TarotQuestion | undefined {
  return ALL_QUESTIONS.find((q) => q.id === id)
}

export function getSubCategoryById(subId: string) {
  for (const cat of CATEGORIES) {
    const sub = cat.subCategories.find((s) => s.id === subId)
    if (sub) return { category: cat, subCategory: sub }
  }
  return undefined
}
