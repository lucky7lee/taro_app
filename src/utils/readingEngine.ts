import type {
  CategoryId,
  DrawnCard,
  ElementType,
  PositionRole,
  TarotCard,
  TarotQuestion,
  YesNoVerdict,
} from '../types/tarot'
import { ELEMENT_META, SUIT_META } from '../data/deck'
import { SPECIAL_PAIRS, SPECIAL_TRIADS } from '../data/tarotCombinations'
import type { LangCode } from '../i18n/lang'
import {
  getCardDisplayName,
  getLocalizedCardContent,
  getLocalizedElementMeta,
  getLocalizedSuitMeta,
} from '../i18n/cardsI18n'
import { READING_I18N } from '../i18n/readingI18n'

export interface PositionReading {
  slotIndex: number
  slotLabel: string
  slotDescription: string
  cardName: string
  cardNameKo: string
  cardNameEn: string
  isReversed: boolean
  headline: string
  roleLead: string
  categoryInsight: string
  essence: string
  advice: string
  keywords: string[]
  energyScore: number
}

export interface YesNoSummary {
  verdict: YesNoVerdict
  badgeLabel: string
  title: string
  description: string
  score: number
}

export interface OptionComparisonSummary {
  winner: 'A' | 'B' | 'tie'
  title: string
  optionALabel: string
  optionBLabel: string
  optionAScore: number
  optionBScore: number
  explanation: string
}

export interface SynergyInsight {
  tag: string
  title: string
  body: string
}

export interface TimingForecast {
  windowLabel: string
  paceLabel: string
  detail: string
}

export interface ShadowCardInsight {
  card: TarotCard
  isReversed: boolean
  headline: string
  message: string
}

export interface ElementBalanceItem {
  element: Exclude<ElementType, 'spirit'>
  label: string
  symbol: string
  color: string
  count: number
  pct: number
}

export interface AstrologyInsight {
  planets: string[]
  title: string
  body: string
}

export interface FullReadingResult {
  lang: LangCode
  question: TarotQuestion
  drawnCards: DrawnCard[]
  overallTitle: string
  overallSummary: string
  overallScore: number
  dominantElement: ElementType
  elementBalance: ElementBalanceItem[]
  missingElements: ElementType[]
  missingElementAdvice: string
  astrologyInsight: AstrologyInsight
  timingForecast: TimingForecast
  shadowCardInsight?: ShadowCardInsight
  positionReadings: PositionReading[]
  yesNoSummary?: YesNoSummary
  optionComparison?: OptionComparisonSummary
  synergies: SynergyInsight[]
  doGuide: string
  dontGuide: string
  actionSteps: string[]
  luckyColor: { name: string; hex: string }
  luckyNumber: number
  luckyDirection: string
  affirmation: string
  combinationCountLabel: string
}

const ROLE_LEAD_TEMPLATES_KO: Record<PositionRole, { upright: string; reversed: string }> = {
  overview: { upright: '지금 이 질문을 가장 선명하게 관통하는 중심 기운은', reversed: '지금 흐름에서 먼저 짚고 넘어가야 할 숨은 과제는' },
  past: { upright: '지금 상황에 이르게 된 지나온 배경과 뿌리에는', reversed: '아직 완전히 정리되지 않고 남아 있는 과거의 여운에는' },
  present: { upright: '현재 당신이 서 있는 자리와 가장 뚜렷한 흐름은', reversed: '지금 이 순간 흐름이 잠시 주춤하거나 조율이 필요한 지점은' },
  future: { upright: '현재의 기운이 자연스럽게 이어지며 다가올 다음 장면은', reversed: '다가올 흐름에서 미리 대비하고 방향을 다듬어야 할 변수는' },
  advice: { upright: '카드가 지금 당신에게 가장 다정하고 명쾌하게 건네는 해법은', reversed: '막힌 흐름을 풀기 위해 지금 내려놓거나 전환해야 할 태도는' },
  obstacle: { upright: '진행 과정에서 미리 살피고 지혜롭게 넘어야 할 핵심 변수는', reversed: '겉으로 잘 보이지 않지만 속으로 피로나 브레이크가 되는 요소는' },
  luck: { upright: '기분 좋은 행운과 돌파구를 열어줄 가장 빛나는 포인트는', reversed: '놓치기 쉽지만 시선을 조금만 바꾸면 행운으로 돌아설 단서는' },
  surface: { upright: '겉으로 드러나는 태도와 의식적으로 보여지는 모습은', reversed: '겉으로 보이는 표정이나 말투 뒤에 살짝 어긋나 있는 부분은' },
  inner: { upright: '쉽게 꺼내지 못하지만 마음 가장 깊은 곳에 자리한 진심은', reversed: '스스로도 인정하기 망설이거나 억누르고 있는 내면의 속마음은' },
  hidden: { upright: '아직 눈에 띄지 않았지만 흐름을 좌우하는 결정적인 숨은 변수는', reversed: '무심코 지나치기 쉬운 그림자이자 미리 점검해야 할 숨은 요인은' },
  optionA: { upright: '첫 번째 선택지(A)로 나아갔을 때 펼쳐지는 주된 흐름은', reversed: '첫 번째 선택지(A)를 택했을 때 마주하기 쉬운 고민과 변수는' },
  optionB: { upright: '두 번째 선택지(B)로 나아갔을 때 열리는 주된 에너지는', reversed: '두 번째 선택지(B)를 택했을 때 감안해야 할 리스크와 과제는' },
  yesno: { upright: '당신의 질문에 대해 카드가 비추는 직접적인 방향성은', reversed: '지금 바로 움직이기 전에 카드가 먼저 건네는 신중한 신호는' },
  morning: { upright: '하루를 여는 오전 시간대에 감도는 첫 기운은', reversed: '오전 시간대에 호흡을 고르며 조심스럽게 챙겨야 할 부분은' },
  afternoon: { upright: '가장 활발하게 움직이는 오후 시간대의 핵심 전개는', reversed: '오후 시간대에 페이스가 흔들리지 않도록 살필 변수는' },
  evening: { upright: '하루를 마무리하는 저녁과 밤에 남게 될 여운은', reversed: '저녁 시간대에 무리하지 않고 부드럽게 정리해야 할 기운은' },
  self: { upright: '이 관계와 상황 속에서 현재 당신의 마음가짐과 위치는', reversed: '현재 당신 스스로도 모르게 긴장하거나 망설이고 있는 지점은' },
  other: { upright: '상대방이 지금 품고 있는 시선과 다가오는 온도는', reversed: '상대방이 겉으로 쉽게 드러내지 못하거나 주저하고 있는 속사정은' },
  outcome: { upright: '이 흐름이 모여 최종적으로 도달하게 될 결실의 모습은', reversed: '최종 결과를 더 좋게 만들기 위해 끝까지 챙겨야 할 마지막 조건은' },
  timing: { upright: '흐름이 움직이고 결정적 계기가 열리는 타이밍의 결은', reversed: '서두르기보다 시기를 한 템포 조율하며 기다려야 할 신호는' },
  environment: { upright: '당신을 둘러싼 공간과 주변 환경이 전해주는 기운은', reversed: '현재 주변 환경이나 외부 분위기에서 살짝 정리할 요소는' },
  foundation: { upright: '이 상황을 든든히 받치고 있는 가장 근본적인 토대는', reversed: '앞으로 나아가기 전에 먼저 단단히 보강해야 할 기초 기반은' },
  healthState: { upright: '지금 내 몸과 생활 리듬이 보여주고 있는 컨디션 신호는', reversed: '무심코 지나쳤지만 몸이 휴식과 돌봄을 요청하는 피로 신호는' },
  strategy: { upright: '원하는 결과를 가장 영리하게 끌어당길 핵심 전략은', reversed: '효율을 떨어뜨리는 기존 방식에서 과감히 바꿀 전략 포인트는' },
}

