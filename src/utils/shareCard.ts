import type { LangCode } from '../i18n/lang'
import { getCardDisplayName, getLocalizedCardContent } from '../i18n/cardsI18n'
import { UI_DICT } from '../i18n/ui'
import type { FullReadingResult } from './readingEngine'

const SHARE_LABELS: Record<
  LangCode,
  {
    header: string
    question: string
    note: string
    cards: string
    oracle: string
    overview: string
    affirmation: string
    luckyColor: string
    footerBrand: string
    reversedTag: string
    uprightTag: string
  }
> = {
  ko: {
    header: '✨ ARCANA ATELIER · 별빛 타로 리딩 결과 ✨',
    question: '질문',
    note: '💭 나의 이야기',
    cards: '🃏 뽑은 카드',
    oracle: '🔮 오라클 판정',
    overview: '🌙 핵심 총평',
    affirmation: '✦ 오늘의 확언',
    luckyColor: '✦ 행운 컬러',
    footerBrand: '별빛 타로 아틀리에',
    reversedTag: '역방향 ↺',
    uprightTag: '정방향 ✦',
  },
  en: {
    header: '✨ ARCANA ATELIER · Starlight Tarot Reading ✨',
    question: 'Question',
    note: '💭 My Note',
    cards: '🃏 Drawn Cards',
    oracle: '🔮 Oracle Verdict',
    overview: '🌙 Overview',
    affirmation: '✦ Affirmation',
    luckyColor: '✦ Lucky Color',
    footerBrand: 'Starlight Tarot Atelier',
    reversedTag: 'Reversed ↺',
    uprightTag: 'Upright ✦',
  },
  es: {
    header: '✨ ARCANA ATELIER · Lectura Tarot Estelar ✨',
    question: 'Pregunta',
    note: '💭 Mi nota',
    cards: '🃏 Cartas elegidas',
    oracle: '🔮 Veredicto',
    overview: '🌙 Resumen',
    affirmation: '✦ Afirmación',
    luckyColor: '✦ Color de suerte',
    footerBrand: 'Tarot Estelar Atelier',
    reversedTag: 'Invertida ↺',
    uprightTag: 'Al derecho ✦',
  },
  fr: {
    header: '✨ ARCANA ATELIER · Tirage Tarot Étoilé ✨',
    question: 'Question',
    note: '💭 Ma note',
    cards: '🃏 Cartes tirées',
    oracle: '🔮 Réponse',
    overview: '🌙 Synthèse',
    affirmation: '✦ Affirmation',
    luckyColor: '✦ Couleur chance',
    footerBrand: 'Tarot Étoilé Atelier',
    reversedTag: 'Inversée ↺',
    uprightTag: 'Endroit ✦',
  },
  ru: {
    header: '✨ ARCANA ATELIER · Расклад Звёздного Таро ✨',
    question: 'Вопрос',
    note: '💭 Моя заметка',
    cards: '🃏 Выбранные карты',
    oracle: '🔮 Ответ оракула',
    overview: '🌙 Общий итог',
    affirmation: '✦ Аффирмация',
    luckyColor: '✦ Цвет дня',
    footerBrand: 'Ателье Звёздного Таро',
    reversedTag: 'Перевёрнутая ↺',
    uprightTag: 'Прямая ✦',
  },
}

export function buildShareText(
  reading: FullReadingResult,
  userNote: string,
  lang: LangCode = reading.lang
): string {
  const s = SHARE_LABELS[lang]
  const ui = UI_DICT[lang]
  const cardsLine = reading.drawnCards
    .map(
      (d, idx) =>
        `${idx + 1}. [${d.slot.shortLabel}] ${getCardDisplayName(d.card, lang)} (${d.isReversed ? ui.reversed : ui.upright})`
    )
    .join('\n')

  const noteLine = userNote.trim() ? `\n${s.note}: "${userNote.trim()}"\n` : ''
  const yesNoLine = reading.yesNoSummary
    ? `\n${s.oracle}: ${reading.yesNoSummary.badgeLabel} (${reading.yesNoSummary.score}%)\n`
    : ''

  return [
    s.header,
    `${s.question}: ${reading.question.title}`,
    noteLine,
    `${s.cards} (${reading.question.spreadName})`,
    cardsLine,
    yesNoLine,
    s.overview,
    reading.overallTitle,
    reading.overallSummary,
    ``,
    `${s.affirmation}: "${reading.affirmation}"`,
    `${s.luckyColor}: ${reading.luckyColor.name}`,
  ]
    .filter((line) => line !== undefined)
    .join('\n')
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const words = text.split(' ')
  const lines: string[] = []
  let current = ''

  for (const word of words) {
    const test = current ? `${current} ${word}` : word
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current)
      current = word
      if (lines.length >= maxLines - 1) break
    } else {
      current = test
    }
  }
  if (current) {
    lines.push(current)
  }
  if (lines.length === maxLines && words.join(' ').length > lines.join(' ').length) {
    lines[maxLines - 1] = `${lines[maxLines - 1].slice(0, -1)}…`
  }
  return lines
}

