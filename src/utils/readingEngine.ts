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

export interface FullReadingResult {
  question: TarotQuestion
  drawnCards: DrawnCard[]
  overallTitle: string
  overallSummary: string
  overallScore: number
  dominantElement: ElementType
  missingElements: ElementType[]
  missingElementAdvice: string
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
  { cards: ['major-06', 'major-19'], title: '사랑과 태양의 축복 조합', body: '연인과 태양 카드가 함께 등장했습니다. 그림자가 걷히고 진심이 투명하게 통하며, 선택과 관계 모두에서 가장 환하고 기쁜 결실이 열리는 최상의 시너지입니다.' },
  { cards: ['major-16', 'major-17'], title: '폭풍 뒤 별빛의 기적 조합', body: '탑의 충격 뒤에 별의 희망이 놓였습니다. 위태롭던 낡은 틀이 깨지는 순간은 놀랍더라도, 그 자리에 훨씬 맑고 진실한 치유와 새 희망이 쏟아져 들어오는 극적인 반전입니다.' },
  { cards: ['major-13', 'major-00'], title: '완전한 끝과 순수한 새 출발', body: '죽음과 바보 카드가 만나 인생의 챕터가 깔끔하게 넘어갑니다. 수명을 다한 짐을 내려놓는 순간 완전히 새롭고 가벼운 모험이 시작됩니다.' },
  { cards: ['major-10', 'major-01'], title: '운명과 실행력의 황금 교차점', body: '운명의 수레바퀴가 열어준 행운의 타이밍에 마법사의 탁월한 실행력이 더해졌습니다. 기회가 왔을 때 당신의 손으로 직접 멋진 현실을 창조할 완벽한 순간입니다.' },
  { cards: ['major-02', 'major-18'], title: '깊은 직관과 무의식의 이중 거울', body: '여사제와 달 카드가 함께 비추고 있습니다. 겉으로 보이는 사실 너머 숨겨진 진실이 있으니 서둘러 판단하지 말고 첫 직감과 내면의 신호를 고요히 신뢰하세요.' },
  { cards: ['major-03', 'pentacles-01'], title: '풍요와 황금 씨앗의 번영 조합', body: '여황제의 풍요로움과 펜타클 에이스의 현실적 기회가 만났습니다. 재물, 일, 사랑 모두에서 풍성하고 실질적인 결실이 자라나는 축복의 신호입니다.' },
  { cards: ['major-07', 'wands-01'], title: '거침없는 점화와 돌파의 에너지', body: '전차의 추진력과 완드 에이스의 뜨거운 불꽃이 결합했습니다. 지금 고민 중인 일은 망설일수록 아까운 타이밍이며, 힘차게 첫 발을 내디디면 단숨에 탄력이 붙습니다.' },
  { cards: ['major-19', 'major-21'], title: '완벽한 완성과 환희의 정점', body: '태양과 세계 카드가 함께 떴습니다. 타로에서 가장 빛나는 성취와 완성의 결합으로, 오랜 노력이 모두의 축복 속에 찬란하게 매듭지어집니다.' },
  { cards: ['major-15', 'major-06'], title: '강렬한 끌림과 진심의 시험대', body: '악마와 연인 카드가 나란히 놓였습니다. 눈을 뗄 수 없는 강렬한 매력과 유혹이 흐르지만, 집착이 아닌 존중과 자유로운 진심을 선택할 때 진짜 사랑으로 승화됩니다.' },
  { cards: ['major-09', 'major-17'], title: '고요한 성찰 끝에 찾아온 별빛', body: '은둔자의 등불과 별의 희망이 만났습니다. 혼자 깊게 고민하고 버텨온 시간이 결코 헛되지 않았으며, 이제 그 깨달음이 맑은 희망의 빛으로 이어집니다.' },
  { cards: ['major-04', 'major-03'], title: '황제와 여황제의 완벽한 조화', body: '단단한 구조와 따뜻한 풍요가 완벽한 균형을 이룹니다. 이성과 감성, 안정과 매력이 조화를 이루어 관계든 일이든 가장 든든한 기반이 세워집니다.' },
  { cards: ['major-08', 'major-14'], title: '부드러운 인내와 깊은 치유의 합주', body: '힘과 절제 카드가 함께 마음을 감쌉니다. 서두르지 않는 따뜻한 인내와 균형 감각이 어려운 상황까지 놀랍도록 부드럽게 풀어냅니다.' },
  { cards: ['cups-01', 'cups-02'], title: '마음이 넘쳐 서로에게 닿는 사랑', body: '컵 에이스의 순수한 설렘이 컵 2의 쌍방 교감으로 이어집니다. 혼자만의 감정이 아니라 서로의 진심이 아름답게 화답하는 로맨틱한 조합입니다.' },
  { cards: ['cups-09', 'cups-10'], title: '소원 성취와 완전한 행복의 이중주', body: '바라던 개인적 만족이 소중한 사람들과 함께 나누는 깊은 평화로 확장됩니다. 마음이 더없이 충만해지는 축복 같은 흐름입니다.' },
  { cards: ['pentacles-09', 'pentacles-10'], title: '자립적 품격과 오래가는 번영', body: '스스로 일군 우아한 여유가 오래 지속되는 탄탄한 기반으로 이어집니다. 재물과 커리어에서 더할 나위 없이 든든한 성취 조합입니다.' },
  { cards: ['wands-06', 'major-19'], title: '박수갈채와 눈부신 승리', body: '완드 6의 공개적 인정과 태양의 찬란함이 겹쳤습니다. 시험, 승진, 발표, 사랑 어느 영역이든 주인공처럼 빛나는 승리를 거머쥐게 됩니다.' },
  { cards: ['swords-01', 'major-11'], title: '명쾌한 진실과 공정한 판결', body: '소드 에이스의 예리한 통찰과 정의의 공정함이 결합했습니다. 애매하던 문제가 투명하게 정리되며 정직하고 합리적인 쪽이 확실한 승리를 얻습니다.' },
  { cards: ['swords-09', 'major-17'], title: '불안한 밤을 녹이는 희망의 별', body: '소드 9의 깊은 걱정을 별 카드가 다정히 감싸 안습니다. 지금 당신을 괴롭히는 불안은 곧 걷히고, 생각보다 훨씬 맑고 희망적인 결말이 기다립니다.' },
  { cards: ['major-00', 'major-01'], title: '순수한 용기와 창조력의 폭발', body: '바보의 대담한 첫걸음에 마법사의 탁월한 실현력이 더해졌습니다. 새로운 일을 시작하거나 창업·이직·고백처럼 판을 새로 짤 때 최고의 조합입니다.' },
  { cards: ['major-02', 'major-09'], title: '침묵 속에서 깨어나는 깊은 통찰', body: '여사제와 은둔자가 함께 나타나 소란을 멈추고 내면의 목소리를 들으라 말합니다. 남의 조언보다 혼자 차분히 정리할 때 가장 정확한 답이 보입니다.' },
  { cards: ['major-06', 'cups-02'], title: '운명적 소울메이트와 진심의 결합', body: '연인과 컵 2가 나란히 놓인 최고의 로맨스 시그널입니다. 서로를 향한 진심이 깊게 공명하며 연애·결혼·핵심 파트너십 모두에 축복이 깃듭니다.' },
  { cards: ['major-07', 'wands-08'], title: '예상보다 훨씬 빠른 급전개', body: '전차와 완드 8이 결합해 정체기가 단숨에 끝납니다. 기다리던 연락, 합격 통보, 계약, 관계 진전이 놀라운 속도로 몰려옵니다.' },
  { cards: ['major-16', 'major-13'], title: '완전한 해체와 근본적 재탄생', body: '탑과 죽음이 함께 등장한 강력한 대변혁의 신호입니다. 낡은 패턴을 미련 없이 완전히 갈아엎을 때 비로소 전혀 다른 차원의 새 삶이 열립니다.' },
  { cards: ['major-15', 'swords-08'], title: '스스로 묶은 불안의 사슬 자각', body: '악마와 소드 8이 겹쳐 보이지 않는 집착과 두려움이 움직임을 막고 있음을 비춥니다. 외부의 적이 아니라 내 안의 두려움만 내려놓으면 바로 해방됩니다.' },
  { cards: ['major-17', 'major-19'], title: '어둠을 완전히 걷어내는 별과 태양', body: '별의 치유와 태양의 환희가 만났습니다. 길었던 기다림과 상처가 완전히 보상받으며, 원하는 꿈이 밝고 당당하게 현실로 빛납니다.' },
  { cards: ['major-18', 'swords-09'], title: '안개 속 과도한 상상 경계', body: '달과 소드 9가 함께 나와 실제보다 걱정이 훨씬 크게 부풀어 있음을 알려줍니다. 밤의 추측을 멈추고 확인 가능한 사실만 차분히 보세요.' },
  { cards: ['major-20', 'cups-06'], title: '그리운 인연의 재회와 부활', body: '심판과 컵 6이 만나 오래전 인연이나 놓쳤던 기회가 다시 문을 두드리는 강력한 재회·복귀 조합입니다. 과거의 매듭이 따뜻하게 풀립니다.' },
  { cards: ['pentacles-01', 'pentacles-10'], title: '황금 씨앗이 대부로 자라는 재물운', body: '펜타클 에이스의 시작이 펜타클 10의 완성으로 이어집니다. 지금 시작하는 일·저축·투자가 오래도록 든든한 자산 기반이 됩니다.' },
  { cards: ['major-11', 'swords-14'], title: '냉철한 지성과 완벽한 공정성', body: '정의와 소드 왕이 결합해 감정을 배제한 최상의 전략적 판단을 돕습니다. 계약, 시험, 법적·공식 절차에서 명쾌하고 유리한 결과를 얻습니다.' },
  { cards: ['major-12', 'major-09'], title: '멈춤 속에서 얻는 깨달음의 시간', body: '매달린 사람과 은둔자가 함께 나왔습니다. 억지로 결과를 밀어붙일수록 꼬이니, 잠시 한 발 물러나 관점을 바꾸면 의외의 출구가 보입니다.' },
  { cards: ['major-14', 'cups-13'], title: '따뜻한 공감과 깊은 정서 치유', body: '절제와 컵 여왕이 만나 지친 마음을 가장 부드럽게 어루만집니다. 관계의 갈등은 따뜻한 대화로 녹아내리고 내면의 평화가 회복됩니다.' },
  { cards: ['major-21', 'major-10'], title: '운명의 완성 · 다음 챕터로의 도약', body: '세계와 운명의 수레바퀴가 맞물리며 한 주기의 성공적 완성 뒤에 곧바로 더 큰 행운의 새 무대가 열립니다.' },
  { cards: ['major-05', 'pentacles-03'], title: '정석 배움과 전문가의 인정', body: '교황과 펜타클 3이 만나 성실한 배움과 협업, 자격증·시험·전문 기술 분야에서 높은 신뢰와 인정을 거두는 탄탄한 조합입니다.' },
  { cards: ['major-08', 'wands-09'], title: '끝까지 버텨 승리하는 강인한 저력', body: '힘과 완드 9가 겹쳤습니다. 마지막 고비가 살짝 버겁게 느껴져도 당신 안에 이미 끝까지 완주할 충분한 저력이 있어 결국 승리합니다.' },
  { cards: ['cups-03', 'wands-04'], title: '모두가 함께 웃는 축하와 축제', body: '컵 3과 완드 4가 만나 기쁜 모임, 합격·승진·기념일 축하, 따뜻한 소속감과 화합이 가득한 행복한 순간을 예고합니다.' },
  { cards: ['swords-03', 'swords-10'], title: '아픈 장의 완전한 종결', body: '소드 3과 소드 10이 만나 오래 마음을 찔렀던 아픔에 드디어 마침표가 찍힙니다. 가장 힘든 고비는 끝났으며 이제 오직 회복만 남았습니다.' },
  { cards: ['pentacles-08', 'pentacles-09'], title: '묵묵한 성실이 빚은 우아한 자립', body: '펜타클 8의 정성스러운 실력이 펜타클 9의 품격 있는 풍요로 보상받습니다. 지금 갈고닦는 실력이 확실한 경제적 여유를 가져다줍니다.' },
  { cards: ['wands-01', 'pentacles-01'], title: '열정과 현실 기회가 동시에 열림', body: '완드 에이스의 뜨거운 영감과 펜타클 에이스의 실질적 보상이 한꺼번에 찾아옵니다. 가슴 뛰는 일이 곧 돈과 성과로 연결되는 최고의 출발입니다.' },
  { cards: ['cups-01', 'wands-01'], title: '사랑과 열정이 한꺼번에 점화됨', body: '컵 에이스와 완드 에이스가 만나 순수한 설렘과 강렬한 끌림이 동시에 타오릅니다. 새로운 로맨스나 창작 프로젝트가 눈부시게 시작됩니다.' },
  { cards: ['swords-01', 'wands-01'], title: '날카로운 아이디어의 즉각 실현', body: '소드 에이스의 명쾌한 기획에 완드 에이스의 추진력이 붙었습니다. 머릿속 구상이 번개처럼 빠르게 현실의 성과로 구현됩니다.' },
  { cards: ['cups-04', 'cups-08'], title: '권태를 딛고 진정한 의미를 찾아 떠남', body: '컵 4의 무료함이 컵 8의 성숙한 결단으로 이어집니다. 더 이상 마음을 채우지 못하는 익숙함에 안주하지 않고 더 깊은 행복을 향해 나아갈 때입니다.' },
  { cards: ['pentacles-05', 'pentacles-06'], title: '어려움 속에서 찾아오는 귀인의 손길', body: '펜타클 5의 고된 시기에 펜타클 6의 따뜻한 도움과 순환이 나타났습니다. 혼자 버티지 말고 도움을 받아들이면 빠르게 안정을 되찾습니다.' },
  { cards: ['swords-06', 'major-17'], title: '거친 파도를 건너 희망의 항구로', body: '소드 6의 잔잔한 이동 끝에 별의 희망이 기다립니다. 힘들었던 환경을 떠나 새 곳으로 옮겨갈수록 마음이 맑아지고 회복됩니다.' },
  { cards: ['wands-13', 'wands-14'], title: '뜨거운 카리스마와 최고의 파워 커플', body: '완드 여왕과 완드 왕이 나란히 놓였습니다. 서로를 빛내는 당당하고 열정적인 파트너십, 혹은 강력한 리더십과 매력의 조화를 뜻합니다.' },
  { cards: ['cups-13', 'cups-14'], title: '깊은 공감과 성숙한 사랑의 완성', body: '컵 여왕과 컵 왕이 만나 서로의 마음을 가장 깊이 이해하고 지켜주는 이상적인 정서적 결합을 이룹니다.' },
  { cards: ['pentacles-13', 'pentacles-14'], title: '풍요와 신뢰가 완성된 황금 파트너십', body: '펜타클 여왕과 펜타클 왕이 함께 나왔습니다. 현실 감각과 따뜻한 안정감이 완벽히 어우러져 가정·사업·재물 모두 크게 번영합니다.' },
]