const ELEMENT_DIGNITY_MATRIX_KO: Record<string, { relation: string; title: string; body: string }> = {
  'fire+fire': { relation: '동원소 증폭', title: '불 × 불 · 멈추지 않는 열정과 추진력', body: '행동력과 의지가 매우 강하게 증폭되어 있습니다. 정체된 상황을 단숨에 돌파하는 힘이 탁월하지만, 성급함으로 과열되지 않게 호흡만 조절하면 압도적 성과를 냅니다.' },
  'water+water': { relation: '동원소 증폭', title: '물 × 물 · 깊고 섬세한 감정의 공명', body: '감수성과 직관, 정서적 유대가 매우 짙게 흐릅니다. 차가운 계산보다 진심과 공감의 언어가 훨씬 크게 작용하며, 속마음을 솔직히 나눌수록 깊은 치유와 연결이 일어납니다.' },
  'air+air': { relation: '동원소 증폭', title: '공기 × 공기 · 명철한 지성과 결단', body: '이성적 분석, 대화, 명확한 판단이 흐름을 주도합니다. 본질을 꿰뚫는 통찰이 뛰어나지만 생각이 과열되어 망설이지 않도록 작은 실행으로 연결하세요.' },
  'earth+earth': { relation: '동원소 증폭', title: '흙 × 흙 · 흔들림 없는 현실과 결실', body: '눈에 보이고 손에 잡히는 실속과 안정감이 중심을 잡습니다. 빠르진 않아도 가장 확실하고 오래가는 재물·성과·신뢰가 차곡차곡 쌓이는 든든한 에너지입니다.' },
  'fire+air': { relation: '상생 (Friendly)', title: '불 × 공기 · 바람을 타고 번지는 불꽃 (상생)', body: '전통 타로에서 가장 역동적인 상생 궁합입니다. 명쾌한 아이디어(공기)가 뜨거운 실행력(불)을 만나 막힘없이 뻗어나가며, 소통과 추진이 동시에 빛납니다.' },
  'water+earth': { relation: '상생 (Friendly)', title: '물 × 흙 · 대지를 적셔 꽃피우는 비옥함 (상생)', body: '따뜻한 진심(물)이 든든한 토양(흙)에 스며들어 가장 풍요롭고 오래가는 결실을 맺는 상생 궁합입니다. 사랑은 깊은 신뢰로, 일과 재물은 안정적 성장으로 이어집니다.' },
  'fire+earth': { relation: '중립 조화 (Neutral)', title: '불 × 흙 · 열정을 현실로 빚어내는 균형', body: '뜨거운 의욕(불)이 차분한 현실 감각(흙)을 만나 반짝하고 사라지지 않는 실질적 결과물로 굳어집니다. 속도와 안정의 리듬을 맞추면 탄탄한 성취가 따릅니다.' },
  'water+air': { relation: '중립 조화 (Neutral)', title: '물 × 공기 · 가슴과 머리의 섬세한 대화', body: '마음의 끌림(물)과 이성적 판단(공기)이 나란히 놓였습니다. 감정을 부드러운 말로 풀어내고, 냉정한 논리에 따뜻한 배려를 더할 때 가장 현명한 답이 나옵니다.' },
  'fire+water': { relation: '상극 긴장 (Opposing)', title: '불 × 물 · 뜨거운 열정과 깊은 감정의 증기 (긴장·전환)', body: '직진하려는 불꽃과 지키려는 물결이 만나 감정 기복이나 내적 갈등이 생기기 쉽습니다. 그러나 이 긴장을 잘 조율하면 가장 강렬한 낭만과 창조적 돌파구로 승화됩니다.' },
  'air+earth': { relation: '상극 긴장 (Opposing)', title: '공기 × 흙 · 이상적 계획과 현실적 무게의 조율 (긴장·전환)', body: '빠르게 바꾸려는 생각(공기)과 안전하게 지키려는 현실(흙)이 팽팽히 맞섭니다. 머릿속 이상을 한 단계씩 현실 조건에 맞춰 다듬으면 단단한 전략이 완성됩니다.' },
}

const ORIENTATION_FLOW_1_KO: Record<string, { title: string; body: string }> = {
  U: { title: '정방향 에너지 · 막힘없이 열린 흐름', body: '카드가 정방향으로 놓여 본래의 기운이 자연스럽고 투명하게 작동합니다. 불필요한 의심보다 흐름을 믿고 당당히 나아가기 좋습니다.' },
  R: { title: '역방향 에너지 · 내면 점검과 속도 조절', body: '카드가 역방향으로 놓인 것은 나쁜 예언이 아니라 "밖으로 밀어붙이기 전에 숨은 변수나 내면의 컨디션을 먼저 챙기라"는 다정한 보호 신호입니다.' },
}

const ORIENTATION_FLOW_2_KO: Record<string, { title: string; body: string }> = {
  UU: { title: '정 → 정 · 막힘없이 이어지는 순방향 흐름', body: '두 카드 모두 정방향으로 열려 에너지의 저항이 적습니다. 의도한 방향대로 자연스럽고 매끄럽게 흘러가는 긍정적 리듬입니다.' },
  UR: { title: '정 → 역 · 좋은 출발 뒤 챙겨야 할 후반 변수', body: '초반의 기운은 밝지만 후반부에 망설임이나 숨은 변수가 놓여 있습니다. 방심하지 않고 디테일과 페이스를 챙기면 흐름을 끝까지 지킵니다.' },
  RU: { title: '역 → 정 · 초반의 답답함을 딛고 열리는 반전', body: '처음에는 막히거나 조심스러웠던 기운이 뒤로 갈수록 시원하게 풀리며 정방향으로 회복됩니다. 고비를 넘길수록 상황이 유리해집니다.' },
  RR: { title: '역 → 역 · 잠시 멈춰 내면을 정비하는 리셋 구간', body: '두 카드 모두 역방향으로 놓여 지금은 속도를 늦추고 내면의 기준과 현실 조건을 재정비할 때입니다. 점검 뒤에 움직이면 훨씬 안전합니다.' },
}

const ORIENTATION_FLOW_3_KO: Record<string, { title: string; body: string }> = {
  UUU: { title: '정 → 정 → 정 · 처음부터 끝까지 순풍 아크', body: '세 장 모두 정방향으로 정렬되어 에너지가 맑고 곧게 흐릅니다. 열린 순풍을 믿고 자신 있게 추진해도 좋은 최상의 리듬입니다.' },
  UUR: { title: '정 → 정 → 역 · 순조로운 전개 끝, 마무리 점검', body: '초·중반 흐름은 탄탄하지만 마지막 단계에서 방심하거나 마무리가 느슨해지지 않도록 끝까지 디테일을 챙기는 것이 핵심입니다.' },
  URU: { title: '정 → 역 → 정 · 중간 변수를 넘어 해피엔딩으로', body: '시작과 끝이 모두 밝고 중간에 잠시 흔들리는 고비가 끼어 있습니다. 중간 변수를 유연하게 넘기면 결국 원하던 좋은 결실에 닿습니다.' },
  RUU: { title: '역 → 정 → 정 · 정체를 깨고 힘차게 상승하는 반등', body: '지금까지의 답답함과 망설임이 걷히고, 중반 이후부터 기운이 확연히 밝아지며 힘차게 풀려나가는 매우 기분 좋은 상승 곡선입니다.' },
  RUR: { title: '역 → 정 → 역 · 잠깐의 숨통 뒤 신중한 재정비', body: '중간에 긍정적 가능성과 힌트가 비치지만 전후로 조율할 과제가 남아 있습니다. 단기 승부보다 차분히 내실을 다지며 단계를 밟아가세요.' },
  RRU: { title: '역 → 역 → 정 · 긴 고민 끝 마침내 열리는 돌파구', body: '초·중반에는 다소 조심스러운 과정을 지나지만 마지막 카드가 정방향으로 환하게 열리며 마침내 해답과 결실이 찾아오는 극적인 회복 흐름입니다.' },
  URR: { title: '정 → 역 → 역 · 초반 의욕에 비해 속도 조절 필요', body: '시작은 좋았지만 갈수록 피로가 쌓이거나 변수가 늘어날 수 있습니다. 무리하게 밀기보다 중간에 멈춰 계획을 현실적으로 다듬으세요.' },
  RRR: { title: '역 → 역 → 역 · 겉보다 속을 먼저 돌보는 전환 신호', body: '세 장 모두 역방향이 나온 것은 억지로 밖에서 밀어붙이기보다 잠시 멈춰 근본 방향과 내면의 피로부터 살피라는 명확한 보호 메시지입니다.' },
}