export function downloadReadingShareImage(
  reading: FullReadingResult,
  userNote: string,
  lang: LangCode = reading.lang
): void {
  const s = SHARE_LABELS[lang]
  const width = 1080
  const height = 1350
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const bg = ctx.createLinearGradient(0, 0, width, height)
  bg.addColorStop(0, '#0D1020')
  bg.addColorStop(0.5, '#15162C')
  bg.addColorStop(1, '#0B0D18')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, width, height)

  const glow = ctx.createRadialGradient(width / 2, 340, 20, width / 2, 340, 480)
  glow.addColorStop(0, 'rgba(226, 185, 111, 0.18)')
  glow.addColorStop(1, 'rgba(226, 185, 111, 0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, width, height)

  ctx.strokeStyle = 'rgba(232, 198, 128, 0.55)'
  ctx.lineWidth = 2
  ctx.strokeRect(42, 42, width - 84, height - 84)
  ctx.strokeStyle = 'rgba(232, 198, 128, 0.22)'
  ctx.lineWidth = 1
  ctx.strokeRect(56, 56, width - 112, height - 112)

  const serifFont = lang === 'ko' ? '"Gowun Batang", Georgia, serif' : 'Georgia, serif'
  const sansFont = lang === 'ko' ? '"Noto Sans KR", sans-serif' : 'system-ui, -apple-system, sans-serif'

  ctx.textAlign = 'center'
  ctx.fillStyle = '#E6C278'
  ctx.font = '600 22px Cinzel, serif'
  ctx.fillText('✦  ARCANA ATELIER  ✦', width / 2, 114)

  ctx.fillStyle = '#F7F0E2'
  ctx.font = `700 36px ${serifFont}`
  const qLines = wrapText(ctx, reading.question.title, 860, 2)
  qLines.forEach((line, i) => {
    ctx.fillText(line, width / 2, 184 + i * 48)
  })

  let yCursor = 190 + qLines.length * 48

  if (userNote.trim()) {
    ctx.fillStyle = 'rgba(230, 194, 120, 0.85)'
    ctx.font = `400 24px ${sansFont}`
    const nLines = wrapText(ctx, `"${userNote.trim()}"`, 820, 2)
    nLines.forEach((line, i) => {
      ctx.fillText(line, width / 2, yCursor + 20 + i * 36)
    })
    yCursor += 30 + nLines.length * 36
  }

  const count = reading.drawnCards.length
  const cardW = count === 1 ? 280 : count === 2 ? 260 : 250
  const cardH = 340
  const gap = 32
  const totalW = count * cardW + (count - 1) * gap
  const startX = (width - totalW) / 2
  const cardY = yCursor + 24

  reading.drawnCards.forEach((d, idx) => {
    const x = startX + idx * (cardW + gap)
    ctx.fillStyle = '#181B33'
    ctx.strokeStyle = d.isReversed ? '#E091A3' : '#E6C278'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.roundRect(x, cardY, cardW, cardH, 18)
    ctx.fill()
    ctx.stroke()

    ctx.textAlign = 'center'
    ctx.fillStyle = 'rgba(230, 194, 120, 0.85)'
    ctx.font = `500 18px ${sansFont}`
    ctx.fillText(d.slot.shortLabel, x + cardW / 2, cardY + 46, cardW - 24)

    ctx.fillStyle = '#E6C278'
    ctx.font = '600 40px Cinzel, serif'
    ctx.fillText(d.card.roman, x + cardW / 2, cardY + 132)

    const cardName = getCardDisplayName(d.card, lang)
    const nameSize = cardName.length > 16 ? 20 : cardName.length > 12 ? 23 : 26
    ctx.fillStyle = '#F7F0E2'
    ctx.font = `700 ${nameSize}px ${serifFont}`
    ctx.fillText(cardName, x + cardW / 2, cardY + 214, cardW - 24)

    ctx.fillStyle = d.isReversed ? '#F2B0C0' : '#A9D6B8'
    ctx.font = `600 19px ${sansFont}`
    ctx.fillText(d.isReversed ? s.reversedTag : s.uprightTag, x + cardW / 2, cardY + 262, cardW - 24)

    const view = getLocalizedCardContent(d.card, d.isReversed, reading.question.categoryId, lang)
    ctx.fillStyle = 'rgba(247, 240, 226, 0.72)'
    ctx.font = `400 17px ${sansFont}`
    ctx.fillText(`#${view.keywords[0]}`, x + cardW / 2, cardY + 304, cardW - 24)
  })

  const sumY = cardY + cardH + 74
  ctx.textAlign = 'center'
  ctx.fillStyle = '#E6C278'
  ctx.font = `700 25px ${serifFont}`
  const titleLines = wrapText(ctx, reading.overallTitle, 880, 2)
  titleLines.forEach((line, i) => {
    ctx.fillText(line, width / 2, sumY + i * 38)
  })

  ctx.fillStyle = 'rgba(243, 238, 228, 0.88)'
  ctx.font = `400 23px ${sansFont}`
  const bodyLines = wrapText(ctx, reading.overallSummary, 880, 5)
  bodyLines.forEach((line, i) => {
    ctx.fillText(line, width / 2, sumY + titleLines.length * 38 + 26 + i * 38)
  })

  ctx.fillStyle = 'rgba(230, 194, 120, 0.14)'
  ctx.beginPath()
  ctx.roundRect(96, height - 210, width - 192, 92, 16)
  ctx.fill()

  ctx.fillStyle = '#F3D9A0'
  ctx.font = `600 22px ${serifFont}`
  const affLines = wrapText(ctx, `"${reading.affirmation}"`, 820, 2)
  affLines.forEach((line, i) => {
    ctx.fillText(line, width / 2, height - 166 + i * 32)
  })

  ctx.fillStyle = 'rgba(230, 194, 120, 0.55)'
  ctx.font = `500 18px ${sansFont}`
  ctx.fillText(
    `${s.luckyColor.replace('✦ ', '')}: ${reading.luckyColor.name}  ·  ${s.footerBrand}`,
    width / 2,
    height - 76
  )

  const link = document.createElement('a')
  link.download = `tarot-reading-${Date.now()}.png`
  link.href = canvas.toDataURL('image/png')
  link.click()
}
