import { ALL_QUESTIONS, CATEGORIES } from '../data/questions'
import type { Category, SpreadSlot, SubCategory, TarotQuestion } from '../types/tarot'
import type { LangCode } from './lang'
import { CATEGORIES_I18N, ROLE_LABELS_I18N, SUBCATEGORIES_I18N } from './questionsMetaI18n'
import { QUESTIONS_TEXT_PART_1 } from './questionsTextPart1'
import { QUESTIONS_TEXT_PART_2 } from './questionsTextPart2'

const ALL_QUESTION_TITLES = {
  ...QUESTIONS_TEXT_PART_1,
  ...QUESTIONS_TEXT_PART_2,
}

const NOTE_PLACEHOLDERS: Record<Exclude<LangCode, 'ko'>, string> = {
  en: 'e.g. Write a quick thought or detail on your mind...',
  es: 'Ej.: Escribe brevemente lo que tienes en mente...',
  fr: 'Ex. : Notez en quelques mots ce qui vous préoccupe...',
  ru: 'Напр.: коротко напишите о вашей ситуации...',
}

const SPREAD_NAMES: Record<Exclude<LangCode, 'ko'>, Record<1 | 2 | 3, string>> = {
  en: { 1: '1-Card Insight', 2: '2-Card Balance Spread', 3: '3-Card Deep Spread' },
  es: { 1: 'Tirada de 1 carta', 2: 'Tirada de 2 cartas', 3: 'Tirada de 3 cartas' },
  fr: { 1: 'Tirage 1 carte', 2: 'Tirage 2 cartes', 3: 'Tirage 3 cartes' },
  ru: { 1: 'Расклад на 1 карту', 2: 'Расклад на 2 карты', 3: 'Расклад на 3 карты' },
}

export function localizeSlot(slot: SpreadSlot, lang: LangCode): SpreadSlot {
  if (lang === 'ko') return slot
  const roleMeta = ROLE_LABELS_I18N[slot.role]?.[lang]
  if (!roleMeta) return slot
  return {
    ...slot,
    label: roleMeta.label,
    shortLabel: roleMeta.shortLabel,
    description: roleMeta.description,
  }
}

export function localizeQuestion(q: TarotQuestion, lang: LangCode): TarotQuestion {
  if (lang === 'ko') return q
  const translatedTitle = ALL_QUESTION_TITLES[q.id]?.[lang] ?? q.title
  const localizedSlots = q.slots.map((s) => localizeSlot(s, lang))
  const slotLine = localizedSlots.map((s) => s.shortLabel).join(' · ')
  return {
    ...q,
    title: translatedTitle,
    subtitle: slotLine,
    spreadName: SPREAD_NAMES[lang][q.cardCount],
    slots: localizedSlots,
    notePlaceholder: NOTE_PLACEHOLDERS[lang],
  }
}

export function localizeSubCategory(sub: SubCategory, lang: LangCode): SubCategory {
  if (lang === 'ko') return sub
  const meta = SUBCATEGORIES_I18N[sub.id]?.[lang]
  return {
    ...sub,
    title: meta?.title ?? sub.title,
    description: meta?.description ?? sub.description,
    questions: sub.questions.map((q) => localizeQuestion(q, lang)),
  }
}

export function getLocalizedCategories(lang: LangCode): Category[] {
  if (lang === 'ko') return CATEGORIES
  return CATEGORIES.map((cat) => {
    const meta = CATEGORIES_I18N[cat.id]?.[lang]
    return {
      ...cat,
      title: meta?.title ?? cat.title,
      shortTitle: meta?.shortTitle ?? cat.shortTitle,
      shortTag: meta?.shortTag ?? cat.shortTag,
      subtitle: meta?.subtitle ?? cat.subtitle,
      subCategories: cat.subCategories.map((sub) => localizeSubCategory(sub, lang)),
    }
  })
}

export function getLocalizedAllQuestions(lang: LangCode): TarotQuestion[] {
  if (lang === 'ko') return ALL_QUESTIONS
  return ALL_QUESTIONS.map((q) => localizeQuestion(q, lang))
}