const MISSING_ELEMENT_TIPS_KO: Record<ElementType, string> = {
  fire: '열정·실행(불)의 기운이 적습니다. 고민만 길어지지 않도록 오늘 아주 작은 행동 하나를 바로 실행해 불씨를 켜 보세요.',
  water: '감정·공감(물)의 기운이 적습니다. 효율과 논리도 좋지만, 내 마음의 기분과 상대의 감정을 부드럽게 살피는 온기를 더해 보세요.',
  air: '이성·소통(공기)의 기운이 적습니다. 감이나 분위기에만 맡기지 말고 생각을 글로 정리하거나 솔직한 대화를 나누면 훨씬 선명해집니다.',
  earth: '현실·기반(흙)의 기운이 적습니다. 멋진 구상과 감정을 실제 일정, 예산, 구체적인 루틴으로 바닥에 단단히 고정해 보세요.',
  spirit: '운명적 관점보다 지금 일상의 주체적 선택이 중요한 시기입니다.',
}

const PLANET_THEMES_KO: Array<{ key: string; label: string; trait: string }> = [
  { key: '태양', label: '태양 (활력·성공)', trait: '숨김없는 진실과 당당한 자신감이 흐름을 환하게 밝히는 시기입니다.' },
  { key: '달', label: '달 (직관·감수성)', trait: '겉으로 드러난 말보다 내면의 감정선과 직관이 훨씬 정확하게 작동합니다.' },
  { key: '금성', label: '금성 (사랑·풍요)', trait: '사랑, 미적 감각, 관계의 조화와 경제적 풍요가 자연스럽게 끌어당겨집니다.' },
  { key: '화성', label: '화성 (추진·돌파)', trait: '과감한 결단과 행동력이 정체된 판을 시원하게 흔들어 돌파합니다.' },
  { key: '수성', label: '수성 (소통·지성)', trait: '대화, 정보력, 계약, 학습과 빠른 판단력이 핵심 열쇠가 됩니다.' },
  { key: '목성', label: '목성 (확장·행운)', trait: '시야를 넓히고 긍정적으로 도전할수록 운의 그릇이 크게 확장됩니다.' },
  { key: '토성', label: '토성 (기반·책임)', trait: '시간을 들여 단단히 쌓아 올린 성실함과 원칙이 결국 가장 오래 남습니다.' },
  { key: '천왕성', label: '천왕성 (혁신·전환)', trait: '예상 밖의 신선한 변화와 기존 틀을 깨는 깨달음이 길을 엽니다.' },
  { key: '해왕성', label: '해왕성 (영감·치유)', trait: '예술적 영감과 깊은 공감, 그리고 마음을 어루만지는 치유의 기운이 흐릅니다.' },
  { key: '명왕성', label: '명왕성 (재탄생·각성)', trait: '오래된 껍질을 벗고 한 차원 높은 새 국면으로 완전히 탈바꿈하는 힘입니다.' },
]

function hasBatchim(text: string): boolean {
  const trimmed = text.trim()
  if (!trimmed) return false
  const last = trimmed[trimmed.length - 1]
  const code = last.charCodeAt(0)
  if (code >= 0xac00 && code <= 0xd7a3) return (code - 0xac00) % 28 !== 0
  return /[013678]$/.test(trimmed)
}

function josa(text: string, withBatchim: string, withoutBatchim: string): string {
  return hasBatchim(text) ? withBatchim : withoutBatchim
}

function verdictToScore(verdict: YesNoVerdict): number {
  switch (verdict) {
    case 'strong_yes': return 92
    case 'soft_yes': return 74
    case 'neutral': return 52
    case 'soft_no': return 32
    case 'strong_no': return 16
  }
}

function buildYesNoSummary(drawnCards: DrawnCard[], lang: LangCode): YesNoSummary {
  const weights = drawnCards.length === 3 ? [0.25, 0.3, 0.45] : drawnCards.length === 2 ? [0.55, 0.45] : [1]
  const weightedScore = Math.round(
    drawnCards.reduce((acc, item, idx) => {
      const data = item.isReversed ? item.card.reversed : item.card.upright
      const combined = verdictToScore(data.yesNo) * 0.65 + data.energyScore * 0.35
      return acc + combined * weights[idx]
    }, 0)
  )

  const verdict: YesNoVerdict =
    weightedScore >= 80
      ? 'strong_yes'
      : weightedScore >= 64
        ? 'soft_yes'
        : weightedScore >= 48
          ? 'neutral'
          : weightedScore >= 33
            ? 'soft_no'
            : 'strong_no'

  if (lang !== 'ko') {
    const t = READING_I18N[lang].yesNo[verdict]
    return { verdict, badgeLabel: t.badgeLabel, title: t.title, description: t.description, score: weightedScore }
  }

  if (verdict === 'strong_yes') {
    return { verdict, badgeLabel: '강한 YES', title: '확신을 가지고 나아가도 좋은 긍정 신호입니다', description: '카드의 에너지가 명쾌하게 열려 있습니다. 망설임으로 타이밍을 놓치기보다 당신의 의지를 믿고 한 걸음 내디뎌 보세요.', score: weightedScore }
  }
  if (verdict === 'soft_yes') {
    return { verdict, badgeLabel: '부드러운 YES', title: '긍정적인 방향이지만 작은 디테일을 챙기면 더 좋습니다', description: '전반적인 흐름이 당신 편을 향하고 있습니다. 핵심 조건 한두 가지만 차분히 점검하며 진행하면 만족스러운 결과를 얻습니다.', score: weightedScore }
  }
  if (verdict === 'neutral') {
    return { verdict, badgeLabel: '신중한 보류 · WAIT', title: '지금 즉답을 내리기보다 조금 더 지켜볼 타이밍입니다', description: '긍정과 신중 에너지가 팽팽하게 맞물려 있습니다. 아직 드러나지 않은 정보가 있거나 타이밍을 조금 늦췄을 때 훨씬 유리한 조건이 열립니다.', score: weightedScore }
  }
  if (verdict === 'soft_no') {
    return { verdict, badgeLabel: '완곡한 NO', title: '지금 방식 그대로는 아쉬움이 남을 수 있어 재검토가 좋습니다', description: '현재의 타이밍이나 조건에 숨은 변수가 있습니다. 방향을 수정하거나 준비를 보완한 뒤 다시 움직이는 편이 현명합니다.', score: weightedScore }
  }
  return { verdict, badgeLabel: '단호한 NO', title: '지금은 멈추고 나를 보호하는 선택이 가장 현명합니다', description: '무리하게 진행하면 에너지 소모나 아쉬운 변수가 클 가능성이 높습니다. 잠시 멈추고 더 안전한 대안을 찾아보세요.', score: weightedScore }
}