// Traditional Golden Dawn Elemental Dignities
const ELEMENT_DIGNITY_MATRIX: Record<string, { relation: string; title: string; body: string }> = {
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

const ORIENTATION_FLOW_1: Record<string, { title: string; body: string }> = {
  U: { title: '정방향 에너지 · 막힘없이 열린 흐름', body: '카드가 정방향으로 놓여 본래의 기운이 자연스럽고 투명하게 작동합니다. 불필요한 의심보다 흐름을 믿고 당당히 나아가기 좋습니다.' },
  R: { title: '역방향 에너지 · 내면 점검과 속도 조절', body: '카드가 역방향으로 놓인 것은 나쁜 예언이 아니라 "밖으로 밀어붙이기 전에 숨은 변수나 내면의 컨디션을 먼저 챙기라"는 다정한 보호 신호입니다.' },
}

const ORIENTATION_FLOW_2: Record<string, { title: string; body: string }> = {
  UU: { title: '정 → 정 · 막힘없이 이어지는 순방향 흐름', body: '두 카드 모두 정방향으로 열려 에너지의 저항이 적습니다. 의도한 방향대로 자연스럽고 매끄럽게 흘러가는 긍정적 리듬입니다.' },
  UR: { title: '정 → 역 · 좋은 출발 뒤 챙겨야 할 후반 변수', body: '초반의 기운은 밝지만 후반부에 망설임이나 숨은 변수가 놓여 있습니다. 방심하지 않고 디테일과 페이스를 챙기면 흐름을 끝까지 지킵니다.' },
  RU: { title: '역 → 정 · 초반의 답답함을 딛고 열리는 반전', body: '처음에는 막히거나 조심스러웠던 기운이 뒤로 갈수록 시원하게 풀리며 정방향으로 회복됩니다. 고비를 넘길수록 상황이 유리해집니다.' },
  RR: { title: '역 → 역 · 잠시 멈춰 내면을 정비하는 리셋 구간', body: '두 카드 모두 역방향으로 놓여 지금은 속도를 늦추고 내면의 기준과 현실 조건을 재정비할 때입니다. 점검 뒤에 움직이면 훨씬 안전합니다.' },
}

const ORIENTATION_FLOW_3: Record<string, { title: string; body: string }> = {
  UUU: { title: '정 → 정 → 정 · 처음부터 끝까지 순풍 아크', body: '세 장 모두 정방향으로 정렬되어 에너지가 맑고 곧게 흐릅니다. 열린 순풍을 믿고 자신 있게 추진해도 좋은 최상의 리듬입니다.' },
  UUR: { title: '정 → 정 → 역 · 순조로운 전개 끝, 마무리 점검', body: '초·중반 흐름은 탄탄하지만 마지막 단계에서 방심하거나 마무리가 느슨해지지 않도록 끝까지 디테일을 챙기는 것이 핵심입니다.' },
  URU: { title: '정 → 역 → 정 · 중간 변수를 넘어 해피엔딩으로', body: '시작과 끝이 모두 밝고 중간에 잠시 흔들리는 고비가 끼어 있습니다. 중간 변수를 유연하게 넘기면 결국 원하던 좋은 결실에 닿습니다.' },
  RUU: { title: '역 → 정 → 정 · 정체를 깨고 힘차게 상승하는 반등', body: '지금까지의 답답함과 망설임이 걷히고, 중반 이후부터 기운이 확연히 밝아지며 힘차게 풀려나가는 매우 기분 좋은 상승 곡선입니다.' },
  RUR: { title: '역 → 정 → 역 · 잠깐의 숨통 뒤 신중한 재정비', body: '중간에 긍정적 가능성과 힌트가 비치지만 전후로 조율할 과제가 남아 있습니다. 단기 승부보다 차분히 내실을 다지며 단계를 밟아가세요.' },
  RRU: { title: '역 → 역 → 정 · 긴 고민 끝 마침내 열리는 돌파구', body: '초·중반에는 다소 조심스러운 과정을 지나지만 마지막 카드가 정방향으로 환하게 열리며 마침내 해답과 결실이 찾아오는 극적인 회복 흐름입니다.' },
  URR: { title: '정 → 역 → 역 · 초반 의욕에 비해 속도 조절 필요', body: '시작은 좋았지만 갈수록 피로가 쌓이거나 변수가 늘어날 수 있습니다. 무리하게 밀기보다 중간에 멈춰 계획을 현실적으로 다듬으세요.' },
  RRR: { title: '역 → 역 → 역 · 겉보다 속을 먼저 돌보는 전환 신호', body: '세 장 모두 역방향이 나온 것은 억지로 밖에서 밀어붙이기보다 잠시 멈춰 근본 방향과 내면의 피로부터 살피라는 명확한 보호 메시지입니다.' },
}

const MISSING_ELEMENT_TIPS: Record<ElementType, string> = {
  fire: '열정·실행(불)의 기운이 적습니다. 고민만 길어지지 않도록 오늘 아주 작은 행동 하나를 바로 실행해 불씨를 켜 보세요.',
  water: '감정·공감(물)의 기운이 적습니다. 효율과 논리도 좋지만, 내 마음의 기분과 상대의 감정을 부드럽게 살피는 온기를 더해 보세요.',
  air: '이성·소통(공기)의 기운이 적습니다. 감이나 분위기에만 맡기지 말고 생각을 글로 정리하거나 솔직한 대화를 나누면 훨씬 선명해집니다.',
  earth: '현실·기반(흙)의 기운이 적습니다. 멋진 구상과 감정을 실제 일정, 예산, 구체적인 루틴으로 바닥에 단단히 고정해 보세요.',
  spirit: '운명적 관점보다 지금 일상의 주체적 선택이 중요한 시기입니다.',
}

function hasBatchim(text: string): boolean {
  const trimmed = text.trim()
  if (!trimmed) return false
  const last = trimmed[trimmed.length - 1]
  const code = last.charCodeAt(0)
  if (code >= 0xac00 && code <= 0xd7a3) {
    return (code - 0xac00) % 28 !== 0
  }
  return /[013678]$/.test(trimmed)
}

function josa(text: string, withBatchim: string, withoutBatchim: string): string {
  return hasBatchim(text) ? withBatchim : withoutBatchim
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
      const combined = verdictToScore(data.yesNo) * 0.65 + data.energyScore * 0.35
      return acc + combined * weights[idx]
    }, 0)
  )

  if (weightedScore >= 80) {
    return { verdict: 'strong_yes', badgeLabel: '강한 YES', title: '확신을 가지고 나아가도 좋은 긍정 신호입니다', description: '카드의 에너지가 명쾌하게 열려 있습니다. 망설임으로 타이밍을 놓치기보다 당신의 의지를 믿고 한 걸음 내디뎌 보세요.', score: weightedScore }
  }
  if (weightedScore >= 64) {
    return { verdict: 'soft_yes', badgeLabel: '부드러운 YES', title: '긍정적인 방향이지만 작은 디테일을 챙기면 더 좋습니다', description: '전반적인 흐름이 당신 편을 향하고 있습니다. 핵심 조건 한두 가지만 차분히 점검하며 진행하면 만족스러운 결과를 얻습니다.', score: weightedScore }
  }
  if (weightedScore >= 48) {
    return { verdict: 'neutral', badgeLabel: '신중한 보류 · WAIT', title: '지금 즉답을 내리기보다 조금 더 지켜볼 타이밍입니다', description: '긍정과 신중 에너지가 팽팽하게 맞물려 있습니다. 아직 드러나지 않은 정보가 있거나 타이밍을 조금 늦췄을 때 훨씬 유리한 조건이 열립니다.', score: weightedScore }
  }
  if (weightedScore >= 33) {
    return { verdict: 'soft_no', badgeLabel: '완곡한 NO', title: '지금 방식 그대로는 아쉬움이 남을 수 있어 재검토가 좋습니다', description: '현재의 타이밍이나 조건에 숨은 변수가 있습니다. 방향을 수정하거나 준비를 보완한 뒤 다시 움직이는 편이 현명합니다.', score: weightedScore }
  }
  return { verdict: 'strong_no', badgeLabel: '단호한 NO', title: '지금은 멈추고 나를 보호하는 선택이 가장 현명합니다', description: '무리하게 진행하면 에너지 소모나 아쉬운 변수가 클 가능성이 높습니다. 잠시 멈추고 더 안전한 대안을 찾아보세요.', score: weightedScore }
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
      explanation: `두 길 모두 장단점이 뚜렷합니다. ${slotA.slot.shortLabel}${josa(slotA.slot.shortLabel, '은', '는')} '${dataA.keywords[0]}'의 결을, ${slotB.slot.shortLabel}${josa(slotB.slot.shortLabel, '은', '는')} '${dataB.keywords[0]}'의 결을 띠니 지금 내 마음이 더 편안히 끌리는 가치에 무게를 두세요.`,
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
    explanation: `${winItem.slot.shortLabel}의 '${winItem.card.nameKo}(${winItem.isReversed ? '역방향' : '정방향'})'${josa(winItem.card.nameKo, '은', '는')} '${winData.keywords[0]}'와 '${winData.keywords[1]}'의 흐름을 열어줍니다. 반면 ${loseItem.slot.shortLabel}의 '${loseItem.card.nameKo}'${josa(loseItem.card.nameKo, '은', '는')} '${loseData.keywords[0]}'에 따른 변수가 커 보이므로 현재 시점에서는 ${winItem.slot.shortLabel} 쪽이 더 유리합니다.`,
  }
}

