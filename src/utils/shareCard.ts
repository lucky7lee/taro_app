import type { FullReadingResult } from './readingEngine'

export function buildShareText(reading: FullReadingResult, userNote: string): string {
  const cardsLine = reading.drawnCards
    .map(
      (d, idx) =>
        `${idx + 1}. [${d.slot.shortLabel}] ${d.card.nameKo} (${d.isReversed ? '역방향' : '정방향'})`
    )
    .join('\n')

  const noteLine = userNote.trim() ? `\n💭 나의 이야기: "${userNote.trim()}"\n` : ''
  const yesNoLine = reading.yesNoSummary
    ? `\n🔮 오라클 판정: ${reading.yesNoSummary.badgeLabel} (${reading.yesNoSummary.score}%)\n`
    : ''

  return [
    `✨ ARCANA ATELIER · 별빛 타로 리딩 결과 ✨`,
    `질문: ${reading.question.title}`,
    noteLine,
    `🃏 뽑은 카드 (${reading.question.spreadName})`,
    cardsLine,
    yesNoLine,
    `🌙 핵심 총평`,
    reading.overallTitle,
    reading.overallSummary,
    ``,
    `✦ 오늘의 확언: "${reading.affirmation}"`,
    `✦ 행운 컬러: ${reading.luckyColor.name}`,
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

export function downloadReadingShareImage(reading: FullReadingResult, userNote: string): void {
  const width = 1080
  const height = 1350
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  // Background gradient
  const bg = ctx.createLinearGradient(0, 0, width, height)
  bg.addColorStop(0, '#0D1020')
  bg.addColorStop(0.5, '#15162C')
  bg.addColorStop(1, '#0B0D18')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, width, height)

  // Subtle ambient glow
  const glow = ctx.createRadialGradient(width / 2, 340, 20, width / 2, 340, 480)
  glow.addColorStop(0, 'rgba(226, 185, 111, 0.18)')
  glow.addColorStop(1, 'rgba(226, 185, 111, 0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, width, height)

  // Gold border frame
  ctx.strokeStyle = 'rgba(232, 198, 128, 0.55)'
  ctx.lineWidth = 2
  ctx.strokeRect(42, 42, width - 84, height - 84)
  ctx.strokeStyle = 'rgba(232, 198, 128, 0.22)'
  ctx.lineWidth = 1
  ctx.strokeRect(56, 56, width - 112, height - 112)

  // Header
  ctx.textAlign = 'center'
  ctx.fillStyle = '#E6C278'
  ctx.font = '600 22px Cinzel, serif'
  ctx.fillText('✦  ARCANA ATELIER  ✦', width / 2, 114)

  ctx.fillStyle = '#F7F0E2'
  ctx.font = '700 38px "Gowun Batang", serif'
  const qLines = wrapText(ctx, reading.question.title, 860, 2)
  qLines.forEach((line, i) => {
    ctx.fillText(line, width / 2, 184 + i * 50)
  })

  let yCursor = 190 + qLines.length * 50

  if (userNote.trim()) {
    ctx.fillStyle = 'rgba(230, 194, 120, 0.85)'
    ctx.font = '400 24px "Noto Sans KR", sans-serif'
    const nLines = wrapText(ctx, `"${userNote.trim()}"`, 820, 2)
    nLines.forEach((line, i) => {
      ctx.fillText(line, width / 2, yCursor + 20 + i * 36)
    })
    yCursor += 30 + nLines.length * 36
  }

  // Cards Row
  const count = reading.drawnCards.length
  const cardW = count === 1 ? 260 : count === 2 ? 250 : 240
  const cardH = 340
  const gap = 36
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
    ctx.font = '500 20px "Noto Sans KR", sans-serif'
    ctx.fillText(d.slot.shortLabel, x + cardW / 2, cardY + 48)

    ctx.fillStyle = '#E6C278'
    ctx.font = '600 42px Cinzel, serif'
    ctx.fillText(d.card.roman, x + cardW / 2, cardY + 138)

    ctx.fillStyle = '#F7F0E2'
    ctx.font = '700 28px "Gowun Batang", serif'
    ctx.fillText(d.card.nameKo, x + cardW / 2, cardY + 218)

    ctx.fillStyle = d.isReversed ? '#F2B0C0' : '#A9D6B8'
    ctx.font = '600 20px "Noto Sans KR", sans-serif'
    ctx.fillText(d.isReversed ? '역방향 ↺' : '정방향 ✦', x + cardW / 2, cardY + 264)

    const data = d.isReversed ? d.card.reversed : d.card.upright
    ctx.fillStyle = 'rgba(247, 240, 226, 0.72)'
    ctx.font = '400 18px "Noto Sans KR", sans-serif'
    ctx.fillText(`#${data.keywords[0]}`, x + cardW / 2, cardY + 306)
  })

  // Summary Block
  const sumY = cardY + cardH + 74
  ctx.textAlign = 'center'
  ctx.fillStyle = '#E6C278'
  ctx.font = '700 26px "Gowun Batang", serif'
  const titleLines = wrapText(ctx, reading.overallTitle, 880, 2)
  titleLines.forEach((line, i) => {
    ctx.fillText(line, width / 2, sumY + i * 38)
  })

  ctx.fillStyle = 'rgba(243, 238, 228, 0.88)'
  ctx.font = '400 24px "Noto Sans KR", sans-serif'
  const bodyLines = wrapText(ctx, reading.overallSummary, 880, 5)
  bodyLines.forEach((line, i) => {
    ctx.fillText(line, width / 2, sumY + titleLines.length * 38 + 26 + i * 38)
  })

  // Affirmation Footer
  ctx.fillStyle = 'rgba(230, 194, 120, 0.14)'
  ctx.beginPath()
  ctx.roundRect(96, height - 210, width - 192, 92, 16)
  ctx.fill()

  ctx.fillStyle = '#F3D9A0'
  ctx.font = '600 23px "Gowun Batang", serif'
  const affLines = wrapText(ctx, `"${reading.affirmation}"`, 820, 2)
  affLines.forEach((line, i) => {
    ctx.fillText(line, width / 2, height - 166 + i * 32)
  })

  ctx.fillStyle = 'rgba(230, 194, 120, 0.55)'
  ctx.font = '500 18px "Noto Sans KR", sans-serif'
  ctx.fillText(
    `행운 컬러: ${reading.luckyColor.name}  ·  별빛 타로 아틀리에`,
    width / 2,
    height - 76
  )

  const link = document.createElement('a')
  link.download = `tarot-reading-${Date.now()}.png`
  link.href = canvas.toDataURL('image/png')
  link.click()
}