function buildOptionComparison(
  drawnCards: DrawnCard[],
  categoryId: CategoryId,
  lang: LangCode
): OptionComparisonSummary | undefined {
  const slotA = drawnCards.find((d) => d.slot.role === 'optionA')
  const slotB = drawnCards.find((d) => d.slot.role === 'optionB')
  if (!slotA || !slotB) return undefined

  const rawA = slotA.isReversed ? slotA.card.reversed : slotA.card.upright
  const rawB = slotB.isReversed ? slotB.card.reversed : slotB.card.upright
  const viewA = getLocalizedCardContent(slotA.card, slotA.isReversed, categoryId, lang)
  const viewB = getLocalizedCardContent(slotB.card, slotB.isReversed, categoryId, lang)

  const scoreA = rawA.energyScore
  const scoreB = rawB.energyScore
  const diff = scoreA - scoreB

  const revShort = lang === 'ko' ? '역' : READING_I18N[lang].reversedShort
  const optionALabel = `${slotA.slot.shortLabel} · ${viewA.name}${slotA.isReversed ? `(${revShort})` : ''}`
  const optionBLabel = `${slotB.slot.shortLabel} · ${viewB.name}${slotB.isReversed ? `(${revShort})` : ''}`

  if (Math.abs(diff) <= 6) {
    if (lang !== 'ko') {
      const tie = READING_I18N[lang].optionTie(
        slotA.slot.shortLabel,
        viewA.keywords[0],
        slotB.slot.shortLabel,
        viewB.keywords[0]
      )
      return {
        winner: 'tie',
        title: tie.title,
        optionALabel,
        optionBLabel,
        optionAScore: scoreA,
        optionBScore: scoreB,
        explanation: tie.explanation,
      }
    }
    return {
      winner: 'tie',
      title: '두 선택지의 에너지가 팽팽하게 균형을 이루고 있습니다',
      optionALabel,
      optionBLabel,
      optionAScore: scoreA,
      optionBScore: scoreB,
      explanation: `두 길 모두 장단점이 뚜렷합니다. ${slotA.slot.shortLabel}${josa(slotA.slot.shortLabel, '은', '는')} '${viewA.keywords[0]}'의 결을, ${slotB.slot.shortLabel}${josa(slotB.slot.shortLabel, '은', '는')} '${viewB.keywords[0]}'의 결을 띠니 지금 내 마음이 더 편안히 끌리는 가치에 무게를 두세요.`,
    }
  }

  const winner = diff > 0 ? 'A' : 'B'
  const winItem = winner === 'A' ? slotA : slotB
  const loseItem = winner === 'A' ? slotB : slotA
  const winView = winner === 'A' ? viewA : viewB
  const loseView = winner === 'A' ? viewB : viewA

  if (lang !== 'ko') {
    const res = READING_I18N[lang].optionWin(
      winItem.slot.shortLabel,
      winView.name,
      winItem.isReversed,
      winView.keywords[0],
      winView.keywords[1],
      loseItem.slot.shortLabel,
      loseView.name,
      loseView.keywords[0]
    )
    return {
      winner,
      title: res.title,
      optionALabel,
      optionBLabel,
      optionAScore: scoreA,
      optionBScore: scoreB,
      explanation: res.explanation,
    }
  }

  return {
    winner,
    title: `${winItem.slot.shortLabel} 쪽에 훨씬 밝고 순조로운 기운이 실려 있습니다`,
    optionALabel,
    optionBLabel,
    optionAScore: scoreA,
    optionBScore: scoreB,
    explanation: `${winItem.slot.shortLabel}의 '${winView.name}(${winItem.isReversed ? '역방향' : '정방향'})'${josa(winView.name, '은', '는')} '${winView.keywords[0]}'와 '${winView.keywords[1]}'의 흐름을 열어줍니다. 반면 ${loseItem.slot.shortLabel}의 '${loseView.name}'${josa(loseView.name, '은', '는')} '${loseView.keywords[0]}'에 따른 변수가 커 보이므로 현재 시점에서는 ${winItem.slot.shortLabel} 쪽이 더 유리합니다.`,
  }
}

function buildAstrologyInsight(drawnCards: DrawnCard[], categoryId: CategoryId, lang: LangCode): AstrologyInsight {
  const planets = lang === 'ko' ? PLANET_THEMES_KO : READING_I18N[lang].planets
  const matched: Array<{ label: string; trait: string }> = []
  const seen = new Set<string>()
  for (const d of drawnCards) {
    for (const p of planets) {
      if (d.card.astrology.includes(p.key) && !seen.has(p.key)) {
        seen.add(p.key)
        matched.push({ label: p.label, trait: p.trait })
      }
    }
  }

  if (matched.length === 0) {
    const primary = drawnCards[drawnCards.length - 1]
    const primaryView = getLocalizedCardContent(primary.card, primary.isReversed, categoryId, lang)
    const elMeta = getLocalizedElementMeta(primary.card.element, lang)
    if (lang !== 'ko') {
      const fb = READING_I18N[lang].astrologyFallback(primaryView.astrology, elMeta.trait)
      return { planets: [primaryView.astrology], title: fb.title, body: fb.body }
    }
    return {
      planets: [primary.card.astrology],
      title: `${primary.card.astrology} · ${elMeta.trait}`,
      body: `이번 스프레드에는 '${primary.card.astrology}'의 별빛 기운이 중심을 잡고 있습니다. ${elMeta.trait}의 감각을 살려 움직일 때 가장 자연스럽게 운이 열립니다.`,
    }
  }

  if (matched.length === 1) {
    return {
      planets: [matched[0].label],
      title: lang === 'ko' ? `${matched[0].label}의 점성학 기운` : READING_I18N[lang].astrologySingle(matched[0].label),
      body: matched[0].trait,
    }
  }

  const p1 = matched[0].label.split(' ')[0]
  const p2 = matched[1].label.split(' ')[0]
  return {
    planets: matched.slice(0, 3).map((m) => m.label),
    title: lang === 'ko' ? `${p1} × ${p2} 행성 공명` : READING_I18N[lang].astrologyPair(p1, p2),
    body: lang === 'ko' ? `${matched[0].trait} 여기에 ${matched[1].trait}` : `${matched[0].trait} ${matched[1].trait}`,
  }
}

function buildTimingForecast(drawnCards: DrawnCard[], dominantElement: ElementType, lang: LangCode): TimingForecast {
  const reversedCount = drawnCards.filter((d) => d.isReversed).length
  const majorCount = drawnCards.filter((d) => d.card.arcana === 'major').length
  const hasSlow = reversedCount >= Math.ceil(drawnCards.length / 2)

  if (lang !== 'ko') {
    const t = READING_I18N[lang].timing
    if (majorCount === drawnCards.length && drawnCards.length >= 2) {
      return hasSlow ? t.majorSlow : t.majorFast
    }
    const elKey: Exclude<ElementType, 'spirit'> =
      dominantElement === 'spirit' ? 'earth' : dominantElement
    return hasSlow ? t.byElement[elKey].slow : t.byElement[elKey].fast
  }

  if (majorCount === drawnCards.length && drawnCards.length >= 2) {
    return {
      windowLabel: hasSlow ? '내면 정리 후 찾아올 결정적 전환기' : '운명적 분기점 · 곧 찾아올 변화',
      paceLabel: hasSlow ? '숙성 후 전환' : '운명적 타이밍',
      detail: '메이저 아르카나가 흐름을 주도하고 있어 단순한 날짜보다 "준비된 순간"에 맞춰 전환점이 열립니다. 주변에서 반복되는 신호와 우연을 유심히 살펴보세요.',
    }
  }

  switch (dominantElement) {
    case 'fire':
      return { windowLabel: hasSlow ? '2~4주 내 (속도 조절 후 전개)' : '수일 ~ 2주 이내 (빠른 전개)', paceLabel: hasSlow ? '다소 지연된 점화' : '매우 빠름 · 즉각적', detail: '불(완드)의 기운이 중심이라 변화가 매우 빠르게 찾아옵니다. 망설이기보다 기회가 보일 때 민첩하게 움직일수록 타이밍을 잡기 좋습니다.' }
    case 'air':
      return { windowLabel: hasSlow ? '3~6주 내 (정보 정리 후 결론)' : '1~4주 이내 (결단 직후 급진전)', paceLabel: hasSlow ? '검토 후 진행' : '빠르고 명쾌함', detail: '공기(소드)의 기운이 강해 결정이나 대화가 오가는 순간 빠르게 판이 정리됩니다. 명확한 소통이 시기를 앞당기는 열쇠입니다.' }
    case 'water':
      return { windowLabel: hasSlow ? '1~3개월 내 (감정 숙성 필요)' : '2주 ~ 한 계절(1~2개월)', paceLabel: hasSlow ? '천천히 스며듦' : '부드러운 숙성', detail: '물(컵)의 흐름은 억지로 재촉할수록 멀어지고, 마음이 자연스럽게 무르익을 때 깊어집니다. 따뜻한 교감과 여유 속에서 좋은 소식이 닿습니다.' }
    default:
      return { windowLabel: hasSlow ? '3~6개월 이상 (기반 보강 후 결실)' : '1~3개월 이상 (탄탄한 축적)', paceLabel: hasSlow ? '차분한 장기전' : '묵직하고 확실함', detail: '흙(펜타클)의 기운은 당장 하루아침에 바뀌기보다 성실한 축적이 쌓여 확실하고 오래가는 결실로 돌아오는 리듬입니다.' }
  }
}