function buildTimingForecast(drawnCards: DrawnCard[], dominantElement: ElementType): TimingForecast {
  const reversedCount = drawnCards.filter((d) => d.isReversed).length
  const majorCount = drawnCards.filter((d) => d.card.arcana === 'major').length
  const hasSlow = reversedCount >= Math.ceil(drawnCards.length / 2)

  if (majorCount === drawnCards.length && drawnCards.length >= 2) {
    return {
      windowLabel: hasSlow ? '내면 정리 후 찾아올 결정적 전환기' : '운명적 분기점 · 곧 찾아올 변화',
      paceLabel: hasSlow ? '숙성 후 전환' : '운명적 타이밍',
      detail: '메이저 아르카나가 흐름을 주도하고 있어 단순한 날짜보다 "준비된 순간"에 맞춰 전환점이 열립니다. 주변에서 반복되는 신호와 우연을 유심히 살펴보세요.',
    }
  }

  switch (dominantElement) {
    case 'fire':
      return {
        windowLabel: hasSlow ? '2~4주 내 (속도 조절 후 전개)' : '수일 ~ 2주 이내 (빠른 전개)',
        paceLabel: hasSlow ? '다소 지연된 점화' : '매우 빠름 · 즉각적',
        detail: '불(완드)의 기운이 중심이라 변화가 매우 빠르게 찾아옵니다. 망설이기보다 기회가 보일 때 민첩하게 움직일수록 타이밍을 잡기 좋습니다.',
      }
    case 'air':
      return {
        windowLabel: hasSlow ? '3~6주 내 (정보 정리 후 결론)' : '1~4주 이내 (결단 직후 급진전)',
        paceLabel: hasSlow ? '검토 후 진행' : '빠르고 명쾌함',
        detail: '공기(소드)의 기운이 강해 결정이나 대화가 오가는 순간 빠르게 판이 정리됩니다. 명확한 소통이 시기를 앞당기는 열쇠입니다.',
      }
    case 'water':
      return {
        windowLabel: hasSlow ? '1~3개월 내 (감정 숙성 필요)' : '2주 ~ 한 계절(1~2개월)',
        paceLabel: hasSlow ? '천천히 스며듦' : '부드러운 숙성',
        detail: '물(컵)의 흐름은 억지로 재촉할수록 멀어지고, 마음이 자연스럽게 무르익을 때 깊어집니다. 따뜻한 교감과 여유 속에서 좋은 소식이 닿습니다.',
      }
    default:
      return {
        windowLabel: hasSlow ? '3~6개월 이상 (기반 보강 후 결실)' : '1~3개월 이상 (탄탄한 축적)',
        paceLabel: hasSlow ? '차분한 장기전' : '묵직하고 확실함',
        detail: '흙(펜타클)의 기운은 당장 하루아침에 바뀌기보다 성실한 축적이 쌓여 확실하고 오래가는 결실로 돌아오는 리듬입니다.',
      }
  }
}

