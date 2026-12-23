import type {
  CategoryId,
  DrawnCard,
  ElementType,
  PositionRole,
  TarotQuestion,
  YesNoVerdict,
} from '../types/tarot'
import { ELEMENT_META } from '../data/deck'

export interface PositionReading {
  slotIndex: number
  slotLabel: string
  slotDescription: string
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

export interface FullReadingResult {
  question: TarotQuestion
  drawnCards: DrawnCard[]
  overallTitle: string
  overallSummary: string
  overallScore: number
  dominantElement: ElementType
  positionReadings: PositionReading[]
  yesNoSummary?: YesNoSummary
  optionComparison?: OptionComparisonSummary
  synergies: SynergyInsight[]
  actionSteps: string[]
  luckyColor: { name: string; hex: string }
  affirmation: string
  combinationCountLabel: string
}

const ROLE_LEAD_TEMPLATES: Record<PositionRole, { upright: string; reversed: string }> = {
  overview: {
    upright: '지금 이 질문을 가장 선명하게 관통하는 중심 기운은',
    reversed: '지금 흐름에서 먼저 짚고 넘어가야 할 숨은 과제는',
  },
  past: {
    upright: '지금 상황에 이르게 된 지나온 배경과 뿌리에는',
    reversed: '아직 완전히 정리되지 않고 남아 있는 과거의 여운에는',
  },
  present: {
    upright: '현재 당신이 서 있는 자리와 가장 뚜렷한 흐름은',
    reversed: '지금 이 순간 흐름이 잠시 주춤하거나 조율이 필요한 지점은',
  },
  future: {
    upright: '현재의 기운이 자연스럽게 이어지며 다가올 다음 장면은',
    reversed: '다가올 흐름에서 미리 대비하고 방향을 다듬어야 할 변수는',
  },
  advice: {
    upright: '카드가 지금 당신에게 가장 다정하고 명쾌하게 건네는 해법은',
    reversed: '막힌 흐름을 풀기 위해 지금 내려놓거나 전환해야 할 태도는',
  },
  obstacle: {
    upright: '진행 과정에서 미리 살피고 지혜롭게 넘어야 할 핵심 변수는',
    reversed: '겉으로 잘 보이지 않지만 속으로 피로나 브레이크가 되는 요소는',
  },
  luck: {
    upright: '기분 좋은 행운과 돌파구를 열어줄 가장 빛나는 포인트는',
    reversed: '놓치기 쉽지만 시선을 조금만 바꾸면 행운으로 돌아설 단서는',
  },
  surface: {
    upright: '겉으로 드러나는 태도와 의식적으로 보여지는 모습은',
    reversed: '겉으로 보이는 표정이나 말투 뒤에 살짝 어긋나 있는 부분은',
  },
  inner: {
    upright: '쉽게 꺼내지 못하지만 마음 가장 깊은 곳에 자리한 진심은',
    reversed: '스스로도 인정하기 망설이거나 억누르고 있는 내면의 속마음은',
  },
  hidden: {
    upright: '아직 눈에 띄지 않았지만 흐름을 좌우하는 결정적인 숨은 변수는',
    reversed: '무심코 지나치기 쉬운 그림자이자 미리 점검해야 할 숨은 요인은',
  },
  optionA: {
    upright: '첫 번째 선택지(A)로 나아갔을 때 펼쳐지는 주된 흐름은',
    reversed: '첫 번째 선택지(A)를 택했을 때 마주하기 쉬운 고민과 변수는',
  },
  optionB: {
    upright: '두 번째 선택지(B)로 나아갔을 때 열리는 주된 에너지는',
    reversed: '두 번째 선택지(B)를 택했을 때 감안해야 할 리스크와 과제는',
  },
  yesno: {
    upright: '당신의 질문에 대해 카드가 비추는 직접적인 방향성은',
    reversed: '지금 바로 움직이기 전에 카드가 먼저 건네는 신중한 신호는',
  },
  morning: {
    upright: '하루를 여는 오전 시간대에 감도는 첫 기운은',
    reversed: '오전 시간대에 호흡을 고르며 조심스럽게 챙겨야 할 부분은',
  },
  afternoon: {
    upright: '가장 활발하게 움직이는 오후 시간대의 핵심 전개는',
    reversed: '오후 시간대에 페이스가 흔들리지 않도록 살필 변수는',
  },
  evening: {
    upright: '하루를 마무리하는 저녁과 밤에 남게 될 여운은',
    reversed: '저녁 시간대에 무리하지 않고 부드럽게 정리해야 할 기운은',
  },
  self: {
    upright: '이 관계와 상황 속에서 현재 당신의 마음가짐과 위치는',
    reversed: '현재 당신 스스로도 모르게 긴장하거나 망설이고 있는 지점은',
  },
  other: {
    upright: '상대방이 지금 품고 있는 시선과 다가오는 온도는',
    reversed: '상대방이 겉으로 쉽게 드러내지 못하거나 주저하고 있는 속사정은',
  },
  outcome: {
    upright: '이 흐름이 모여 최종적으로 도달하게 될 결실의 모습은',
    reversed: '최종 결과를 더 좋게 만들기 위해 끝까지 챙겨야 할 마지막 조건은',
  },
}

interface SpecialPairRule {
  cards: [string, string]
  title: string
  body: string
}

const SPECIAL_PAIRS: SpecialPairRule[] = [
  {
    cards: ['major-06', 'major-19'],
    title: '사랑과 태양의 축복 조합',
    body: '연인과 태양 카드가 한 자리에 모였습니다. 망설임과 그림자가 걷히고 진심이 투명하게 통하며, 선택과 관계 모두에서 가장 환하고 기쁜 결실이 열리는 최상의 시너지입니다.',
  },
  {
    cards: ['major-16', 'major-17'],
    title: '폭풍 뒤 별빛의 기적 조합',
    body: '탑의 충격과 별의 희망이 함께 등장했습니다. 낡고 위태롭던 틀이 깨지는 순간은 놀랍더라도, 그 자리에 훨씬 맑고 진실한 치유와 새 희망이 곧장 쏟아져 들어오는 극적인 반전입니다.',
  },
  {
    cards: ['major-13', 'major-00'],
    title: '완전한 끝과 순수한 새 출발',
    body: '죽음과 바보 카드가 만나 인생의 챕터가 깔끔하게 넘어감을 알립니다. 오래된 짐을 내려놓는 순간 완전히 새롭고 가벼운 모험이 시작됩니다.',
  },
  {
    cards: ['major-10', 'major-01'],
    title: '운명과 실행력의 황금 교차점',
    body: '운명의 수레바퀴가 열어준 행운의 타이밍에 마법사의 탁월한 실행력이 더해졌습니다. 기회가 왔을 때 당신의 손으로 직접 멋진 현실을 창조할 완벽한 순간입니다.',
  },
  {
    cards: ['major-02', 'major-18'],
    title: '깊은 직관과 무의식의 이중 거울',
    body: '여사제와 달 카드가 함께 비추고 있습니다. 겉으로 보이는 사실 너머 숨겨진 진실이 있으니 서둘러 판단하지 말고 첫 직감과 내면의 신호를 고요히 신뢰하세요.',
  },
  {
    cards: ['major-03', 'pentacles-01'],
    title: '풍요와 황금 씨앗의 번영 조합',
    body: '여황제의 풍요로움과 펜타클 에이스의 현실적 기회가 만났습니다. 재물, 일, 사랑 모두에서 풍성하고 실질적인 결실이 무럭무럭 자라나는 축복의 신호입니다.',
  },
  {
    cards: ['major-07', 'wands-01'],
    title: '거침없는 점화와 돌파의 에너지',
    body: '전차의 추진력과 완드 에이스의 뜨거운 불꽃이 결합했습니다. 지금 고민 중인 일은 망설일수록 아까운 타이밍이며, 힘차게 첫 발을 내디디면 단숨에 탄력이 붙습니다.',
  },
  {
    cards: ['major-19', 'major-21'],
    title: '완벽한 완성과 환희의 정점',
    body: '태양과 세계 카드가 함께 떴습니다. 타로에서 가장 빛나는 성취와 완성의 결합으로, 오랜 노력이 모두의 축복 속에 찬란하게 매듭지어집니다.',
  },
  {
    cards: ['major-15', 'major-06'],
    title: '강렬한 끌림과 진심의 시험대',
    body: '악마와 연인 카드가 나란히 놓였습니다. 눈을 뗄 수 없는 강렬한 매력과 유혹이 흐르지만, 집착이 아닌 존중과 자유로운 진심을 선택할 때 진짜 사랑으로 승화됩니다.',
  },
  {
    cards: ['major-09', 'major-17'],
    title: '고요한 성찰 끝에 찾아온 별빛',
    body: '은둔자의 등불과 별의 희망이 만났습니다. 혼자 깊게 고민하고 버텨온 시간이 결코 헛되지 않았으며, 이제 그 깨달음이 맑은 희망의 빛으로 이어집니다.',
  },
  {
    cards: ['major-04', 'major-03'],
    title: '황제와 여황제의 완벽한 조화',
    body: '단단한 구조와 따뜻한 풍요가 완벽한 균형을 이룹니다. 이성과 감성, 안정과 매력이 조화를 이루어 관계든 일이든 가장 든든한 기반이 세워집니다.',
  },
  {
    cards: ['major-08', 'major-14'],
    title: '부드러운 인내와 깊은 치유의 합주',
    body: '힘과 절제 카드가 함께 마음을 감쌉니다. 서두르지 않는 따뜻한 인내와 균형 감각이 어려운 상황까지 놀랍도록 부드럽게 풀어냅니다.',
  },
  {
    cards: ['cups-01', 'cups-02'],
    title: '마음이 넘쳐 서로에게 닿는 사랑',
    body: '컵 에이스의 순수한 설렘이 컵 2의 쌍방 교감으로 이어집니다. 혼자만의 감정이 아니라 서로의 진심이 아름답게 화답하는 로맨틱한 조합입니다.',
  },
  {
    cards: ['cups-09', 'cups-10'],
    title: '소원 성취와 완전한 행복의 이중주',
    body: '바라던 개인적 만족이 소중한 사람들과 함께 나누는 깊은 평화로 확장됩니다. 마음이 더없이 충만해지는 축복 같은 흐름입니다.',
  },
  {
    cards: ['pentacles-09', 'pentacles-10'],
    title: '자립적 품격과 오래가는 번영',
    body: '스스로 일군 우아한 여유가 오래 지속되는 탄탄한 기반으로 이어집니다. 재물과 커리어에서 더할 나위 없이 든든한 성취 조합입니다.',
  },
  {
    cards: ['wands-06', 'major-19'],
    title: '박수갈채와 눈부신 승리',
    body: '완드 6의 공개적 인정과 태양의 찬란함이 겹쳤습니다. 시험, 승진, 발표, 사랑 어느 영역이든 주인공처럼 빛나는 승리를 거머쥐게 됩니다.',
  },
  {
    cards: ['swords-01', 'major-11'],
    title: '명쾌한 진실과 공정한 판결',
    body: '소드 에이스의 예리한 통찰과 정의의 공정함이 결합했습니다. 애매하던 문제가 투명하게 정리되며 정직하고 합리적인 쪽이 확실한 승리를 얻습니다.',
  },
  {
    cards: ['swords-09', 'major-17'],
    title: '불안한 밤을 녹이는 희망의 별',
    body: '소드 9의 깊은 걱정을 별 카드가 다정히 감싸 안습니다. 지금 당신을 괴롭히는 불안은 곧 걷히고, 생각보다 훨씬 맑고 희망적인 결말이 기다립니다.',
  },
]

const ELEMENT_PAIR_MATRIX: Record<string, { title: string; body: string }> = {
  'fire+fire': {
    title: '불과 불의 증폭 · 멈추지 않는 열정',
    body: '추진력과 에너지가 매우 강하게 겹쳐 있습니다. 망설임을 뚫고 빠르게 판을 바꾸는 힘이 탁월하지만, 과열되어 서두르지 않도록 호흡 조절만 챙기면 압도적인 성과를 냅니다.',
  },
  'water+water': {
    title: '물과 물의 공명 · 깊고 섬세한 감정선',
    body: '감수성과 직관, 정서적 유대가 매우 짙게 흐르는 조합입니다. 논리보다 진심과 공감의 언어가 훨씬 크게 작용하며, 마음을 솔직히 나눌수록 깊은 치유와 연결이 일어납니다.',
  },
  'air+air': {
    title: '공기와 공기의 명료함 · 날카로운 지성',
    body: '이성적 분석, 대화, 명확한 의사결정이 흐름을 주도합니다. 머리가 빠르게 돌아가 해법을 찾기 좋지만, 생각이 너무 많아져 피곤해지지 않도록 실행으로 연결하세요.',
  },
  'earth+earth': {
    title: '흙과 흙의 견고함 · 현실적이고 탄탄한 결실',
    body: '눈에 보이고 손에 잡히는 실속과 안정감이 최우선으로 작동합니다. 느려 보여도 가장 확실하고 오래가는 성과가 쌓이는 든든한 에너지입니다.',
  },
  'fire+water': {
    title: '불과 물의 만남 · 뜨거운 열정과 깊은 감정의 조율',
    body: '직진하려는 의지(불)와 섬세하게 느끼려는 마음(물)이 교차합니다. 서로 부딪히면 감정 기복이 생길 수 있지만, 잘 어우러지면 뜨거운 낭만과 창조적인 감동으로 피어납니다.',
  },
  'fire+air': {
    title: '불과 공기의 시너지 · 바람을 탄 불꽃',
    body: '명쾌한 아이디어(공기)가 뜨거운 실행력(불)을 만나 거침없이 퍼져 나갑니다. 기획과 행동, 소통과 추진력이 최고의 속도로 맞물리는 매우 역동적인 조합입니다.',
  },
  'fire+earth': {
    title: '불과 흙의 균형 · 꿈을 현실로 빚어내는 힘',
    body: '뜨거운 열정(불)이 성실한 현실 감각(흙)을 만나 단순한 의욕을 넘어 눈에 보이는 실질적 결과물로 완성됩니다. 속도와 안정의 균형을 맞추면 큰 결실을 거둡니다.',
  },
  'water+air': {
    title: '물과 공기의 대화 · 가슴과 머리의 균형',
    body: '마음의 끌림(물)과 이성적 판단(공기)이 나란히 서 있습니다. 감정을 언어로 부드럽게 표현하고, 차가운 논리에 따뜻한 배려를 더할 때 가장 지혜로운 답이 나옵니다.',
  },
  'water+earth': {
    title: '물과 흙의 비옥함 · 마음을 적셔 꽃피우는 안정',
    body: '따뜻한 진심(물)이 든든한 토양(흙)에 스며들어 가장 안정적이고 풍요로운 결실을 맺습니다. 사랑은 깊은 신뢰로, 일과 재물은 꾸준한 성장으로 이어지는 조화로운 조합입니다.',
  },
  'air+earth': {
    title: '공기와 흙의 설계 · 치밀한 전략의 현실화',
    body: '명석한 계획(공기)이 꼼꼼한 실행(흙)으로 착착 구현되는 실무 최강 조합입니다. 감정에 흔들리지 않고 전략과 성실함으로 원하는 목표를 차분히 완성해 냅니다.',
  },
}

const ORIENTATION_FLOW_2: Record<string, { title: string; body: string }> = {
  UU: {
    title: '막힘없이 이어지는 순방향 흐름',
    body: '두 카드 모두 정방향으로 열려 있어 에너지의 저항이 적습니다. 의도한 방향대로 자연스럽고 투명하게 흘러가는 긍정적인 리듬입니다.',
  },
  UR: {
    title: '좋은 출발 뒤 마주하는 점검 포인트',
    body: '초반의 기운은 밝고 순조롭지만 후반부에 내면의 망설임이나 숨은 변수가 놓여 있습니다. 방심하지 않고 디테일과 페이스를 챙기면 흐름을 끝까지 지킬 수 있습니다.',
  },
  RU: {
    title: '초반의 답답함을 딛고 열리는 반전',
    body: '처음에는 조금 막히거나 조심스러웠던 기운이 뒤로 갈수록 시원하게 풀리며 정방향으로 회복됩니다. 고비를 넘길수록 상황이 당신 편으로 기울어집니다.',
  },
  RR: {
    title: '잠시 멈춰 내면을 정비하는 리셋 구간',
    body: '두 카드 모두 역방향으로 놓여 지금은 밖으로 밀어붙이기보다 속도를 늦추고 내면의 기준과 현실 조건을 재정비하라는 신호입니다. 점검 뒤에 다시 움직이면 훨씬 안전합니다.',
  },
}

const ORIENTATION_FLOW_3: Record<string, { title: string; body: string }> = {
  UUU: {
    title: '처음부터 끝까지 막힘없는 순풍 아크',
    body: '세 장 모두 정방향으로 정렬되어 에너지가 아주 맑고 곧게 흐릅니다. 불필요한 의심을 내려놓고 지금 열린 순풍을 믿고 당당히 나아가도 좋은 시기입니다.',
  },
  UUR: {
    title: '순조로운 전개 끝, 마지막 마무리 점검',
    body: '초반과 중반의 흐름이 탄탄하지만 마지막 단계에서 방심하거나 마무리가 느슨해지지 않도록 주의가 필요합니다. 끝까지 디테일을 챙기면 훌륭하게 완성됩니다.',
  },
  URU: {
    title: '중간 변수를 지혜롭게 넘어 해피엔딩으로',
    body: '시작과 끝이 모두 밝고, 중간에 잠시 흔들리거나 점검할 고비가 끼어 있는 구조입니다. 중간의 작은 변수를 유연하게 넘기면 결국 원하던 좋은 결실에 도달합니다.',
  },
  RUU: {
    title: '초반의 정체를 깨고 힘차게 상승하는 반등 아크',
    body: '지금까지의 답답함이나 망설임은 서서히 걷히고, 중반 이후부터 기운이 확연히 밝아지며 힘차게 풀려나가는 매우 기분 좋은 상승 곡선입니다.',
  },
  RUR: {
    title: '잠깐의 숨통 뒤, 깊은 재정비가 필요한 구간',
    body: '중간에 긍정적인 가능성과 힌트가 비치지만 전후로 조율할 과제가 남아 있습니다. 단기 승부보다 차분히 내실을 다지며 신중하게 단계를 밟아가세요.',
  },
  RRU: {
    title: '긴 기다림과 고민 끝, 마침내 열리는 결실',
    body: '초·중반에는 다소 무겁고 조심스러운 과정을 지나지만, 마지막 카드가 정방향으로 환하게 열리며 마침내 돌파구와 해답이 찾아오는 극적인 회복 흐름입니다.',
  },
  URR: {
    title: '초반 의욕에 비해 속도 조절이 필요한 흐름',
    body: '시작은 좋았지만 갈수록 피로가 쌓이거나 예상치 못한 변수가 늘어날 수 있습니다. 무리하게 밀기보다 중간에 멈춰 계획을 현실적으로 다듬는 지혜가 필요합니다.',
  },
  RRR: {
    title: '겉보다 속을 먼저 돌보는 깊은 전환의 신호',
    body: '세 장 모두 역방향이 나온 것은 "지금 당장 밖에서 억지로 해결하려 하지 말고, 잠시 멈춰 근본적인 방향과 내면의 피로부터 살피라"는 매우 명확한 보호 메시지입니다.',
  },
}

function verdictToScore(verdict: YesNoVerdict): number {
  switch (verdict) {
    case 'strong_yes':
      return 92
    case 'soft_yes':
      return 74
    case 'neutral':
      return 52
    case 'soft_no':
      return 32
    case 'strong_no':
      return 16
  }
}

function buildYesNoSummary(drawnCards: DrawnCard[]): YesNoSummary {
  const weights = drawnCards.length === 3 ? [0.25, 0.3, 0.45] : drawnCards.length === 2 ? [0.55, 0.45] : [1]
  const weightedScore = Math.round(
    drawnCards.reduce((acc, item, idx) => {
      const data = item.isReversed ? item.card.reversed : item.card.upright
      const combined = (verdictToScore(data.yesNo) * 0.65 + data.energyScore * 0.35)
      return acc + combined * weights[idx]
    }, 0)
  )

  if (weightedScore >= 80) {
    return {
      verdict: 'strong_yes',
      badgeLabel: '강한 YES',
      title: '확신을 가지고 나아가도 좋은 긍정 신호입니다',
      description: '카드의 에너지가 명쾌하게 열려 있습니다. 망설임으로 타이밍을 놓치기보다 당신의 의지를 믿고 힘차게 한 걸음 내디뎌 보세요.',
      score: weightedScore,
    }
  }
  if (weightedScore >= 64) {
    return {
      verdict: 'soft_yes',
      badgeLabel: '부드러운 YES',
      title: '긍정적인 방향이지만 작은 디테일을 챙기면 더 좋습니다',
      description: '전반적인 흐름이 당신 편을 향하고 있습니다. 서두르기보다 핵심 조건 한두 가지만 차분히 점검하며 진행하면 만족스러운 결과를 얻습니다.',
      score: weightedScore,
    }
  }
  if (weightedScore >= 48) {
    return {
      verdict: 'neutral',
      badgeLabel: '신중한 보류 · WAIT',
      title: '지금 즉답을 내리기보다 조금 더 지켜볼 타이밍입니다',
      description: '긍정과 신중 에너지가 팽팽하게 맞물려 있습니다. 아직 드러나지 않은 정보가 있거나 타이밍을 조금 늦췄을 때 훨씬 유리한 조건이 열립니다.',
      score: weightedScore,
    }
  }
  if (weightedScore >= 33) {
    return {
      verdict: 'soft_no',
      badgeLabel: '완곡한 NO',
      title: '지금 방식 그대로는 아쉬움이 남을 수 있어 재검토가 좋습니다',
      description: '완전히 불가능하다기보다 현재의 타이밍이나 조건에 숨은 변수가 있습니다. 방향을 수정하거나 준비를 보완한 뒤 다시 움직이는 편이 현명합니다.',
      score: weightedScore,
    }
  }
  return {
    verdict: 'strong_no',
    badgeLabel: '단호한 NO',
    title: '지금은 멈추고 나를 보호하는 선택이 가장 현명합니다',
    description: '무리하게 진행하면 에너지 소모나 아쉬운 변수가 클 가능성이 높습니다. 잠시 발걸음을 멈추고 더 안전하고 나은 대안을 찾아보세요.',
    score: weightedScore,
  }
}

function buildOptionComparison(drawnCards: DrawnCard[]): OptionComparisonSummary | undefined {
  const slotA = drawnCards.find((d) => d.slot.role === 'optionA')
  const slotB = drawnCards.find((d) => d.slot.role === 'optionB')
  if (!slotA || !slotB) return undefined

  const dataA = slotA.isReversed ? slotA.card.reversed : slotA.card.upright
  const dataB = slotB.isReversed ? slotB.card.reversed : slotB.card.upright
  const scoreA = dataA.energyScore
  const scoreB = dataB.energyScore
  const diff = scoreA - scoreB

  if (Math.abs(diff) <= 6) {
    return {
      winner: 'tie',
      title: '두 선택지의 에너지가 팽팽하게 균형을 이루고 있습니다',
      optionALabel: `${slotA.slot.shortLabel} · ${slotA.card.nameKo}${slotA.isReversed ? '(역)' : ''}`,
      optionBLabel: `${slotB.slot.shortLabel} · ${slotB.card.nameKo}${slotB.isReversed ? '(역)' : ''}`,
      optionAScore: scoreA,
      optionBScore: scoreB,
      explanation: `두 길 모두 장단점이 뚜렷해 어느 쪽을 골라도 의미 있는 배움이 따릅니다. ${slotA.slot.shortLabel}${josa(slotA.slot.shortLabel, '은', '는')} '${dataA.keywords[0]}'의 결을, ${slotB.slot.shortLabel}${josa(slotB.slot.shortLabel, '은', '는')} '${dataB.keywords[0]}'의 결을 띠니 지금 내 마음이 더 편안히 끌리는 가치에 무게를 두세요.`,
    }
  }

  const winner = diff > 0 ? 'A' : 'B'
  const winItem = winner === 'A' ? slotA : slotB
  const loseItem = winner === 'A' ? slotB : slotA
  const winData = winner === 'A' ? dataA : dataB
  const loseData = winner === 'A' ? dataB : dataA

  return {
    winner,
    title: `${winItem.slot.shortLabel} 쪽에 훨씬 밝고 순조로운 기운이 실려 있습니다`,
    optionALabel: `${slotA.slot.shortLabel} · ${slotA.card.nameKo}${slotA.isReversed ? '(역)' : ''}`,
    optionBLabel: `${slotB.slot.shortLabel} · ${slotB.card.nameKo}${slotB.isReversed ? '(역)' : ''}`,
    optionAScore: scoreA,
    optionBScore: scoreB,
    explanation: `${winItem.slot.shortLabel}에 놓인 '${winItem.card.nameKo}(${winItem.isReversed ? '역방향' : '정방향'})'는 '${winData.keywords[0]}'와 '${winData.keywords[1]}'의 흐름을 열어줍니다. 반면 ${loseItem.slot.shortLabel}의 '${loseItem.card.nameKo}(${loseItem.isReversed ? '역방향' : '정방향'})'는 '${loseData.keywords[0]}'에 따른 부담이나 변수가 상대적으로 커 보이므로, 현재 시점에서는 ${winItem.slot.shortLabel} 쪽이 더 유리합니다.`,
  }
}

function detectNumerologySynergy(drawnCards: DrawnCard[]): SynergyInsight | null {
  if (drawnCards.length < 2) return null

  const numbers = drawnCards.map((d) => (d.card.arcana === 'minor' ? d.card.number : -1))
  const courts = drawnCards.filter((d) => d.card.arcana === 'minor' && d.card.number >= 11)
  const aces = drawnCards.filter((d) => d.card.arcana === 'minor' && d.card.number === 1)

  if (aces.length >= 2) {
    return {
      tag: '수비학 공명',
      title: '에이스(Ace) 다중 출현 · 강력한 새 시작의 물결',
      body: '새로운 시작을 뜻하는 에이스 카드가 여러 장 등장했습니다. 지금 당신의 삶은 정체기를 지나 완전히 신선한 출발선 앞에 서 있으며, 씨앗을 심는 대로 빠르게 자라나는 기운입니다.',
    }
  }

  if (courts.length >= 2) {
    return {
      tag: '인물 카드 공명',
      title: '코트 카드 다중 출현 · 주변 인물과 관계의 영향력',
      body: '인물을 상징하는 코트 카드가 여러 장 놓였습니다. 이번 사안은 혼자만의 고민보다 주변 사람들과의 소통, 태도, 그리고 누군가의 조언이나 반응이 핵심 열쇠가 됩니다.',
    }
  }

  const counts = new Map<number, number>()
  for (const n of numbers) {
    if (n > 0 && n <= 10) counts.set(n, (counts.get(n) ?? 0) + 1)
  }

  for (const [num, count] of counts.entries()) {
    if (count >= 2) {
      const map: Record<number, { title: string; body: string }> = {
        2: {
          title: '숫자 2의 공명 · 선택과 파트너십의 균형',
          body: '균형과 조화를 상징하는 숫자 2가 반복되었습니다. 혼자 밀어붙이기보다 상대와의 호흡을 맞추고, 두 가지 가치 사이의 현명한 균형점을 찾는 것이 핵심입니다.',
        },
        3: {
          title: '숫자 3의 공명 · 확장과 창조적 시너지',
          body: '성장과 확장을 뜻하는 숫자 3이 겹쳤습니다. 작은 시도가 예상보다 넓게 뻗어나가고, 주변과의 협력 속에서 기분 좋은 발전이 일어납니다.',
        },
        4: {
          title: '숫자 4의 공명 · 단단한 기반과 휴식',
          body: '안정과 구조를 의미하는 숫자 4가 강조되었습니다. 급하게 확장하기보다 지금 가진 기반을 탄탄히 다지고 일상의 질서를 세울 때 가장 안전합니다.',
        },
        5: {
          title: '숫자 5의 공명 · 변화의 바람과 성장통',
          body: '역동적인 변화를 알리는 숫자 5가 반복되었습니다. 잠시 흔들리거나 의견이 부딪히는 과정은 더 단단한 다음 단계로 건너가기 위한 자연스러운 성장통입니다.',
        },
        6: {
          title: '숫자 6의 공명 · 회복과 따뜻한 순환',
          body: '조화와 나눔의 숫자 6이 거듭 나타났습니다. 막혔던 감정이 치유되고, 베푼 진심이 다시 따뜻한 도움과 승리로 되돌아오는 기분 좋은 순환기입니다.',
        },
        7: {
          title: '숫자 7의 공명 · 깊은 점검과 영리한 전략',
          body: '성찰과 전략의 숫자 7이 강조되었습니다. 눈앞의 표면만 보지 말고 한 걸음 물러나 본질과 실속을 꼼꼼히 따져볼 때 승산이 커집니다.',
        },
        8: {
          title: '숫자 8의 공명 · 몰입과 전환의 속도',
          body: '실행력과 전환을 뜻하는 숫자 8이 겹쳤습니다. 정체되었던 에너지가 본격적으로 움직이기 시작하며, 꾸준히 쏟은 집중력이 확실한 변화로 이어집니다.',
        },
        9: {
          title: '숫자 9의 공명 · 완성 직전의 성숙함',
          body: '결실 바로 앞을 알리는 숫자 9가 강조되었습니다. 오랜 여정이 거의 마무리 단계에 들어섰으니, 지금까지 쌓은 경험과 내면의 힘을 믿어도 좋습니다.',
        },
        10: {
          title: '숫자 10의 공명 · 한 주기의 마침표와 새 순환',
          body: '완성과 순환의 숫자 10이 거듭 나왔습니다. 오래 이어져 온 한 챕터가 깔끔하게 매듭지어지며, 이전과는 전혀 다른 새 무대가 열릴 준비가 되었습니다.',
        },
      }
      if (map[num]) {
        return { tag: '수비학 공명', ...map[num] }
      }
    }
  }

  return null
}

function buildSynergies(drawnCards: DrawnCard[]): SynergyInsight[] {
  const insights: SynergyInsight[] = []
  const ids = new Set(drawnCards.map((d) => d.card.id))

  // 1. Special iconic pairings
  for (const rule of SPECIAL_PAIRS) {
    if (ids.has(rule.cards[0]) && ids.has(rule.cards[1])) {
      insights.push({
        tag: '스페셜 조합',
        title: rule.title,
        body: rule.body,
      })
      break
    }
  }

  // 2. Major vs Minor balance
  const majorCount = drawnCards.filter((d) => d.card.arcana === 'major').length
  if (drawnCards.length === 1) {
    if (majorCount === 1) {
      insights.push({
        tag: '아르카나 비중',
        title: '메이저 아르카나 출현 · 결코 가볍지 않은 핵심 메시지',
        body: '78장 중 22장뿐인 메이저 아르카나가 단 한 장의 리딩에서 직접 모습을 드러냈습니다. 오늘의 질문은 단순한 스쳐가는 고민이 아니라 지금 당신의 흐름에서 매우 중요한 전환점을 비추고 있습니다.',
      })
    } else {
      insights.push({
        tag: '아르카나 비중',
        title: '마이너 아르카나 출현 · 내 손으로 바꿀 수 있는 현실적 흐름',
        body: '일상의 구체적인 선택과 행동을 다루는 마이너 아르카나가 나왔습니다. 거대한 운명에 끌려가기보다 오늘 당신의 작은 태도와 실천만으로도 충분히 원하는 결과를 만들어낼 수 있습니다.',
      })
    }
  } else {
    if (majorCount === drawnCards.length) {
      insights.push({
        tag: '아르카나 비중',
        title: `메이저 아르카나 ${majorCount}장 · 운명적 전환점의 시기`,
        body: '뽑은 카드가 모두 메이저 아르카나로 채워졌습니다. 지금 마주한 고민은 일시적인 해프닝이 아니라 삶의 결을 한 단계 바꾸는 굵직한 전환점이므로, 눈앞의 유불리보다 큰 방향성을 보고 결정하세요.',
      })
    } else if (majorCount >= 1) {
      insights.push({
        tag: '아르카나 비중',
        title: `메이저 ${majorCount}장 · 마이너 ${drawnCards.length - majorCount}장의 조화`,
        body: '삶의 큰 흐름을 비추는 메이저 카드와 일상의 실천을 돕는 마이너 카드가 균형 있게 섞였습니다. 큰 방향성은 이미 열려 있으니, 구체적인 작은 행동들을 성실히 맞춰갈 때 가장 이상적인 결실이 맺힙니다.',
      })
    } else {
      insights.push({
        tag: '아르카나 비중',
        title: '마이너 아르카나 중심 · 주도권이 온전히 당신에게 있는 흐름',
        body: '모든 카드가 현실과 일상을 다루는 마이너 아르카나입니다. 거창한 운명에 압도되기보다 지금 당신의 영리한 판단, 대화, 그리고 일상적인 선택이 결과를 직접 좌우할 수 있는 주도적인 국면입니다.',
      })
    }
  }

  // 3. Orientation flow arc (for 2 or 3 cards)
  if (drawnCards.length === 2) {
    const key = drawnCards.map((d) => (d.isReversed ? 'R' : 'U')).join('')
    const flow = ORIENTATION_FLOW_2[key]
    if (flow) {
      insights.push({ tag: '에너지 흐름', title: flow.title, body: flow.body })
    }
  } else if (drawnCards.length === 3) {
    const key = drawnCards.map((d) => (d.isReversed ? 'R' : 'U')).join('')
    const flow = ORIENTATION_FLOW_3[key]
    if (flow) {
      insights.push({ tag: '에너지 흐름', title: flow.title, body: flow.body })
    }
  }

  // 4. Elemental interaction
  if (drawnCards.length >= 2) {
    const elements = drawnCards.map((d) => d.card.element)
    const unique = Array.from(new Set(elements))
    if (unique.length === 1) {
      const key = `${unique[0]}+${unique[0]}`
      const match = ELEMENT_PAIR_MATRIX[key]
      if (match) insights.push({ tag: '원소 시너지', ...match })
    } else if (unique.length === 2) {
      const pairKey1 = `${unique[0]}+${unique[1]}`
      const pairKey2 = `${unique[1]}+${unique[0]}`
      const match = ELEMENT_PAIR_MATRIX[pairKey1] ?? ELEMENT_PAIR_MATRIX[pairKey2]
      if (match) insights.push({ tag: '원소 시너지', ...match })
    } else {
      const labels = unique.map((el) => ELEMENT_META[el].labelKo.split(' ')[0]).join(' · ')
      insights.push({
        tag: '원소 시너지',
        title: `${labels} 세 원소의 입체적 균형`,
        body: '서로 다른 세 원소가 골고루 모여 한쪽으로 치우치지 않는 매우 입체적인 시야를 형성했습니다. 감정·이성·행동·현실 중 어느 하나를 억누르지 않고 골고루 활용할 때 가장 완성도 높은 답에 도달합니다.',
      })
    }
  }

  // 5. Numerology / Court resonance
  const numSynergy = detectNumerologySynergy(drawnCards)
  if (numSynergy) {
    insights.push(numSynergy)
  }

  return insights
}

function getDominantElement(drawnCards: DrawnCard[]): ElementType {
  const counts = new Map<ElementType, number>()
  for (const d of drawnCards) {
    counts.set(d.card.element, (counts.get(d.card.element) ?? 0) + 1)
  }
  let best: ElementType = drawnCards[0].card.element
  let max = 0
  for (const [el, c] of counts.entries()) {
    if (c > max) {
      max = c
      best = el
    }
  }
  return best
}

function hasBatchim(text: string): boolean {
  const trimmed = text.trim()
  if (!trimmed) return false
  const last = trimmed[trimmed.length - 1]
  const code = last.charCodeAt(0)
  // Hangul syllables: 0xAC00..0xD7A3
  if (code >= 0xac00 && code <= 0xd7a3) {
    return (code - 0xac00) % 28 !== 0
  }
  // Digits pronounced with batchim in Korean: 0(영), 1(일), 3(삼), 6(육), 7(칠), 8(팔), 10(십)
  return /[013678]$/.test(trimmed)
}

function josa(text: string, withBatchim: string, withoutBatchim: string): string {
  return hasBatchim(text) ? withBatchim : withoutBatchim
}

function getCombinationCountLabel(cardCount: 1 | 2 | 3): string {
  if (cardCount === 1) return '78장 × 정·역방향 = 156가지 1카드 경우의 수 중 선택됨'
  if (cardCount === 2) return '78장 × 77장 × 정·역조합 = 24,024가지 2카드 조합 중 선택됨'
  return '78장 × 77장 × 76장 × 정·역조합 = 3,651,648가지 3카드 조합 중 선택됨'
}

export function generateFullReading(
  question: TarotQuestion,
  drawnCards: DrawnCard[]
): FullReadingResult {
  const categoryId: CategoryId = question.categoryId

  const positionReadings: PositionReading[] = drawnCards.map((item) => {
    const data = item.isReversed ? item.card.reversed : item.card.upright
    const roleTemplate = ROLE_LEAD_TEMPLATES[item.slot.role]
    const leadPrefix = item.isReversed ? roleTemplate.reversed : roleTemplate.upright
    const orientLabel = item.isReversed ? '역방향' : '정방향'

    return {
      slotIndex: item.slot.index,
      slotLabel: item.slot.label,
      slotDescription: item.slot.description,
      cardNameKo: item.card.nameKo,
      cardNameEn: item.card.nameEn,
      isReversed: item.isReversed,
      headline: data.summary,
      roleLead: `${leadPrefix} '${item.card.nameKo} (${orientLabel})'의 에너지로 나타났습니다.`,
      categoryInsight: data.categories[categoryId],
      essence: data.essence,
      advice: data.advice,
      keywords: data.keywords,
      energyScore: data.energyScore,
    }
  })

  const overallScore = Math.round(
    positionReadings.reduce((sum, p) => sum + p.energyScore, 0) / positionReadings.length
  )

  const dominantElement = getDominantElement(drawnCards)
  const synergies = buildSynergies(drawnCards)
  const yesNoSummary = question.isYesNo ? buildYesNoSummary(drawnCards) : undefined
  const optionComparison = question.isOptionComparison
    ? buildOptionComparison(drawnCards)
    : undefined

  const primaryCard = drawnCards[drawnCards.length - 1]
  const primaryData = primaryCard.isReversed
    ? primaryCard.card.reversed
    : primaryCard.card.upright

  const primaryName = primaryCard.card.nameKo
  const primarySubject = `'${primaryName}'${josa(primaryName, '이', '가')}`
  let overallTitle = ''
  if (overallScore >= 82) {
    overallTitle = `빛나는 순풍 · ${primarySubject} 여는 긍정과 도약의 흐름`
  } else if (overallScore >= 65) {
    overallTitle = `안정과 성장 · ${primarySubject} 안내하는 지혜로운 전진`
  } else if (overallScore >= 48) {
    overallTitle = `균형과 전환 · ${primarySubject} 비추는 점검의 타이밍`
  } else {
    overallTitle = `숨 고르기와 보호 · ${primarySubject} 건네는 내면 재정비`
  }

  let overallSummary = ''
  if (drawnCards.length === 1) {
    overallSummary = `${positionReadings[0].headline} ${positionReadings[0].categoryInsight}`
  } else if (drawnCards.length === 2) {
    const first = positionReadings[0]
    const second = positionReadings[1]
    overallSummary = `${first.slotLabel} 자리의 '${first.cardNameKo}'(${first.isReversed ? '역방향' : '정방향'})가 보여준 '${first.keywords[0]}'의 기운이, ${second.slotLabel} 자리의 '${second.cardNameKo}'(${second.isReversed ? '역방향' : '정방향'})가 전하는 '${second.keywords[0]}'의 메시지와 맞물려 있습니다. ${primaryData.advice}`
  } else {
    const first = positionReadings[0]
    const middle = positionReadings[1]
    const last = positionReadings[2]
    overallSummary = `'${first.cardNameKo}(${first.keywords[0]})'에서 출발한 흐름이 '${middle.cardNameKo}(${middle.keywords[0]})'의 핵심 변수를 거쳐, 최종적으로 '${last.cardNameKo}(${last.keywords[0]})'의 방향으로 모여들고 있습니다. ${last.headline} ${primaryData.advice}`
  }

  const actionSteps: string[] = positionReadings.map((p, idx) => {
    if (positionReadings.length === 1) {
      return p.advice
    }
    return `[${idx + 1}. ${p.slotLabel}] ${p.advice}`
  })

  if (actionSteps.length < 3) {
    const elMeta = ELEMENT_META[dominantElement]
    actionSteps.push(
      `[에너지 밸런스] 이번 리딩의 중심 원소는 '${elMeta.labelKo}(${elMeta.trait})'입니다. 오늘 하루 '${primaryCard.card.luckyColor.name}' 계열의 포인트나 차분한 호흡으로 기운을 맞춰 보세요.`
    )
  }

  return {
    question,
    drawnCards,
    overallTitle,
    overallSummary,
    overallScore,
    dominantElement,
    positionReadings,
    yesNoSummary,
    optionComparison,
    synergies,
    actionSteps,
    luckyColor: primaryCard.card.luckyColor,
    affirmation: primaryCard.card.affirmation,
    combinationCountLabel: getCombinationCountLabel(question.cardCount),
  }
}