function detectCourtAndNumerologySynergies(drawnCards: DrawnCard[], lang: LangCode): SynergyInsight[] {
  const results: SynergyInsight[] = []
  if (drawnCards.length < 2) return results

  const minors = drawnCards.filter((d) => d.card.arcana === 'minor')
  const courts = minors.filter((d) => d.card.number >= 11)
  const aces = minors.filter((d) => d.card.number === 1)

  if (lang !== 'ko') {
    const r = READING_I18N[lang]
    if (courts.length >= 2) {
      const rankCounts = new Map<number, number>()
      for (const c of courts) rankCounts.set(c.card.number, (rankCounts.get(c.card.number) ?? 0) + 1)
      if ((rankCounts.get(14) ?? 0) >= 2) results.push({ tag: r.courtTag, ...r.courtKing })
      else if ((rankCounts.get(13) ?? 0) >= 2) results.push({ tag: r.courtTag, ...r.courtQueen })
      else if ((rankCounts.get(12) ?? 0) >= 2) results.push({ tag: r.courtTag, ...r.courtKnight })
      else if ((rankCounts.get(11) ?? 0) >= 2) results.push({ tag: r.courtTag, ...r.courtPage })
      else results.push({ tag: r.courtTag, ...r.courtMixed })
    }

    if (aces.length >= 2) {
      results.push({ tag: r.numTag, ...r.numAce })
    } else {
      const counts = new Map<number, number>()
      for (const m of minors) {
        if (m.card.number >= 2 && m.card.number <= 10) {
          counts.set(m.card.number, (counts.get(m.card.number) ?? 0) + 1)
        }
      }
      for (const [num, count] of counts.entries()) {
        if (count >= 2 && r.numRepeat[num]) {
          results.push({ tag: r.numTag, ...r.numRepeat[num] })
          break
        }
      }
    }

    if (drawnCards.length === 3) {
      const nums = drawnCards.map((d) => d.card.number)
      const seq = `${nums[0]} → ${nums[1]} → ${nums[2]}`
      if (nums[0] < nums[1] && nums[1] < nums[2]) results.push({ tag: r.arcTag, ...r.arcUp(seq) })
      else if (nums[0] > nums[1] && nums[1] > nums[2]) results.push({ tag: r.arcTag, ...r.arcDown(seq) })
      else if (nums[1] > nums[0] && nums[1] > nums[2]) results.push({ tag: r.arcTag, ...r.arcPeak(seq) })
      else if (nums[1] < nums[0] && nums[1] < nums[2]) results.push({ tag: r.arcTag, ...r.arcValley(seq) })
    }
    return results
  }

  if (courts.length >= 2) {
    const rankCounts = new Map<number, number>()
    for (const c of courts) rankCounts.set(c.card.number, (rankCounts.get(c.card.number) ?? 0) + 1)

    if ((rankCounts.get(14) ?? 0) >= 2) {
      results.push({ tag: '코트 카드 공명', title: '왕(King) 다중 출현 · 강한 주도권과 리더십의 만남', body: '왕 카드가 여러 장 등장해 영향력 있는 인물이나 강한 자존심·주도권이 맞물려 있습니다. 대등하고 품격 있게 중심을 잡을 때 최상의 합의를 이끌어냅니다.' })
    } else if ((rankCounts.get(13) ?? 0) >= 2) {
      results.push({ tag: '코트 카드 공명', title: '여왕(Queen) 다중 출현 · 깊은 직관과 매력의 교류', body: '여왕 카드가 거듭 나왔습니다. 억지로 밀어붙이는 힘보다 부드러운 포용력, 섬세한 직관, 그리고 진정성 있는 매력으로 상황을 품어낼 때 크게 풀립니다.' })
    } else if ((rankCounts.get(12) ?? 0) >= 2) {
      results.push({ tag: '코트 카드 공명', title: '기사(Knight) 다중 출현 · 빠른 이동과 역동적 변화', body: '기사 카드가 여럿 등장해 주변 상황이 빠르게 움직이고 변화·연락·이동이 활발해집니다. 추진력은 최고지만 방향만 놓치지 않게 중심을 잡으세요.' })
    } else if ((rankCounts.get(11) ?? 0) >= 2) {
      results.push({ tag: '코트 카드 공명', title: '시종(Page) 다중 출현 · 새로운 소식과 배움의 설렘', body: '시종 카드가 여러 장 놓였습니다. 반가운 소식, 새로운 공부·탐색, 혹은 풋풋하고 신선한 제안이 여러 갈래로 들어오는 경쾌한 시작의 에너지입니다.' })
    } else {
      results.push({ tag: '코트 카드 공명', title: '인물 카드 다중 출현 · 주변 사람과의 관계 역학', body: '인물을 상징하는 코트 카드가 여러 장 놓였습니다. 이번 사안은 혼자만의 고민보다 주변 사람들의 반응, 소통, 그리고 누구와 손을 잡는지가 핵심 열쇠가 됩니다.' })
    }
  }

  if (aces.length >= 2) {
    results.push({ tag: '수비학 공명', title: '에이스(Ace) 다중 출현 · 강력한 새 시작의 물결', body: '새로운 시작을 뜻하는 에이스 카드가 여러 장 등장했습니다. 정체기를 완전히 지나 신선한 출발선 앞에 서 있으며, 씨앗을 심는 대로 빠르게 자라납니다.' })
  } else {
    const counts = new Map<number, number>()
    for (const m of minors) {
      if (m.card.number >= 2 && m.card.number <= 10) {
        counts.set(m.card.number, (counts.get(m.card.number) ?? 0) + 1)
      }
    }
    const numberMeanings: Record<number, { title: string; body: string }> = {
      2: { title: '숫자 2의 공명 · 선택과 파트너십의 균형', body: '균형과 조화를 상징하는 숫자 2가 반복되었습니다. 혼자 밀어붙이기보다 상대와의 호흡을 맞추고 현명한 균형점을 찾는 것이 핵심입니다.' },
      3: { title: '숫자 3의 공명 · 확장과 창조적 시너지', body: '성장과 확장을 뜻하는 숫자 3이 겹쳤습니다. 작은 시도가 예상보다 넓게 뻗어나가고, 협력 속에서 기분 좋은 발전이 일어납니다.' },
      4: { title: '숫자 4의 공명 · 단단한 기반과 휴식', body: '안정과 구조를 의미하는 숫자 4가 강조되었습니다. 급한 확장보다 지금 가진 기반을 탄탄히 다지고 일상의 질서를 세울 때 안전합니다.' },
      5: { title: '숫자 5의 공명 · 변화의 바람과 성장통', body: '역동적인 변화를 알리는 숫자 5가 반복되었습니다. 잠시 흔들리거나 의견이 부딪히는 과정은 다음 단계로 건너가기 위한 자연스러운 성장통입니다.' },
      6: { title: '숫자 6의 공명 · 회복과 따뜻한 순환', body: '조화와 나눔의 숫자 6이 거듭 나타났습니다. 막혔던 감정이 치유되고, 베푼 진심이 다시 따뜻한 도움과 승리로 돌아오는 순환기입니다.' },
      7: { title: '숫자 7의 공명 · 깊은 점검과 영리한 전략', body: '성찰과 전략의 숫자 7이 강조되었습니다. 표면만 보지 말고 한 걸음 물러나 본질과 실속을 꼼꼼히 따져볼 때 승산이 커집니다.' },
      8: { title: '숫자 8의 공명 · 몰입과 전환의 속도', body: '실행력과 전환을 뜻하는 숫자 8이 겹쳤습니다. 정체되었던 에너지가 본격적으로 움직이기 시작하며 집중력이 확실한 변화로 이어집니다.' },
      9: { title: '숫자 9의 공명 · 완성 직전의 성숙함', body: '결실 바로 앞을 알리는 숫자 9가 강조되었습니다. 오랜 여정이 마무리 단계에 들어섰으니 지금까지 쌓은 경험과 힘을 믿어도 좋습니다.' },
      10: { title: '숫자 10의 공명 · 한 주기의 마침표와 새 순환', body: '완성과 순환의 숫자 10이 거듭 나왔습니다. 오래 이어진 챕터가 깔끔히 매듭지어지며 이전과는 전혀 다른 새 무대가 열릴 준비가 되었습니다.' },
    }
    for (const [num, count] of counts.entries()) {
      if (count >= 2 && numberMeanings[num]) {
        results.push({ tag: '수비학 공명', ...numberMeanings[num] })
        break
      }
    }
  }

  if (drawnCards.length === 3) {
    const nums = drawnCards.map((d) => d.card.number)
    if (nums[0] < nums[1] && nums[1] < nums[2]) {
      results.push({ tag: '숫자 흐름 아크', title: `상승 전개 (${nums[0]} → ${nums[1]} → ${nums[2]}) · 점진적 성장과 성숙`, body: '카드 숫자가 차례대로 커지는 상승 구조입니다. 시간이 흐를수록 상황의 규모와 완성도가 커지며, 후반으로 갈수록 더 뚜렷한 결실을 맺게 됩니다.' })
    } else if (nums[0] > nums[1] && nums[1] > nums[2]) {
      results.push({ tag: '숫자 흐름 아크', title: `정리 전개 (${nums[0]} → ${nums[1]} → ${nums[2]}) · 본질로의 회귀와 단순화`, body: '카드 숫자가 점차 작아지는 정리 구조입니다. 복잡하게 얽혀 있던 부담을 덜어내고 가장 단순하고 순수한 본질로 돌아갈 때 해답이 선명해집니다.' })
    } else if (nums[1] > nums[0] && nums[1] > nums[2]) {
      results.push({ tag: '숫자 흐름 아크', title: `정점 후 안정 (${nums[0]} → ${nums[1]} → ${nums[2]}) · 클라이맥스 통과`, body: '중간 단계에서 에너지와 사건이 정점을 찍은 뒤, 마지막 단계에서 차분히 정리되고 안정화되는 완만한 아치형 흐름입니다.' })
    } else if (nums[1] < nums[0] && nums[1] < nums[2]) {
      results.push({ tag: '숫자 흐름 아크', title: `저점 통과 반등 (${nums[0]} → ${nums[1]} → ${nums[2]}) · V자 회복 곡선`, body: '중간에 잠시 호흡을 고르거나 낮아지는 구간을 지나, 마지막에 다시 힘차게 반등하여 더 높은 성취로 올라서는 회복 곡선입니다.' })
    }
  }

  return results
}

