import type {
  BaseCategoryId,
  ElementType,
  SuitType,
  TarotCard,
  YesNoVerdict,
} from '../types/tarot'

export interface MinorOrientationSpec {
  keywords: [string, string, string, string]
  summary: string
  essence: string
  advice: string
  yesNo: YesNoVerdict
  energyScore: number
  daily: string
  love: string
  relationship: string
  money: string
  career: string
  choice: string
  healing: string
}

export interface MinorCardSpec {
  number: number
  roman: string
  nameKo: string
  nameEn: string
  astrology: string
  luckyColor: { name: string; hex: string }
  affirmation: string
  upright: MinorOrientationSpec
  reversed: MinorOrientationSpec
}

function toCategories(spec: MinorOrientationSpec): Record<BaseCategoryId, string> {
  return {
    daily: spec.daily,
    love: spec.love,
    relationship: spec.relationship,
    money: spec.money,
    career: spec.career,
    choice: spec.choice,
    healing: spec.healing,
  }
}

export function buildMinorSuit(
  suit: Exclude<SuitType, 'major'>,
  element: ElementType,
  specs: MinorCardSpec[]
): TarotCard[] {
  return specs.map((spec) => ({
    id: `${suit}-${String(spec.number).padStart(2, '0')}`,
    number: spec.number,
    roman: spec.roman,
    nameKo: spec.nameKo,
    nameEn: spec.nameEn,
    arcana: 'minor',
    suit,
    element,
    astrology: spec.astrology,
    luckyColor: spec.luckyColor,
    affirmation: spec.affirmation,
    upright: {
      keywords: spec.upright.keywords,
      summary: spec.upright.summary,
      essence: spec.upright.essence,
      advice: spec.upright.advice,
      yesNo: spec.upright.yesNo,
      energyScore: spec.upright.energyScore,
      categories: toCategories(spec.upright),
    },
    reversed: {
      keywords: spec.reversed.keywords,
      summary: spec.reversed.summary,
      essence: spec.reversed.essence,
      advice: spec.reversed.advice,
      yesNo: spec.reversed.yesNo,
      energyScore: spec.reversed.energyScore,
      categories: toCategories(spec.reversed),
    },
  }))
}