function detectCourtAndNumerologySynergies(drawnCards: DrawnCard[]): SynergyInsight[] {
  const results: SynergyInsight[] = []
  if (drawnCards.length < 2) return results

  const minors = drawnCards.filter((d) => d.card.arcana === 'minor')
  const courts = minors.filter((d) => d.card.number >= 11)
  const aces = minors.filter((d) => d.card.number === 1)

  // Court Card Rank Specific Patterns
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

  // Aces / Repeated numbers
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

  // Numerical Progression Arc (Ascending / Descending across 3 cards)
  if (drawnCards.length === 3) {
    const nums = drawnCards.map((d) => (d.card.arcana === 'major' ? d.card.number : d.card.number))
    if (nums[0] < nums[1] && nums[1] < nums[2]) {
      results.push({
        tag: '숫자 흐름 아크',
        title: `숫자 상승 전개 (${nums[0]} → ${nums[1]} → ${nums[2]}) · 점진적 성장과 성숙`,
        body: '카드 숫자가 차례대로 커지는 상승 구조입니다. 시간이 흐를수록 상황의 규모와 완성도가 커지며, 초반보다 후반으로 갈수록 더 뚜렷한 결실을 맺게 됩니다.',
      })
    } else if (nums[0] > nums[1] && nums[1] > nums[2]) {
      results.push({
        tag: '숫자 흐름 아크',
        title: `숫자 정리 전개 (${nums[0]} → ${nums[1]} → ${nums[2]}) · 본질로의 회귀와 단순화`,
        body: '카드 숫자가 점차 작아지는 정리 구조입니다. 복잡하게 얽혀 있던 부담을 덜어내고 가장 단순하고 순수한 본질로 돌아갈 때 오히려 해답이 선명해집니다.',
      })
    }
  }

  return results
}