function buildSynergies(
  drawnCards: DrawnCard[],
  categoryId: CategoryId,
  lang: LangCode
): SynergyInsight[] {
  const insights: SynergyInsight[] = []
  const ids = new Set(drawnCards.map((d) => d.card.id))
  const byId = new Map(drawnCards.map((d) => [d.card.id, d]))

  // 0. Iconic 3-Card Triads
  if (drawnCards.length === 3) {
    for (const triad of SPECIAL_TRIADS) {
      if (ids.has(triad.cards[0]) && ids.has(triad.cards[1]) && ids.has(triad.cards[2])) {
        if (lang === 'ko') {
          insights.push({ tag: '희귀 3카드 대조합', title: triad.title, body: triad.body })
        } else {
          const r = READING_I18N[lang]
          const v0 = getLocalizedCardContent(byId.get(triad.cards[0])!.card, false, categoryId, lang)
          const v1 = getLocalizedCardContent(byId.get(triad.cards[1])!.card, false, categoryId, lang)
          const v2 = getLocalizedCardContent(byId.get(triad.cards[2])!.card, false, categoryId, lang)
          insights.push({
            tag: r.triadTag,
            ...r.triadSummary(v0.name, v1.name, v2.name, v0.keywords[0], v1.keywords[0], v2.keywords[0]),
          })
        }
        break
      }
    }
  }

  // 1. Iconic 2-Card Special Pairings (up to 2 matches)
  let matchedPairs = 0
  for (const rule of SPECIAL_PAIRS) {
    if (ids.has(rule.cards[0]) && ids.has(rule.cards[1])) {
      if (lang === 'ko') {
        insights.push({ tag: '스페셜 조합', title: rule.title, body: rule.body })
      } else {
        const r = READING_I18N[lang]
        const v0 = getLocalizedCardContent(byId.get(rule.cards[0])!.card, false, categoryId, lang)
        const v1 = getLocalizedCardContent(byId.get(rule.cards[1])!.card, false, categoryId, lang)
        insights.push({
          tag: r.pairTag,
          ...r.pairSummary(v0.name, v1.name, v0.keywords[0], v1.keywords[0], v0.summary, v1.summary),
        })
      }
      matchedPairs++
      if (matchedPairs >= 2) break
    }
  }

  // 2. Major vs Minor Arcana & Suit Dominance
  const majorCount = drawnCards.filter((d) => d.card.arcana === 'major').length
  if (lang !== 'ko') {
    const r = READING_I18N[lang]
    if (drawnCards.length === 1) {
      if (majorCount === 1) {
        insights.push({ tag: r.arcanaTag, ...r.arcana1Major })
      } else {
        const s = getLocalizedSuitMeta(drawnCards[0].card.suit, lang)
        insights.push({ tag: r.suitTag, ...r.arcana1Minor(s.label, s.description) })
      }
    } else if (majorCount === drawnCards.length) {
      insights.push({ tag: r.arcanaTag, ...r.arcanaAllMajor(majorCount) })
    } else if (majorCount >= 1) {
      insights.push({ tag: r.arcanaTag, ...r.arcanaMixed(majorCount, drawnCards.length - majorCount) })
    } else {
      const uniqueSuits = Array.from(new Set(drawnCards.map((d) => d.card.suit)))
      if (uniqueSuits.length === 1) {
        const s = getLocalizedSuitMeta(uniqueSuits[0], lang)
        insights.push({ tag: r.singleSuitTag, ...r.arcanaSingleSuit(s.label, s.description) })
      } else {
        insights.push({ tag: r.arcanaTag, ...r.arcanaAllMinor })
      }
    }

    // 3. Orientation Flow Pattern (all 14 cases)
    const orientKey = drawnCards.map((d) => (d.isReversed ? 'R' : 'U')).join('')
    if (drawnCards.length === 1 && r.orient1[orientKey]) insights.push(r.orient1[orientKey])
    else if (drawnCards.length === 2 && r.orient2[orientKey]) insights.push(r.orient2[orientKey])
    else if (drawnCards.length === 3 && r.orient3[orientKey]) insights.push(r.orient3[orientKey])

    // 4. Elemental Dignity
    if (drawnCards.length >= 2) {
      const unique = Array.from(new Set(drawnCards.map((d) => d.card.element)))
      if (unique.length === 1) {
        const match = r.dignities[`${unique[0]}+${unique[0]}`]
        if (match) insights.push(match)
      } else if (unique.length === 2) {
        const match = r.dignities[`${unique[0]}+${unique[1]}`] ?? r.dignities[`${unique[1]}+${unique[0]}`]
        if (match) insights.push(match)
      } else {
        const labels = unique.map((el) => getLocalizedElementMeta(el, lang).shortLabel).join(' · ')
        insights.push(r.dignityMulti(labels))
      }
    }

    insights.push(...detectCourtAndNumerologySynergies(drawnCards, lang))
    return insights
  }

  // Korean path
  if (drawnCards.length === 1) {
    if (majorCount === 1) {
      insights.push({ tag: '아르카나 비중', title: '메이저 아르카나 출현 · 결코 가볍지 않은 핵심 메시지', body: '78장 중 22장뿐인 메이저 아르카나가 단 한 장의 리딩에서 직접 나왔습니다. 지금의 질문은 단순한 스쳐가는 고민이 아니라 삶의 중요한 전환점을 비추고 있습니다.' })
    } else {
      const suitInfo = SUIT_META[drawnCards[0].card.suit]
      insights.push({ tag: '수트 에너지', title: `${suitInfo.labelKo} · 내 손으로 바꿀 수 있는 현실적 흐름`, body: `${suitInfo.description}입니다. 거대한 운명에 끌려가기보다 오늘 당신의 구체적인 태도와 선택으로 충분히 원하는 결과를 만들 수 있습니다.` })
    }
  } else {
    if (majorCount === drawnCards.length) {
      insights.push({ tag: '아르카나 비중', title: `전부 메이저 아르카나 (${majorCount}장) · 운명적 대분기점`, body: '뽑은 카드가 모두 메이저 아르카나로 채워졌습니다. 지금 마주한 고민은 일시적 사건이 아니라 인생의 결을 바꾸는 굵직한 전환점이므로 큰 방향을 보고 결정하세요.' })
    } else if (majorCount >= 1) {
      insights.push({ tag: '아르카나 비중', title: `메이저 ${majorCount}장 · 마이너 ${drawnCards.length - majorCount}장의 균형`, body: '삶의 큰 방향을 비추는 메이저 카드와 일상의 실천을 돕는 마이너 카드가 균형 있게 섞였습니다. 큰 흐름은 이미 열려 있으니 작은 실천을 성실히 맞출 때 결실이 맺힙니다.' })
    } else {
      const uniqueSuits = Array.from(new Set(drawnCards.map((d) => d.card.suit)))
      if (uniqueSuits.length === 1) {
        const s = SUIT_META[uniqueSuits[0]]
        insights.push({ tag: '단일 수트 집중', title: `전부 ${s.labelKo} · 한 영역에 에너지를 집중하는 시기`, body: `모든 카드가 '${s.labelKo}'로 통일되었습니다. ${s.description} 영역이 지금 질문의 100% 핵심이므로 다른 잡념을 덜고 이 본질에 집중하세요.` })
      } else {
        insights.push({ tag: '아르카나 비중', title: '마이너 아르카나 중심 · 주도권이 온전히 당신에게 있는 흐름', body: '모든 카드가 현실과 일상을 다루는 마이너 아르카나입니다. 지금 당신의 영리한 판단, 대화, 그리고 일상적인 행동이 결과를 직접 바꿀 수 있는 주도적 국면입니다.' })
      }
    }
  }

  const orientKey = drawnCards.map((d) => (d.isReversed ? 'R' : 'U')).join('')
  if (drawnCards.length === 1 && ORIENTATION_FLOW_1_KO[orientKey]) {
    insights.push({ tag: '정·역방향 흐름', ...ORIENTATION_FLOW_1_KO[orientKey] })
  } else if (drawnCards.length === 2 && ORIENTATION_FLOW_2_KO[orientKey]) {
    insights.push({ tag: '정·역방향 흐름', ...ORIENTATION_FLOW_2_KO[orientKey] })
  } else if (drawnCards.length === 3 && ORIENTATION_FLOW_3_KO[orientKey]) {
    insights.push({ tag: '정·역방향 흐름', ...ORIENTATION_FLOW_3_KO[orientKey] })
  }

  if (drawnCards.length >= 2) {
    const unique = Array.from(new Set(drawnCards.map((d) => d.card.element)))
    if (unique.length === 1) {
      const match = ELEMENT_DIGNITY_MATRIX_KO[`${unique[0]}+${unique[0]}`]
      if (match) insights.push({ tag: `원소 궁합 · ${match.relation}`, title: match.title, body: match.body })
    } else if (unique.length === 2) {
      const match =
        ELEMENT_DIGNITY_MATRIX_KO[`${unique[0]}+${unique[1]}`] ??
        ELEMENT_DIGNITY_MATRIX_KO[`${unique[1]}+${unique[0]}`]
      if (match) insights.push({ tag: `원소 궁합 · ${match.relation}`, title: match.title, body: match.body })
    } else {
      const labels = unique.map((el) => ELEMENT_META[el].labelKo.split(' ')[0]).join(' · ')
      insights.push({
        tag: '원소 궁합 · 다원소 균형',
        title: `${labels} 세 원소의 입체적 조화`,
        body: '서로 다른 세 원소가 골고루 모여 한쪽으로 치우치지 않는 입체적 시야를 이뤘습니다. 감정·이성·행동·현실을 균형 있게 활용할 때 가장 완성도 높은 답에 닿습니다.',
      })
    }
  }

  insights.push(...detectCourtAndNumerologySynergies(drawnCards, 'ko'))
  return insights
}

