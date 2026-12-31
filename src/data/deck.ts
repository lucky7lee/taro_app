import type { TarotCard } from '../types/tarot'
import { MAJOR_ARCANA_PART_1 } from './majorArcanaPart1'
import { MAJOR_ARCANA_PART_2 } from './majorArcanaPart2'
import { MINOR_WANDS } from './minorWands'
import { MINOR_CUPS } from './minorCups'
import { MINOR_SWORDS } from './minorSwords'
import { MINOR_PENTACLES } from './minorPentacles'
import { hydrateCardWithAllCategories } from './extendedCategories'

const RAW_DECK: TarotCard[] = [
  ...MAJOR_ARCANA_PART_1,
  ...MAJOR_ARCANA_PART_2,
  ...MINOR_WANDS,
  ...MINOR_CUPS,
  ...MINOR_SWORDS,
  ...MINOR_PENTACLES,
]

export const TAROT_DECK: TarotCard[] = RAW_DECK.map(hydrateCardWithAllCategories)

export const TAROT_CARD_MAP: Record<string, TarotCard> = Object.fromEntries(
  TAROT_DECK.map((card) => [card.id, card])
)

export function getCardById(id: string): TarotCard | undefined {
  return TAROT_CARD_MAP[id]
}

export const SUIT_META = {
  major: {
    labelKo: '메이저 아르카나',
    labelEn: 'Major Arcana',
    elementKo: '영혼 · 운명',
    color: '#E6C278',
    description: '삶의 굵직한 전환점과 운명적 메시지를 담는 22장의 핵심 카드',
  },
  wands: {
    labelKo: '완드 (지팡이)',
    labelEn: 'Wands · Fire',
    elementKo: '불 · 열정과 행동',
    color: '#E38457',
    description: '열정, 추진력, 창의성, 도전과 의지를 상징하는 불의 원소',
  },
  cups: {
    labelKo: '컵 (성배)',
    labelEn: 'Cups · Water',
    color: '#7BB8E6',
    elementKo: '물 · 감정과 사랑',
    description: '사랑, 감정, 직관, 공감과 인간관계를 비추는 물의 원소',
  },
  swords: {
    labelKo: '소드 (검)',
    labelEn: 'Swords · Air',
    elementKo: '공기 · 지성과 결단',
    color: '#B4C3DE',
    description: '생각, 진실, 소통, 갈등 해결과 명쾌한 결단을 다루는 공기의 원소',
  },
  pentacles: {
    labelKo: '펜타클 (동전)',
    labelEn: 'Pentacles · Earth',
    elementKo: '흙 · 재물과 현실',
    color: '#79C498',
    description: '재물, 일, 건강, 성실한 결실과 안정을 상징하는 흙의 원소',
  },
} as const

export const ELEMENT_META = {
  fire: { labelKo: '불 (Fire)', symbol: '🜂', trait: '열정 · 추진력 · 창조', color: '#E38457' },
  water: { labelKo: '물 (Water)', symbol: '🜄', trait: '감정 · 직관 · 교감', color: '#7BB8E6' },
  air: { labelKo: '공기 (Air)', symbol: '🜁', trait: '지성 · 진실 · 결단', color: '#B4C3DE' },
  earth: { labelKo: '흙 (Earth)', symbol: '🜃', trait: '현실 · 재물 · 결실', color: '#79C498' },
  spirit: { labelKo: '영혼 (Spirit)', symbol: '✦', trait: '운명 · 각성 · 전환', color: '#E6C278' },
} as const