function buildSynergies(drawnCards: DrawnCard[]): SynergyInsight[] {
  const insights: SynergyInsight[] = []
  const ids = new Set(drawnCards.map((d) => d.card.id))

  // 1. Iconic Special Pairings (match up to 2 pairs in 3-card spreads!)
  let matchedPairs = 0
  for (const rule of SPECIAL_PAIRS) {
    if (ids.has(rule.cards[0]) && ids.has(rule.cards[1])) {
      insights.push({ tag: '스페셜 조합', title: rule.title, body: rule.body })
      matchedPairs++
      if (matchedPairs >= 2) break
    }
  }

  // 2. Major vs Minor Arcana & Suit Dominance
  const majorCount = drawnCards.filter((d) => d.card.arcana === 'major').length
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
      const minorSuits = drawnCards.map((d) => d.card.suit)
      const uniqueSuits = Array.from(new Set(minorSuits))
      if (uniqueSuits.length === 1) {
        const s = SUIT_META[uniqueSuits[0]]
        insights.push({ tag: '단일 수트 집중', title: `전부 ${s.labelKo} · 한 영역에 에너지를 집중하는 시기`, body: `모든 카드가 '${s.labelKo}'로 통일되었습니다. ${s.description} 영역이 지금 질문의 100% 핵심이므로 다른 잡념을 덜고 이 본질에 집중하세요.` })
      } else {
        insights.push({ tag: '아르카나 비중', title: '마이너 아르카나 중심 · 주도권이 온전히 당신에게 있는 흐름', body: '모든 카드가 현실과 일상을 다루는 마이너 아르카나입니다. 지금 당신의 영리한 판단, 대화, 그리고 일상적인 행동이 결과를 직접 바꿀 수 있는 주도적 국면입니다.' })
      }
    }
  }

  // 3. Orientation Flow Pattern (all 14 cases across 1, 2, 3 cards)
  const orientKey = drawnCards.map((d) => (d.isReversed ? 'R' : 'U')).join('')
  if (drawnCards.length === 1 && ORIENTATION_FLOW_1[orientKey]) {
    insights.push({ tag: '정·역방향 흐름', ...ORIENTATION_FLOW_1[orientKey] })
  } else if (drawnCards.length === 2 && ORIENTATION_FLOW_2[orientKey]) {
    insights.push({ tag: '정·역방향 흐름', ...ORIENTATION_FLOW_2[orientKey] })
  } else if (drawnCards.length === 3 && ORIENTATION_FLOW_3[orientKey]) {
    insights.push({ tag: '정·역방향 흐름', ...ORIENTATION_FLOW_3[orientKey] })
  }

  // 4. Elemental Dignity (Golden Dawn Traditional Rules)
  if (drawnCards.length >= 2) {
    const elements = drawnCards.map((d) => d.card.element)
    const unique = Array.from(new Set(elements))
    if (unique.length === 1) {
      const match = ELEMENT_DIGNITY_MATRIX[`${unique[0]}+${unique[0]}`]
      if (match) insights.push({ tag: `원소 궁합 · ${match.relation}`, title: match.title, body: match.body })
    } else if (unique.length === 2) {
      const match =
        ELEMENT_DIGNITY_MATRIX[`${unique[0]}+${unique[1]}`] ??
        ELEMENT_DIGNITY_MATRIX[`${unique[1]}+${unique[0]}`]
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

  // 5. Court Cards & Numerology Progression
  insights.push(...detectCourtAndNumerologySynergies(drawnCards))

  return insights
}

function getDominantAndMissingElements(drawnCards: DrawnCard[]): {
  dominant: ElementType
  missing: ElementType[]
} {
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
  const allFour: ElementType[] = ['fire', 'water', 'air', 'earth']
  const missing = allFour.filter((el) => !counts.has(el))
  return { dominant: best, missing }
}

function getCombinationCountLabel(cardCount: 1 | 2 | 3): string {
  if (cardCount === 1) return '78장 × 정·역방향 = 156가지 경우의 수 + 숨은 바닥 카드'
  if (cardCount === 2) return '78장 × 77장 × 정·역조합 = 24,024가지 경우의 수 + 숨은 바닥 카드'
  return '78장 × 77장 × 76장 × 정·역조합 = 3,651,648가지 경우의 수 + 숨은 바닥 카드'
}

export function generateFullReading(
  question: TarotQuestion,
  drawnCards: DrawnCard[],
  shadowCard?: { card: TarotCard; isReversed: boolean }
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

  const { dominant: dominantElement, missing: missingElements } =
    getDominantAndMissingElements(drawnCards)
  const primaryMissing = missingElements[0] ?? 'earth'
  const missingElementAdvice = MISSING_ELEMENT_TIPS[primaryMissing]

  const timingForecast = buildTimingForecast(drawnCards, dominantElement)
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

  const shadowCardInsight: ShadowCardInsight | undefined = shadowCard
    ? (() => {
        const sData = shadowCard.isReversed
          ? shadowCard.card.reversed
          : shadowCard.card.upright
        return {
          card: shadowCard.card,
          isReversed: shadowCard.isReversed,
          headline: `${shadowCard.card.nameKo} (${shadowCard.isReversed ? '역방향' : '정방향'}) · ${sData.keywords[0]}`,
          message: `덱 가장 바닥에 숨어 있던 카드입니다. 겉으로 드러나진 않았지만 이번 고민의 무의식적 배경에는 '${sData.summary}' ${sData.categories[categoryId]}`,
        }
      })()
    : undefined

  // Concrete Do / Don't derived from highest-energy vs lowest-energy card
  const sortedByScore = [...positionReadings].sort((a, b) => b.energyScore - a.energyScore)
  const bestCard = sortedByScore[0]
  const cautionCard = sortedByScore[sortedByScore.length - 1]
  const doGuide = `${bestCard.cardNameKo}의 강점인 '${bestCard.keywords[0]}'을 살려 움직이세요. ${bestCard.advice}`
  const dontGuide =
    cautionCard.isReversed || cautionCard.energyScore < 55
      ? `'${cautionCard.keywords[0]}'에 흔들려 성급히 반응하는 태도를 피하세요. ${cautionCard.advice}`
      : `좋은 흐름에 안주해 기본 점검을 놓치지 않도록 유의하세요. ${missingElementAdvice}`

  const actionSteps: string[] = positionReadings.map((p, idx) =>
    positionReadings.length === 1 ? p.advice : `[${idx + 1}. ${p.slotLabel}] ${p.advice}`
  )
  if (actionSteps.length < 3) {
    actionSteps.push(`[균형 보완] ${missingElementAdvice}`)
  }

  return {
    question,
    drawnCards,
    overallTitle,
    overallSummary,
    overallScore,
    dominantElement,
    missingElements,
    missingElementAdvice,
    timingForecast,
    shadowCardInsight,
    positionReadings,
    yesNoSummary,
    optionComparison,
    synergies,
    doGuide,
    dontGuide,
    actionSteps,
    luckyColor: primaryCard.card.luckyColor,
    affirmation: primaryCard.card.affirmation,
    combinationCountLabel: getCombinationCountLabel(question.cardCount),
  }
}