function computeElementBalance(
  drawnCards: DrawnCard[],
  lang: LangCode,
  shadowCard?: { card: TarotCard; isReversed: boolean }
): {
  dominant: ElementType
  missing: ElementType[]
  balance: ElementBalanceItem[]
} {
  const allCards = shadowCard ? [...drawnCards.map((d) => d.card), shadowCard.card] : drawnCards.map((d) => d.card)
  const counts: Record<Exclude<ElementType, 'spirit'>, number> = { fire: 0, water: 0, air: 0, earth: 0 }
  const drawnOnlyCounts: Record<Exclude<ElementType, 'spirit'>, number> = { fire: 0, water: 0, air: 0, earth: 0 }

  for (const c of allCards) {
    if (c.element !== 'spirit') counts[c.element]++
  }
  for (const d of drawnCards) {
    if (d.card.element !== 'spirit') drawnOnlyCounts[d.card.element]++
  }

  let best: ElementType = drawnCards[0].card.element
  let max = -1
  for (const el of ['fire', 'water', 'air', 'earth'] as const) {
    if (drawnOnlyCounts[el] > max) {
      max = drawnOnlyCounts[el]
      best = el
    }
  }

  const total = allCards.length || 1
  const balance: ElementBalanceItem[] = (['fire', 'water', 'air', 'earth'] as const).map((el) => {
    const meta = getLocalizedElementMeta(el, lang)
    return {
      element: el,
      label: meta.shortLabel,
      symbol: meta.symbol,
      color: meta.color,
      count: counts[el],
      pct: Math.round((counts[el] / total) * 100),
    }
  })

  const missing = (['fire', 'water', 'air', 'earth'] as const).filter((el) => drawnOnlyCounts[el] === 0)
  return { dominant: best, missing, balance }
}

const DIRECTIONS_KO = ['동쪽 (새 출발)', '남쪽 (열정·활기)', '서쪽 (치유·감성)', '북쪽 (안정·집중)', '남동쪽 (풍요·인연)', '북서쪽 (지혜·결단)']

function getCombinationCountLabel(cardCount: 1 | 2 | 3, lang: LangCode): string {
  if (lang !== 'ko') return READING_I18N[lang].comboCount[cardCount]
  if (cardCount === 1) return '24,024가지 경우의 수 (1카드 + 숨은 바닥 카드)'
  if (cardCount === 2) return '3,651,648가지 경우의 수 (2카드 + 숨은 바닥 카드)'
  return '547,747,200가지 경우의 수 (3카드 + 숨은 바닥 카드)'
}

export function generateFullReading(
  question: TarotQuestion,
  drawnCards: DrawnCard[],
  shadowCard?: { card: TarotCard; isReversed: boolean },
  lang: LangCode = 'ko'
): FullReadingResult {
  const categoryId: CategoryId = question.categoryId

  const positionReadings: PositionReading[] = drawnCards.map((item) => {
    const rawData = item.isReversed ? item.card.reversed : item.card.upright
    const view = getLocalizedCardContent(item.card, item.isReversed, categoryId, lang)
    let roleLead = ''
    if (lang === 'ko') {
      const roleTemplate = ROLE_LEAD_TEMPLATES_KO[item.slot.role]
      const leadPrefix = item.isReversed ? roleTemplate.reversed : roleTemplate.upright
      roleLead = `${leadPrefix} '${view.name} (${item.isReversed ? '역방향' : '정방향'})'의 에너지로 나타났습니다.`
    } else {
      roleLead = READING_I18N[lang].roleLead(item.slot.role, view.name, item.isReversed)
    }

    return {
      slotIndex: item.slot.index,
      slotLabel: item.slot.label,
      slotDescription: item.slot.description,
      cardName: view.name,
      cardNameKo: view.name,
      cardNameEn: item.card.nameEn,
      isReversed: item.isReversed,
      headline: view.summary,
      roleLead,
      categoryInsight: view.categoryInsight,
      essence: view.essence,
      advice: view.advice,
      keywords: view.keywords,
      energyScore: rawData.energyScore,
    }
  })

  const overallScore = Math.round(
    positionReadings.reduce((sum, p) => sum + p.energyScore, 0) / positionReadings.length
  )

  const { dominant: dominantElement, missing: missingElements, balance: elementBalance } =
    computeElementBalance(drawnCards, lang, shadowCard)
  const primaryMissing = missingElements[0] ?? 'earth'
  const missingElementAdvice =
    lang === 'ko'
      ? MISSING_ELEMENT_TIPS_KO[primaryMissing]
      : READING_I18N[lang].missingElement[primaryMissing]

  const astrologyInsight = buildAstrologyInsight(drawnCards, categoryId, lang)
  const timingForecast = buildTimingForecast(drawnCards, dominantElement, lang)
  const synergies = buildSynergies(drawnCards, categoryId, lang)
  const yesNoSummary = question.isYesNo ? buildYesNoSummary(drawnCards, lang) : undefined
  const optionComparison = question.isOptionComparison
    ? buildOptionComparison(drawnCards, categoryId, lang)
    : undefined

  const primaryCard = drawnCards[drawnCards.length - 1]
  const primaryView = getLocalizedCardContent(primaryCard.card, primaryCard.isReversed, categoryId, lang)

  let overallTitle = ''
  if (lang !== 'ko') {
    overallTitle = READING_I18N[lang].overallTitle(overallScore, primaryView.name)
  } else {
    const primarySubject = `'${primaryView.name}'${josa(primaryView.name, '이', '가')}`
    if (overallScore >= 82) overallTitle = `빛나는 순풍 · ${primarySubject} 여는 긍정과 도약의 흐름`
    else if (overallScore >= 65) overallTitle = `안정과 성장 · ${primarySubject} 안내하는 지혜로운 전진`
    else if (overallScore >= 48) overallTitle = `균형과 전환 · ${primarySubject} 비추는 점검의 타이밍`
    else overallTitle = `숨 고르기와 보호 · ${primarySubject} 건네는 내면 재정비`
  }

  let overallSummary = ''
  if (drawnCards.length === 1) {
    overallSummary =
      lang === 'ko'
        ? `${positionReadings[0].headline} ${positionReadings[0].categoryInsight}`
        : positionReadings[0].categoryInsight
  } else if (drawnCards.length === 2) {
    const first = positionReadings[0]
    const second = positionReadings[1]
    if (lang !== 'ko') {
      overallSummary = READING_I18N[lang].overallSummary2(
        first.slotLabel,
        first.cardName,
        first.keywords[0],
        second.slotLabel,
        second.cardName,
        second.keywords[0],
        primaryView.advice
      )
    } else {
      overallSummary = `${first.slotLabel} 자리의 '${first.cardName}'(${first.isReversed ? '역방향' : '정방향'})가 보여준 '${first.keywords[0]}'의 기운이, ${second.slotLabel} 자리의 '${second.cardName}'(${second.isReversed ? '역방향' : '정방향'})가 전하는 '${second.keywords[0]}'의 메시지와 맞물려 있습니다. ${primaryView.advice}`
    }
  } else {
    const first = positionReadings[0]
    const middle = positionReadings[1]
    const last = positionReadings[2]
    if (lang !== 'ko') {
      overallSummary = READING_I18N[lang].overallSummary3(
        first.cardName,
        first.keywords[0],
        middle.cardName,
        middle.keywords[0],
        last.cardName,
        last.keywords[0],
        last.headline,
        primaryView.advice
      )
    } else {
      overallSummary = `'${first.cardName}(${first.keywords[0]})'에서 출발한 흐름이 '${middle.cardName}(${middle.keywords[0]})'의 핵심 변수를 거쳐, 최종적으로 '${last.cardName}(${last.keywords[0]})'의 방향으로 모여들고 있습니다. ${last.headline} ${primaryView.advice}`
    }
  }

  const shadowCardInsight: ShadowCardInsight | undefined = shadowCard
    ? (() => {
        const sView = getLocalizedCardContent(shadowCard.card, shadowCard.isReversed, categoryId, lang)
        const orientText =
          lang === 'ko'
            ? shadowCard.isReversed ? '역방향' : '정방향'
            : shadowCard.isReversed ? READING_I18N[lang].reversedLabel : READING_I18N[lang].uprightLabel
        return {
          card: shadowCard.card,
          isReversed: shadowCard.isReversed,
          headline: `${getCardDisplayName(shadowCard.card, lang)} (${orientText}) · ${sView.keywords[0]}`,
          message:
            lang === 'ko'
              ? `덱 가장 바닥에 숨어 있던 카드입니다. 겉으로 드러나진 않았지만 이번 고민의 무의식적 배경에는 '${sView.summary}' ${sView.categoryInsight}`
              : READING_I18N[lang].shadowMessage(sView.summary, sView.categoryInsight),
        }
      })()
    : undefined

  const sortedByScore = [...positionReadings].sort((a, b) => b.energyScore - a.energyScore)
  const bestCard = sortedByScore[0]
  const cautionCard = sortedByScore[sortedByScore.length - 1]
  const isCaution = cautionCard.isReversed || cautionCard.energyScore < 55

  const doGuide =
    lang !== 'ko'
      ? READING_I18N[lang].doGuide(bestCard.cardName, bestCard.isReversed, bestCard.keywords[0], bestCard.advice)
      : bestCard.isReversed
        ? `${bestCard.cardName}(역방향)이 알려주는 내면 점검에 집중하세요. ${bestCard.advice}`
        : `${bestCard.cardName}의 강점인 '${bestCard.keywords[0]}'${josa(bestCard.keywords[0], '을', '를')} 살려 움직이세요. ${bestCard.advice}`

  const dontGuide =
    lang !== 'ko'
      ? READING_I18N[lang].dontGuide(isCaution, cautionCard.keywords[0], cautionCard.advice, missingElementAdvice)
      : isCaution
        ? `'${cautionCard.keywords[0]}'에 흔들려 성급히 반응하는 태도를 피하세요. ${cautionCard.advice}`
        : `좋은 흐름에 안주해 기본 점검을 놓치지 않도록 유의하세요. ${missingElementAdvice}`

  const actionSteps: string[] = positionReadings.map((p, idx) =>
    positionReadings.length === 1 ? p.advice : `[${idx + 1}. ${p.slotLabel}] ${p.advice}`
  )
  if (actionSteps.length < 3) {
    const prefix = lang === 'ko' ? '균형 보완' : READING_I18N[lang].balanceStepPrefix
    actionSteps.push(`[${prefix}] ${missingElementAdvice}`)
  }

  const numSeed = drawnCards.reduce(
    (sum, d) => sum + d.card.number + (d.isReversed ? 7 : 3),
    shadowCard ? shadowCard.card.number : 1
  )
  const luckyNumber = (numSeed % 9) + 1
  const dirList = lang === 'ko' ? DIRECTIONS_KO : READING_I18N[lang].directions
  const luckyDirection = dirList[numSeed % dirList.length]

  return {
    lang,
    question,
    drawnCards,
    overallTitle,
    overallSummary,
    overallScore,
    dominantElement,
    elementBalance,
    missingElements,
    missingElementAdvice,
    astrologyInsight,
    timingForecast,
    shadowCardInsight,
    positionReadings,
    yesNoSummary,
    optionComparison,
    synergies,
    doGuide,
    dontGuide,
    actionSteps,
    luckyColor: primaryView.luckyColor,
    luckyNumber,
    luckyDirection,
    affirmation: primaryView.affirmation,
    combinationCountLabel: getCombinationCountLabel(question.cardCount, lang),
  }
}
