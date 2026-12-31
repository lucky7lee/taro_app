import type { Category, CategoryId, PositionRole, SpreadSlot, TarotQuestion } from '../types/tarot'

type SlotSpec = [label: string, shortLabel: string, role: PositionRole, description: string]

export function makeQuestion(
  categoryId: CategoryId,
  subCategoryId: string,
  id: string,
  title: string,
  subtitle: string,
  spreadName: string,
  slots: SlotSpec[],
  notePlaceholder: string,
  flags?: { isYesNo?: boolean; isOptionComparison?: boolean }
): TarotQuestion {
  const mappedSlots: SpreadSlot[] = slots.map(([label, shortLabel, role, description], index) => ({
    index,
    label,
    shortLabel,
    role,
    description,
  }))
  return {
    id,
    categoryId,
    subCategoryId,
    title,
    subtitle,
    cardCount: mappedSlots.length as 1 | 2 | 3,
    spreadName,
    slots: mappedSlots,
    notePlaceholder,
    isYesNo: flags?.isYesNo,
    isOptionComparison: flags?.isOptionComparison,
  }
}

export const CATEGORIES_PART_1: Category[] = [
  {
    id: 'daily',
    title: '오늘 · 기간 운세',
    shortTitle: '오늘 · 기간 운세',
    shortTag: '하루 · 주간 · 올해',
    subtitle: '하루의 결, 이번 주와 달, 올해의 큰 흐름',
    accent: '#E2B96F',
    glowColor: 'rgba(226, 185, 111, 0.24)',
    iconName: 'sun',
    subCategories: [
      {
        id: 'daily-today',
        categoryId: 'daily',
        title: '오늘 하루의 흐름',
        description: '지금 이 하루를 가장 지혜롭게 보내는 법',
        questions: [
          makeQuestion('daily', 'daily-today', 'daily-one-card', '오늘 하루의 핵심 운세와 메시지', '단 한 장으로 오늘의 기운과 핵심 키워드를 읽어봅니다', '원카드 데일리 포커스', [
            ['오늘의 핵심 에너지', '오늘의 카드', 'overview', '오늘 하루 전체를 관통하는 중심 기운과 메시지'],
          ], '예: 오늘 중요한 일정이 있는데 전체적인 기운이 궁금해요.'),
          makeQuestion('daily', 'daily-today', 'daily-luck-caution', '오늘의 행운 포인트와 조심할 변수', '기회를 잡는 법과 미리 피해야 할 포인트를 함께 봅니다', '행운 · 주의 밸런스', [
            ['오늘의 행운 포인트', '행운 포인트', 'luck', '기분 좋은 흐름과 기회를 불러오는 요소'],
            ['미리 챙길 주의점', '주의할 점', 'obstacle', '감정 소모나 실수를 줄이기 위해 살필 변수'],
          ], '예: 바쁜 하루가 예상되는데 어디에 힘을 쓰면 좋을까요?'),
          makeQuestion('daily', 'daily-today', 'daily-timeflow', '오전 · 오후 · 밤 시간대별 하루 흐름', '하루의 기온 변화를 세 구간으로 섬세하게 짚어봅니다', '타임라인 쓰리카드', [
            ['오전의 기운', '오전', 'morning', '하루를 여는 첫 컨디션과 시작의 분위기'],
            ['오후의 전개', '오후', 'afternoon', '가장 활발하게 움직이는 낮 시간대의 핵심 변수'],
            ['저녁과 마무리', '저녁 · 밤', 'evening', '하루를 정리하며 남는 여운과 내일을 위한 힌트'],
          ], '예: 오후에 중요한 약속이 있고 저녁에는 개인 시간이 있어요.'),
        ],
      },
      {
        id: 'daily-period',
        categoryId: 'daily',
        title: '이번 주 · 이번 달 운세',
        description: '가까운 몇 주에서 한 달의 흐름 미리 보기',
        questions: [
          makeQuestion('daily', 'daily-period', 'daily-week-flow', '이번 주의 전체 흐름과 핵심 조언', '주 초반부터 주말까지 에너지 변화와 열쇠를 살핍니다', '위클리 플로우', [
            ['현재 자리한 흐름', '현재 흐름', 'present', '지금 막 시작된 이번 주의 기본 분위기'],
            ['주간 핵심 변수', '핵심 변수', 'hidden', '예상치 못하게 나타날 기회나 점검 포인트'],
            ['이번 주 최고의 조언', '주간 조언', 'advice', '한 주를 만족스럽게 마무리하기 위한 태도'],
          ], '예: 이번 주 새로 시작하는 일정이 많아서 흐름이 궁금해요.'),
          makeQuestion('daily', 'daily-period', 'daily-month-flow', '이번 달의 핵심 기회와 주의할 점', '한 달 동안 찾아올 반가운 기회와 챙길 변수를 봅니다', '먼슬리 밸런스', [
            ['이달의 중심 기운', '이달 기운', 'overview', '이번 달 전체를 감싸는 주된 운의 결'],
            ['기대할 반가운 기회', '기회', 'luck', '놓치지 않고 붙잡으면 좋을 행운 포인트'],
            ['점검할 변수와 조언', '주의 조언', 'obstacle', '한 달을 탄탄히 넘기기 위한 대비책'],
          ], '예: 이번 달에 중요한 이벤트와 계획이 몇 가지 잡혀 있어요.'),
          makeQuestion('daily', 'daily-period', 'daily-month-opportunity', '곧 다가올 뜻밖의 변화와 준비할 것', '가까운 시일 내 문을 두드릴 변화의 방향을 봅니다', '변화 · 준비 투카드', [
            ['다가오는 변화', '다가올 변화', 'future', '가까운 미래에 찾아올 새로운 바람'],
            ['지금 준비할 태도', '준비할 것', 'advice', '그 변화를 기회로 바꾸기 위한 실천 힌트'],
          ], '예: 요즘 정체된 느낌인데 곧 새로운 바람이 불까요?'),
        ],
      },
      {
        id: 'daily-year',
        categoryId: 'daily',
        title: '분기 · 올해의 큰 흐름',
        description: '조금 더 넓은 시야로 보는 계절과 한 해의 물결',
        questions: [
          makeQuestion('daily', 'daily-year', 'daily-quarter-turn', '앞으로 3개월의 전환점과 결실', '가까운 한 계절 동안 일어날 변화와 수확을 짚어봅니다', '분기 전환 쓰리카드', [
            ['지금의 출발선', '현재 기반', 'foundation', '앞으로 3개월을 여는 현재의 토대'],
            ['다가올 핵심 전환점', '전환점', 'timing', '흐름이 바뀌는 중요한 계기와 타이밍'],
            ['3개월 뒤의 결실', '결실', 'outcome', '한 계절이 지나 손에 쥐게 될 성취'],
          ], '예: 앞으로 석 달 동안 어떤 변화가 찾아올지 궁금해요.'),
          makeQuestion('daily', 'daily-year', 'daily-year-luck', '올해 꼭 붙잡아야 할 행운과 주의점', '올 한 해 나를 성장시킬 복과 경계할 지점을 봅니다', '연간 행운 투카드', [
            ['올해의 가장 큰 행운', '핵심 행운', 'luck', '올 한 해 가장 밝게 열리는 복의 통로'],
            ['올해 경계할 함정', '주의 변수', 'obstacle', '시간과 에너지를 빼앗기지 않기 위한 경계'],
          ], '예: 올해 목표를 세웠는데 어디에 집중하면 가장 좋을까요?'),
          makeQuestion('daily', 'daily-year', 'daily-year-theme', '올해를 관통하는 나의 핵심 테마', '한 해 전체를 상징하는 단 한 장의 아키타입 카드', '올해의 시그니처', [
            ['올해의 핵심 테마', '올해 테마', 'overview', '올 한 해 내 삶의 주인공 키워드'],
          ], '예: 올해 나에게 가장 큰 의미가 될 주제가 궁금해요.'),
        ],
      },
      {
        id: 'daily-message',
        categoryId: 'daily',
        title: '우주의 한 마디 · 행운',
        description: '이유 없이 마음이 끌릴 때 받는 직관 메시지',
        questions: [
          makeQuestion('daily', 'daily-message', 'daily-universe-note', '지금 이 순간 내게 가장 필요한 메시지', '복잡한 생각을 잠시 내려놓고 직관의 답을 들어봅니다', '시그니처 원카드', [
            ['지금의 영감 메시지', '핵심 메시지', 'advice', '현재 내면과 상황에 가장 깊게 공명하는 한 마디'],
          ], '예: 콕 집을 고민은 없지만 지금 내게 필요한 말이 듣고 싶어요.'),
          makeQuestion('daily', 'daily-message', 'daily-release-keep', '지금 비워내야 할 것과 꼭 붙잡을 것', '에너지를 가볍게 정리하는 미니멀 투카드', '비움 · 채움 투카드', [
            ['비워내야 할 것', '비울 것', 'obstacle', '더 이상 나를 돕지 못하는 집착이나 습관'],
            ['꼭 지켜야 할 것', '붙잡을 것', 'luck', '앞으로의 나를 단단히 받쳐줄 핵심 가치'],
          ], '예: 머릿속이 복잡한 요즘 무엇을 덜어내면 좋을까요?'),
        ],
      },
    ],
  },
  {
    id: 'love',
    title: '연애 · 사랑',
    shortTitle: '연애 · 사랑',
    shortTag: '속마음 · 썸 · 재회',
    subtitle: '그 사람의 속마음, 연인 관계, 새 인연과 재회',
    accent: '#E091A3',
    glowColor: 'rgba(224, 145, 163, 0.25)',
    iconName: 'heart',
    subCategories: [
      {
        id: 'love-feelings',
        categoryId: 'love',
        title: '썸 · 짝사랑 · 속마음',
        description: '말로 다 전하지 못한 상대의 진짜 마음 읽기',
        questions: [
          makeQuestion('love', 'love-feelings', 'love-inner-mind', '그 사람은 지금 나를 어떻게 생각할까?', '겉으로 보이는 태도와 깊은 속마음, 앞으로의 흐름', '속마음 쓰리카드', [
            ['상대의 겉모습과 태도', '겉마음', 'surface', '상대가 현재 드러내고 있거나 의식하는 감정'],
            ['숨겨진 진짜 속마음', '속마음', 'inner', '쉽게 말하지 못하는 깊은 진심과 끌림'],
            ['앞으로의 관계 흐름', '다가올 흐름', 'future', '두 사람 사이에 펼쳐질 다음 장면'],
          ], '예: 최근 연락 텀이 달라져서 상대의 진짜 마음이 궁금해요.'),
          makeQuestion('love', 'love-feelings', 'love-contact-first', '내가 먼저 다가가거나 연락해도 될까?', '먼저 손을 내밀었을 때의 반응과 타이밍을 짚어봅니다', '접근 · 반응 투카드', [
            ['먼저 다가갈 때의 흐름', '나의 접근', 'yesno', '지금 움직였을 때 만들어지는 분위기'],
            ['기대되는 상대의 반응', '상대 반응', 'other', '상대가 내 표현을 받아들이는 온도'],
          ], '예: 먼저 가볍게 안부를 물어봐도 부담스럽지 않을까요?', { isYesNo: true }),
          makeQuestion('love', 'love-feelings', 'love-some-progress', '지금의 썸 · 짝사랑, 연인으로 이어질까?', '두 사람의 온도 차이와 관계를 진전시키는 열쇠', '썸 진전 쓰리카드', [
            ['나의 감정과 위치', '나의 마음', 'self', '현재 내가 이 관계에 쏟고 있는 진심과 기대'],
            ['상대의 감정과 속도', '상대 마음', 'other', '상대가 느끼는 호감의 크기와 템포'],
            ['연인으로 가는 열쇠', '진전 조언', 'outcome', '관계가 한 단계 깊어지기 위한 핵심 포인트'],
          ], '예: 몇 번 만났는데 서로 호감이 있는 것 같으면서도 확신이 안 서요.'),
        ],
      },
      {
        id: 'love-couple',
        categoryId: 'love',
        title: '현재 연인 · 장기 연애',
        description: '지금 사귀고 있는 연인과의 깊이와 온도 점검',
        questions: [
          makeQuestion('love', 'love-couple', 'love-current-flow', '지금 우리 연애의 온도와 앞으로의 흐름', '현재 사랑의 상태, 숨은 변수, 다가올 미래를 봅니다', '커플 플로우', [
            ['현재 우리 관계의 온도', '현재 온도', 'present', '지금 두 사람 사이에 흐르는 애정과 안정감'],
            ['서로 챙겨야 할 변수', '숨은 변수', 'hidden', '작은 서운함이 커지지 않도록 살필 부분'],
            ['앞으로의 사랑 전망', '미래 흐름', 'future', '두 사람이 함께 걸어갈 다음 계절'],
          ], '예: 오래 만나고 있는데 앞으로도 계속 잘 이어질지 궁금해요.'),
          makeQuestion('love', 'love-couple', 'love-partner-wish', '연인이 지금 나에게 내심 바라는 것', '말하지 못했지만 상대가 기대하는 다정함과 태도', '속마음 바람 투카드', [
            ['상대가 느끼는 아쉬움', '상대 속마음', 'inner', '상대가 표현을 아끼고 있는 내면의 바람'],
            ['사랑을 깊게 하는 행동', '맞춤 조언', 'advice', '상대의 마음을 가장 따뜻하게 채워줄 한 걸음'],
          ], '예: 요즘 연인이 살짝 지쳐 보이는데 내가 어떻게 해주면 좋을까요?'),
          makeQuestion('love', 'love-couple', 'love-boredom-spark', '권태기를 넘기고 다시 설레는 법', '익숙해진 관계에 신선한 온기를 불어넣는 해법', '설렘 회복 쓰리카드', [
            ['익숙함 속 정체 원인', '정체 원인', 'past', '설렘이 잠시 줄어든 진짜 배경'],
            ['아직 살아있는 사랑의 불씨', '남은 매력', 'luck', '두 사람을 다시 묶어줄 변치 않는 장점'],
            ['관계를 되살리는 열쇠', '회복 전략', 'strategy', '다시 두근거림을 깨우는 실질적 행동'],
          ], '예: 큰 싸움은 없는데 예전만큼 설레지 않아 고민이에요.'),
        ],
      },
      {
        id: 'love-new',
        categoryId: 'love',
        title: '새로운 인연 · 소개팅',
        description: '곧 다가올 설렘과 나에게 잘 맞는 사람',
        questions: [
          makeQuestion('love', 'love-new', 'love-new-person', '가까운 시일 내 새로운 인연이 찾아올까?', '다가오는 인연의 분위기와 만나는 통로를 살펴봅니다', '뉴 로맨스 쓰리카드', [
            ['현재 나의 연애 기운', '현재 연애운', 'present', '지금 내 주변을 감싸고 있는 매력과 주파수'],
            ['다가올 인연의 특징', '인연 모습', 'future', '새롭게 스며들 사람의 성향이나 만남의 계기'],
            ['인연을 부르는 행동', '행운 조언', 'advice', '좋은 인연을 놓치지 않기 위한 작은 실천'],
          ], '예: 오랜만에 연애를 시작하고 싶은데 좋은 인연이 올까요?'),
          makeQuestion('love', 'love-new', 'love-blind-date', '소개팅 · 첫 만남의 분위기와 애프터운', '다가오는 만남의 첫인상과 이어질 가능성을 봅니다', '첫 만남 투카드', [
            ['만남의 첫인상과 케미', '첫 케미', 'surface', '처음 마주했을 때 형성되는 호감과 대화 흐름'],
            ['애프터와 발전 가능성', '발전 전망', 'outcome', '만남 이후 자연스럽게 연락이 이어질 흐름'],
          ], '예: 이번 주말 소개팅이 있는데 분위기가 어떨지 궁금해요.'),
          makeQuestion('love', 'love-new', 'love-my-charm', '지금 나를 가장 빛나게 만드는 매력 포인트', '사람들이 내게 끌리는 이유를 한 장으로 확인합니다', '매력 원카드', [
            ['나의 핵심 매력', '매력 포인트', 'luck', '지금 가장 자연스럽게 빛나는 사랑의 아우라'],
          ], '예: 새로운 만남을 앞두고 내 강점을 알고 싶어요.'),
        ],
      },
      {
        id: 'love-reunion',
        categoryId: 'love',
        title: '갈등 · 이별 · 재회',
        description: '서운함 풀기, 헤어진 인연의 여운, 새로운 출발',
        questions: [
          makeQuestion('love', 'love-reunion', 'love-conflict-heal', '우리 사이의 갈등과 서운함, 어떻게 풀까?', '어긋난 지점을 짚고 따뜻해지는 대화법을 찾습니다', '관계 회복 쓰리카드', [
            ['갈등의 숨은 원인', '갈등 원인', 'past', '서로 어긋나게 만든 핵심 감정과 오해의 씨앗'],
            ['상대가 바라는 것', '상대 바람', 'inner', '상대가 내심 기대하는 진심과 태도'],
            ['화해와 회복의 열쇠', '해결 조언', 'advice', '관계를 부드럽게 풀어낼 현명한 한 걸음'],
          ], '예: 사소한 다툼 이후 어색해져서 어떻게 풀면 좋을지 고민이에요.'),
          makeQuestion('love', 'love-reunion', 'love-reunion-flow', '헤어진 그 사람, 아직 인연이 남아있을까?', '남은 미련과 재회 가능성, 나를 위한 최선의 방향', '재회 · 여운 쓰리카드', [
            ['상대에게 남은 여운', '상대 여운', 'inner', '헤어진 이후 상대 마음속에 남아 있는 감정'],
            ['재회 · 연락의 흐름', '재회 흐름', 'future', '다시 연결될 가능성과 현실적인 변수'],
            ['나의 행복을 위한 조언', '핵심 조언', 'advice', '기다림과 새 출발 사이에서 나를 지키는 지혜'],
          ], '예: 헤어진 지 얼마 되지 않았는데 자꾸 생각이 나서 마음이 복잡해요.'),
          makeQuestion('love', 'love-reunion', 'love-let-go', '이제 미련을 정리하고 새 출발할 때일까?', '놓아주는 선택이 나에게 더 큰 행복을 줄지 봅니다', '정리 · 새출발 투카드', [
            ['정리할 때의 흐름', '정리 판단', 'yesno', '지금 마음을 비우고 돌아설 때 열리는 기운'],
            ['놓아준 뒤 찾아올 선물', '이후의 복', 'future', '비워낸 자리에 새롭게 채워질 미래'],
          ], '예: 힘들기만 한 미련을 이제 놓아주는 게 맞는지 확인하고 싶어요.', { isYesNo: true }),
        ],
      },
    ],
  },
  {
    id: 'marriage',
    title: '결혼 · 가정 · 육아',
    shortTitle: '결혼 · 가정',
    shortTag: '배우자 · 가족 · 자녀',
    subtitle: '결혼 궁합, 부부 화합, 가족 관계, 임신과 육아',
    accent: '#E8A89A',
    glowColor: 'rgba(232, 168, 154, 0.24)',
    iconName: 'home',
    subCategories: [
      {
        id: 'marriage-partner',
        categoryId: 'marriage',
        title: '결혼 · 배우자 인연',
        description: '평생을 함께할 인연과 결혼 준비의 흐름',
        questions: [
          makeQuestion('marriage', 'marriage-partner', 'marriage-will-marry', '이 사람과 결혼까지 이어질 수 있을까?', '현실적인 결혼 가능성과 함께 살 때의 조화를 봅니다', '결혼 인연 쓰리카드', [
            ['두 사람의 현실 궁합', '현실 궁합', 'foundation', '일상과 가치관을 함께 맞출 수 있는 기반'],
            ['결혼 전 점검할 과제', '점검 과제', 'obstacle', '미리 대화하고 조율해 두면 좋은 변수'],
            ['결혼으로 가는 흐름', '결혼 전망', 'outcome', '함께 미래를 약속하게 될 전체 방향'],
          ], '예: 지금 만나는 사람과 결혼 이야기를 꺼내도 좋을지 궁금해요.'),
          makeQuestion('marriage', 'marriage-partner', 'marriage-future-spouse', '나와 잘 맞는 평생 배우자의 결', '함께할수록 편안하고 복이 커지는 배우자의 성향', '배우자 인연 투카드', [
            ['잘 맞는 배우자의 성향', '배우자 결', 'other', '나를 든든히 받쳐주고 조화를 이루는 사람'],
            ['좋은 결혼운을 여는 열쇠', '결혼운 팁', 'advice', '단단한 인연을 만나고 지키는 태도'],
          ], '예: 어떤 성향의 사람과 결혼하면 오래 행복할지 궁금해요.'),
          makeQuestion('marriage', 'marriage-partner', 'marriage-prep-flow', '결혼 준비 · 상견례 과정이 순조로울까?', '준비 과정에서 생길 변수와 원만한 조율 포인트', '웨딩 준비 쓰리카드', [
            ['양가 · 주변 분위기', '주변 기운', 'environment', '상견례나 양가 소통에서 흐르는 분위기'],
            ['미리 챙길 현실 변수', '주의 변수', 'obstacle', '예산·일정·의견 차이에서 주의할 부분'],
            ['순조로운 완주 조언', '조율 조언', 'advice', '서로 웃으며 결혼식을 맞이하는 지혜'],
          ], '예: 결혼 준비하면서 사소한 의견 차이가 생겨 걱정이에요.'),
        ],
      },
      {
        id: 'marriage-family',
        categoryId: 'marriage',
        title: '부부 · 가족 화합',
        description: '가정 안의 평화와 세대 간 갈등 풀어내기',
        questions: [
          makeQuestion('marriage', 'marriage-family', 'marriage-couple-peace', '부부 사이의 거리감과 화해의 열쇠', '서로의 피로를 이해하고 가정의 온기를 되찾는 법', '부부 화합 쓰리카드', [
            ['배우자의 숨은 속마음', '배우자 마음', 'inner', '일상 속에 묻혀 말하지 못한 상대의 피로와 진심'],
            ['갈등의 핵심 원인', '핵심 원인', 'obstacle', '반복되는 다툼이나 서운함의 진짜 뿌리'],
            ['따뜻함을 되찾는 해법', '화합 조언', 'advice', '다시 든든한 내 편이 되기 위한 실천'],
          ], '예: 바쁜 생활 속에 배우자와 대화가 줄어든 느낌이에요.'),
          makeQuestion('marriage', 'marriage-family', 'marriage-inlaws', '부모님 · 시댁 · 처가와의 갈등 조율', '가족 간 기대치 차이와 건강한 거리 지키기', '가족 경계 쓰리카드', [
            ['가족이 느끼는 입장', '가족 입장', 'other', '어른들이 현재 바라보는 관점과 기대'],
            ['내가 느끼는 부담의 핵심', '부담 요인', 'obstacle', '마음을 가장 무겁게 누르는 지점'],
            ['지혜로운 조율 전략', '조율 전략', 'strategy', '예의는 지키면서 나와 가정을 보호하는 법'],
          ], '예: 명절이나 가족 행사 때마다 부담이 커서 어떻게 대처할지 고민이에요.'),
          makeQuestion('marriage', 'marriage-family', 'marriage-home-blessing', '우리 가정에 다가오는 기쁜 소식과 복', '집안에 흐르는 전반적인 화목과 행운의 기운', '가정 행운 투카드', [
            ['다가올 기쁜 흐름', '가정 행운', 'luck', '집안에 웃음과 여유를 가져다줄 좋은 기운'],
            ['복을 키우는 집안 태도', '화목 조언', 'advice', '가정의 평화를 더 단단히 지키는 작은 습관'],
          ], '예: 요즘 집안 분위기가 앞으로 어떻게 흘러갈지 궁금해요.'),
        ],
      },
      {
        id: 'marriage-parenting',
        categoryId: 'marriage',
        title: '임신 · 육아 · 자녀',
        description: '새 생명의 기다림과 아이를 향한 따뜻한 지혜',
        questions: [
          makeQuestion('marriage', 'marriage-parenting', 'marriage-baby-plan', '기다리는 새 생명 · 가족 계획의 흐름', '마음의 준비와 가정에 다가오는 따뜻한 에너지', '새 생명 투카드', [
            ['현재의 기운과 타이밍', '흐름 시기', 'timing', '가족 계획과 관련해 흐르는 자연스러운 리듬'],
            ['몸과 마음을 돌보는 조언', '돌봄 조언', 'advice', '조급함을 덜고 편안한 기운을 만드는 태도'],
          ], '예: 아이를 기다리고 있는데 마음을 어떻게 다스리면 좋을까요?'),
          makeQuestion('marriage', 'marriage-parenting', 'marriage-child-mind', '자녀의 속마음과 양육 방향 조언', '아이가 지금 필요로 하는 사랑과 소통의 방식', '자녀 소통 쓰리카드', [
            ['아이의 현재 속마음', '아이 마음', 'inner', '아이가 말로 다 표현하지 못하는 감정과 욕구'],
            ['아이가 가진 빛나는 기질', '아이 강점', 'luck', '칭찬하고 키워주면 크게 빛날 고유한 재능'],
            ['부모에게 필요한 태도', '양육 조언', 'advice', '아이와 신뢰를 깊게 쌓는 다정한 대화법'],
          ], '예: 아이가 요즘 사춘기인지 말수가 줄어서 속마음이 궁금해요.'),
          makeQuestion('marriage', 'marriage-parenting', 'marriage-child-path', '자녀의 학업 · 진로에 필요한 부모의 지지', '아이의 가능성을 열어주는 현명한 응원 방향', '자녀 진로 투카드', [
            ['아이가 빛날 방향성', '진로 방향', 'future', '아이에게 자연스럽게 어울리는 성장의 결'],
            ['부모의 가장 좋은 응원법', '응원 조언', 'advice', '부담은 줄이고 자신감을 키워주는 지지 방식'],
          ], '예: 아이 진로 문제로 고민이 많은데 어떻게 도와주면 좋을까요?'),
        ],
      },
    ],
  },
  {
    id: 'relationship',
    title: '인간관계 · 사회생활',
    shortTitle: '인간관계',
    shortTag: '직장 · 친구 · 손절',
    subtitle: '동료와 상사, 친구, 갈등 해결과 귀인',
    accent: '#8CB4E8',
    glowColor: 'rgba(140, 180, 232, 0.24)',
    iconName: 'users',
    subCategories: [
      {
        id: 'rel-work',
        categoryId: 'relationship',
        title: '직장 동료 · 상사 · 팀',
        description: '사회적 관계 속에서 나를 지키는 소통의 지혜',
        questions: [
          makeQuestion('relationship', 'rel-work', 'rel-first-impression', '상사 · 동료가 바라보는 나의 이미지', '주변 눈에 비친 나의 강점과 보완 포인트를 봅니다', '평판 거울 투카드', [
            ['주변이 느끼는 나의 강점', '보이는 강점', 'surface', '사람들이 나에게 신뢰와 호감을 느끼는 부분'],
            ['살짝 다듬으면 좋을 점', '보완 힌트', 'advice', '오해를 줄이고 관계를 편안하게 만드는 팁'],
          ], '예: 새로운 팀에 합류했는데 사람들이 나를 어떻게 보는지 궁금해요.'),
          makeQuestion('relationship', 'rel-work', 'rel-work-colleague', '불편한 동료 · 상사와의 현명한 처세', '상대의 속사정과 불필요한 마찰을 피하는 전략', '처세 균형 쓰리카드', [
            ['현재 관계의 온도', '현재 온도', 'present', '지금 두 사람 사이에 흐르는 분위기'],
            ['상대의 시선과 속사정', '상대 입장', 'other', '상대가 예민하거나 까다롭게 구는 이유'],
            ['나를 지키는 소통 전략', '소통 전략', 'strategy', '스트레스를 줄이고 신뢰를 지키는 대처법'],
          ], '예: 의견이 자꾸 부딪히는 동료가 있어 출근이 신경 쓰여요.'),
          makeQuestion('relationship', 'rel-work', 'rel-team-harmony', '팀 프로젝트 · 협업의 호흡과 결과', '함께 일하는 사람들과의 시너지와 주의할 변수', '협업 시너지 쓰리카드', [
            ['팀의 강점과 동력', '팀 동력', 'foundation', '함께 모였을 때 발휘되는 긍정적 힘'],
            ['조율이 필요한 마찰 지점', '조율 변수', 'obstacle', '역할 분담이나 소통에서 놓치기 쉬운 부분'],
            ['협업의 최종 성과', '협업 결과', 'outcome', '프로젝트를 마쳤을 때 얻게 될 보람'],
          ], '예: 여러 부서와 함께하는 협업이 원활하게 끝날지 궁금해요.'),
        ],
      },
      {
        id: 'rel-friends',
        categoryId: 'relationship',
        title: '친구 · 지인 · 모임',
        description: '우정의 회복과 새로운 사람들과의 즐거운 인연',
        questions: [
          makeQuestion('relationship', 'rel-friends', 'rel-friend-reconnect', '서먹해진 친구와 다시 가까워질 수 있을까?', '멀어진 이유와 다시 편해지는 화해의 물꼬', '우정 회복 쓰리카드', [
            ['서먹해진 숨은 배경', '어긋난 이유', 'past', '두 사람 사이에 작은 벽이 생긴 계기'],
            ['친구의 현재 속마음', '친구 마음', 'inner', '상대가 지금 나를 떠올리며 느끼는 감정'],
            ['다시 가까워지는 열쇠', '회복 조언', 'advice', '부담 없이 예전의 편안함을 되찾는 방법'],
          ], '예: 친했던 친구와 연락이 뜸해졌는데 먼저 연락해 볼까요?'),
          makeQuestion('relationship', 'rel-friends', 'rel-new-community', '새 모임 · 동호회에서 좋은 인연이 생길까?', '새로운 네트워크에서 만날 사람들과 적응 흐름', '새 모임 투카드', [
            ['모임의 분위기와 케미', '모임 분위기', 'environment', '새 공간에서 내가 느끼게 될 소속감과 활기'],
            ['기대되는 좋은 인연', '인연 전망', 'luck', '뜻이 통하는 친구나 조력자를 만날 가능성'],
          ], '예: 새로운 취미 모임에 나가보려는데 잘 어울릴 수 있을까요?'),
          makeQuestion('relationship', 'rel-friends', 'rel-precious-bond', '지금 내 곁에 꼭 남겨야 할 소중한 인연', '나에게 진짜 힘이 되어주는 사람의 결을 확인합니다', '소중한 인연 원카드', [
            ['나를 지켜주는 인연의 결', '귀한 인연', 'luck', '지금 마음을 나누고 아껴야 할 사람의 특징'],
          ], '예: 인간관계를 정리하고 싶은데 어떤 사람을 곁에 두면 좋을까요?'),
        ],
      },
      {
        id: 'rel-boundary',
        categoryId: 'relationship',
        title: '갈등 · 손절 · 경계선',
        description: '지치는 관계의 정리와 오해 속에서 나를 지키기',
        questions: [
          makeQuestion('relationship', 'rel-boundary', 'rel-distance-or-keep', '나를 지치게 하는 관계, 거리를 둘까?', '유지·조절·정리 중 내 에너지를 지키는 최선', '경계선 쓰리카드', [
            ['이 관계가 주는 의미', '관계 의미', 'present', '지금 이 인연이 내 삶에서 차지하는 역할'],
            ['나를 소모시키는 요인', '소모 요인', 'obstacle', '만날 때마다 피로가 쌓이는 근본 원인'],
            ['나를 지키는 최선의 거리', '거리 조언', 'advice', '마음 다치지 않고 건강한 경계를 세우는 법'],
          ], '예: 오래된 지인인데 만날 때마다 기운이 빠져서 고민이에요.'),
          makeQuestion('relationship', 'rel-boundary', 'rel-rumor-protect', '오해와 소문 속에서 나를 지키는 법', '억울한 상황을 지혜롭게 넘기고 진실을 지키는 전략', '오해 해소 투카드', [
            ['오해의 실체와 흐름', '상황 실체', 'hidden', '겉으로 떠도는 말 너머의 실제 분위기'],
            ['품격 있게 대처하는 법', '대처 전략', 'strategy', '휘말리지 않고 신뢰를 회복하는 태도'],
          ], '예: 본의 아니게 오해가 생긴 것 같아 마음이 쓰여요.'),
          makeQuestion('relationship', 'rel-boundary', 'rel-say-no', '부탁을 거절해도 관계가 괜찮을까?', '정중한 거절이 불러올 실제 반응과 결과', '거절 판단 투카드', [
            ['거절했을 때의 흐름', '거절 판단', 'yesno', '내 한계를 솔직히 말해도 괜찮을지 방향성'],
            ['관계가 유지되는 거절법', '표현 팁', 'advice', '서운함을 최소화하면서 단호하게 말하는 지혜'],
          ], '예: 무리한 부탁을 받았는데 거절하면 사이가 틀어질까 걱정돼요.', { isYesNo: true }),
        ],
      },
      {
        id: 'rel-helper',
        categoryId: 'relationship',
        title: '귀인 · 평판 · 인덕',
        description: '뜻밖의 도움을 줄 조력자와 신뢰의 힘',
        questions: [
          makeQuestion('relationship', 'rel-helper', 'rel-noble-helper', '지금 나에게 힘이 되어줄 귀인의 특징', '손을 잡으면 큰 시너지를 낼 조력자의 힌트', '귀인 원카드', [
            ['도움을 줄 귀인의 결', '귀인 에너지', 'luck', '지금 조언을 구하거나 함께하면 좋은 사람의 특징'],
          ], '예: 혼자 고민이 많은데 어떤 사람에게 조언을 구하면 좋을까요?'),
          makeQuestion('relationship', 'rel-helper', 'rel-trust-boost', '주변에서 신뢰와 평판을 높이는 열쇠', '사람들의 마음을 자연스럽게 얻는 매력과 태도', '인덕 상승 투카드', [
            ['사람들이 호감을 느끼는 점', '신뢰 포인트', 'surface', '내 평판을 가장 크게 올려주는 강점'],
            ['더 큰 인덕을 부르는 태도', '실천 조언', 'advice', '주변의 응원을 끌어당기는 소통 습관'],
          ], '예: 앞으로 더 많은 사람들에게 신뢰받는 사람이 되고 싶어요.'),
        ],
      },
    ],
  },
  {
    id: 'money',
    title: '금전 · 재물 · 투자',
    shortTitle: '금전 · 재물',
    shortTag: '수입 · 투자 · 소비',
    subtitle: '재물 흐름, 투자 판단, 소비·빚 관리와 횡재수',
    accent: '#78C7A1',
    glowColor: 'rgba(120, 199, 161, 0.24)',
    iconName: 'coins',
    subCategories: [
      {
        id: 'money-flow',
        categoryId: 'money',
        title: '전체 재물 · 수입 흐름',
        description: '돈이 들어오고 머무는 전반적인 재정 기류',
        questions: [
          makeQuestion('money', 'money-flow', 'money-overall-flow', '앞으로의 금전 흐름과 재물운 전망', '현재 재정 기운, 새는 구멍, 수익을 키우는 방향', '재물 흐름 쓰리카드', [
            ['현재 나의 재물 기운', '현재 재물운', 'present', '지금 자금 흐름의 안정성과 기반 상태'],
            ['주의할 지출 · 변수', '주의 변수', 'obstacle', '예상치 못한 지출이나 욕심으로 인한 리스크'],
            ['재물을 키우는 방향', '성장 조언', 'outcome', '수입을 늘리고 돈을 단단히 모으는 핵심 전략'],
          ], '예: 앞으로 몇 달간 수입과 저축 흐름이 어떨지 궁금해요.'),
          makeQuestion('money', 'money-flow', 'money-saving-goal', '올해 목표한 목돈 · 저축이 잘 모일까?', '자산이 착실히 쌓이는 흐름과 방해 요소 점검', '목돈 축적 쓰리카드', [
            ['현재 저축 기반', '현재 기반', 'foundation', '목표를 향해 출발하는 지금의 재정 체력'],
            ['저축을 흔드는 유혹', '방해 변수', 'obstacle', '중간에 계획을 흔들 수 있는 소비 패턴'],
            ['목표 달성 전망', '달성 전망', 'outcome', '꾸준히 관리했을 때 손에 쥘 결실'],
          ], '예: 올해 안에 꼭 모으고 싶은 목표 금액이 있어요.'),
          makeQuestion('money', 'money-flow', 'money-windfall', '뜻밖의 수익 · 횡재수가 있을까?', '보너스, 선물, 기분 좋은 금전 소식의 기운', '횡재수 원카드', [
            ['금전 행운 지수', '재물 행운', 'luck', '가까운 시일 내 예상 밖의 이득이나 기회 기운'],
          ], '예: 기대하지 않았던 보너스나 부수입 소식이 들어올까요?'),
        ],
      },
      {
        id: 'money-invest',
        categoryId: 'money',
        title: '주식 · 코인 · 부동산 투자',
        description: '큰 자금을 움직이기 전 냉정하게 점검하기',
        questions: [
          makeQuestion('money', 'money-invest', 'money-invest-buy', '고민 중인 투자, 지금 진입해도 될까?', '기대 이익과 숨은 리스크를 나란히 놓고 판단합니다', '리스크 · 리턴 쓰리카드', [
            ['기대되는 긍정적 흐름', '기대 수익', 'luck', '이 투자가 가져다줄 성장성과 실질 이득'],
            ['숨어 있는 리스크', '숨은 리스크', 'obstacle', '진입 전 반드시 한 번 더 확인할 위험 요소'],
            ['최종 판단 조언', '최종 판단', 'yesno', '진입, 분할 매수, 또는 관망 중 현명한 선택'],
          ], '예: 눈여겨보던 종목/자산이 있는데 지금 들어가도 될까요?', { isYesNo: true }),
          makeQuestion('money', 'money-invest', 'money-hold-or-sell', '보유 중인 자산, 계속 들까(A) 정리할까(B)?', '유지와 매도 두 갈래의 에너지 흐름을 비교합니다', '유지 vs 정리 비교', [
            ['계속 보유(A)의 흐름', '보유(A)', 'optionA', '조금 더 지켜보며 들고 갔을 때의 전개'],
            ['지금 정리(B)의 흐름', '정리(B)', 'optionB', '수익 확정 또는 손절로 현금화했을 때의 흐름'],
            ['현명한 판단 기준', '결정 조언', 'advice', '후회를 줄이는 최적의 전략 기준'],
          ], '예: 지금 들고 있는 투자 자산을 더 버틸지 정리할지 고민이에요.', { isOptionComparison: true }),
          makeQuestion('money', 'money-invest', 'money-asset-style', '나에게 잘 맞는 안정적 자산 증식 방향', '무리하지 않고 재물을 불리는 나만의 재테크 결', '재테크 성향 투카드', [
            ['나의 재물운 강점', '재물 강점', 'foundation', '돈이 가장 잘 붙는 나만의 관리·투자 스타일'],
            ['앞으로 키울 전략', '증식 전략', 'strategy', '장기적으로 자산을 단단히 불리는 방향'],
          ], '예: 공격적 투자보다 나에게 맞는 재테크 방식이 궁금해요.'),
        ],
      },
      {
        id: 'money-spend',
        categoryId: 'money',
        title: '소비 · 대출 · 지출 관리',
        description: '후회 없는 소비 판단과 재정 부담 덜어내기',
        questions: [
          makeQuestion('money', 'money-spend', 'money-big-purchase', '고민 중인 큰 소비 · 구매, 질러도 될까?', '샀을 때의 만족감과 재정 부담을 가볍게 점검합니다', '소비 판단 투카드', [
            ['구매 시 만족과 가치', '구매 판단', 'yesno', '지불한 비용만큼 오래 만족감을 줄지 여부'],
            ['결제 전 확인할 조건', '체크 포인트', 'obstacle', '충동 소비를 피하기 위해 살필 현실 조건'],
          ], '예: 꽤 비싼 물건인데 오래 고민하다가 지금 사도 될지 궁금해요.', { isYesNo: true }),
          makeQuestion('money', 'money-spend', 'money-debt-relief', '대출 · 빚 부담을 줄이는 현실적 돌파구', '무거운 재정 압박에서 숨통을 틔우는 단계적 해법', '재정 회복 쓰리카드', [
            ['현재 부담의 핵심 원인', '현재 진단', 'present', '자금 흐름이 가장 막혀 있는 병목 지점'],
            ['숨통을 틔울 돌파구', '돌파구', 'strategy', '지출 구조 개선이나 수익 보강을 위한 해법'],
            ['안정권으로 가는 흐름', '회복 전망', 'outcome', '차근차근 정리했을 때 되찾게 될 여유'],
          ], '예: 고정비와 대출 부담이 커져서 어떻게 풀어나가면 좋을까요?'),
          makeQuestion('money', 'money-spend', 'money-leak-check', '자꾸 새어 나가는 지출의 숨은 원인', '돈이 모이지 않는 습관과 바로잡는 처방', '지출 점검 투카드', [
            ['돈이 새는 심리적 원인', '누수 원인', 'hidden', '무의식중에 지갑을 열게 만드는 감정이나 습관'],
            ['돈을 지키는 작은 루틴', '절약 조언', 'advice', '스트레스 없이 지출을 줄이는 현실 팁'],
          ], '예: 수입이 적은 편은 아닌데 늘 월말이면 빠듯해요.'),
        ],
      },
      {
        id: 'money-extra',
        categoryId: 'money',
        title: '계약 · 부수입 · 정산',
        description: '사이드 수익 가능성과 금전 거래의 깔끔한 매듭',
        questions: [
          makeQuestion('money', 'money-extra', 'money-side-income', '부업 · N잡 아이디어의 수익화 가능성', '아이디어가 실제 현금 흐름으로 이어질 잠재력', '수익화 투카드', [
            ['아이템의 성장 잠재력', '잠재력', 'future', '시장 반응과 수익으로 연결될 가능성'],
            ['실행 시 핵심 포인트', '실행 전략', 'strategy', '초기 시행착오를 줄이고 성과를 내는 비결'],
          ], '예: 본업 외에 퇴근 후 작은 부업을 시작해 보려 해요.'),
          makeQuestion('money', 'money-extra', 'money-settlement', '밀린 정산 · 금전 거래가 깔끔히 풀릴까?', '받아야 할 돈이나 금전 계약의 원만한 해결 흐름', '정산 흐름 투카드', [
            ['현재 거래의 숨은 상황', '거래 상황', 'hidden', '지연되거나 얽혀 있는 실제 배경'],
            ['깔끔한 해결을 위한 행동', '해결 조언', 'advice', '손해 없이 내 몫을 받아내기 위한 대응법'],
          ], '예: 빌려준 돈이나 밀린 대금이 제때 잘 정리될지 걱정돼요.'),
        ],
      },
    ],
  },
  {
    id: 'career',
    title: '직장 · 취업 · 이직',
    shortTitle: '직장 · 이직',
    shortTag: '취업 · 퇴사 · 승진',
    subtitle: '취업·면접, 이직·퇴사, 승진·연봉과 진로',
    accent: '#9F90E6',
    glowColor: 'rgba(159, 144, 230, 0.25)',
    iconName: 'briefcase',
    subCategories: [
      {
        id: 'career-hire',
        categoryId: 'career',
        title: '취업 · 면접 · 합격',
        description: '원하는 자리에 닿기 위한 합격운과 면접 전략',
        questions: [
          makeQuestion('career', 'career-hire', 'career-interview-pass', '지원한 곳 서류 · 면접 합격 가능성이 있을까?', '현재 경쟁력, 보완점, 최종 결과의 흐름을 봅니다', '합격 전망 쓰리카드', [
            ['지금 나의 경쟁력', '현재 실력', 'present', '지원처에서 긍정적으로 볼 나의 강점과 준비도'],
            ['면접 · 서류 보완 포인트', '보완점', 'obstacle', '실수를 줄이고 인상을 끌어올릴 마지막 체크'],
            ['최종 합격 흐름', '합격 전망', 'outcome', '좋은 소식이 닿을 전체 가능성과 분위기'],
          ], '예: 꼭 가고 싶은 회사에 지원했는데 결과가 어떨지 떨려요.'),
          makeQuestion('career', 'career-hire', 'career-interview-tip', '면접에서 나의 강점을 가장 잘 살리는 법', '면접관의 마음을 사로잡을 태도와 답변 포인트', '면접 필승 투카드', [
            ['가장 돋보일 나의 무기', '핵심 무기', 'luck', '면접 자리에서 자연스럽게 신뢰를 얻는 매력'],
            ['피해야 할 답변 태도', '주의 태도', 'obstacle', '긴장해서 놓치기 쉬운 부분과 보완 팁'],
          ], '예: 곧 최종 면접인데 어떤 분위기로 어필하면 좋을까요?'),
          makeQuestion('career', 'career-hire', 'career-job-timing', '취업 · 재취업 운이 열리는 시기와 방향', '기다림 끝에 내 자리가 열리는 타이밍과 통로', '취업운 시기 쓰리카드', [
            ['지금 취업 기운의 상태', '현재 기운', 'present', '구직 활동의 전반적인 에너지와 컨디션'],
            ['합격운이 열리는 시기', '기회 시기', 'timing', '좋은 제안과 합격 소식이 가까워지는 타이밍'],
            ['합격을 앞당기는 전략', '전략 조언', 'strategy', '지원 방향이나 준비 방식에서 바꿀 포인트'],
          ], '예: 구직 기간이 조금 길어지고 있는데 언제쯤 좋은 소식이 올까요?'),
        ],
      },
      {
        id: 'career-change',
        categoryId: 'career',
        title: '이직 · 퇴사 타이밍',
        description: '떠날 때와 머물 때를 지혜롭게 가늠하기',
        questions: [
          makeQuestion('career', 'career-change', 'career-job-change', '지금 이직을 준비하면 어떤 흐름일까?', '현재 자리 진단, 새 기회의 크기, 성공 전략', '커리어 도약 쓰리카드', [
            ['현재 자리의 진단', '현재 위치', 'present', '지금 직장이 나에게 주는 의미와 한계'],
            ['움직였을 때의 새 기회', '새 기회', 'future', '이직을 시도했을 때 열릴 제안과 조건의 수준'],
            ['이직 성공 핵심 전략', '핵심 전략', 'strategy', '더 나은 곳으로 옮기기 위해 집중할 포인트'],
          ], '예: 올해 안에 이직을 시도해 보고 싶은데 흐름이 궁금해요.'),
          makeQuestion('career', 'career-change', 'career-stay-or-leave', '현재 회사 잔류(A) vs 이직 · 퇴사(B)', '남았을 때와 떠났을 때의 미래를 나란히 비교합니다', '잔류 vs 이직 비교', [
            ['현재 직장 잔류(A)', '잔류(A)', 'optionA', '지금 자리에 머물며 성장할 때의 흐름'],
            ['이직 · 퇴사 선택(B)', '이직(B)', 'optionB', '새로운 환경으로 옮겼을 때 펼쳐질 변화'],
            ['후회 없는 결정 조언', '결정 조언', 'advice', '장기 커리어를 위해 지금 선택할 최선'],
          ], '예: 익숙한 지금 회사를 다닐지, 과감히 이직할지 매일 고민돼요.', { isOptionComparison: true }),
          makeQuestion('career', 'career-change', 'career-resign-gap', '퇴사 후 공백기를 잘 넘길 수 있을까?', '당장 쉬거나 재정비하는 선택의 안정성과 이후 흐름', '퇴사 공백 투카드', [
            ['지금 퇴사해도 괜찮을까', '퇴사 판단', 'yesno', '지금 멈추고 쉬어가는 선택의 현실적 타당성'],
            ['공백기 이후 다가올 길', '이후 흐름', 'future', '재충전 뒤에 새롭게 열리게 될 다음 무대'],
          ], '예: 너무 지쳐서 이직처 없이 먼저 퇴사할까 고민 중이에요.', { isYesNo: true }),
        ],
      },
      {
        id: 'career-eval',
        categoryId: 'career',
        title: '승진 · 연봉 · 사내 평가',
        description: '노력의 정당한 보상과 조직 내 성장',
        questions: [
          makeQuestion('career', 'career-eval', 'career-promotion', '다가오는 인사 평가 · 승진운 전망', '그동안의 성과 인정 여부와 막판 변수 점검', '승진 · 평가 쓰리카드', [
            ['현재 나의 실적 평가', '현재 평가', 'surface', '조직과 상사가 인식하고 있는 나의 기여도'],
            ['평가 전 챙길 숨은 변수', '숨은 변수', 'hidden', '승진·평가 결과에 영향을 줄 막판 요소'],
            ['기대되는 최종 결과', '평가 전망', 'outcome', '인사 평가와 승진에서 마주할 결과 분위기'],
          ], '예: 곧 연말 평가와 승진 시즌인데 좋은 결과가 있을까요?'),
          makeQuestion('career', 'career-eval', 'career-salary-nego', '연봉 협상에서 유리한 결과를 얻는 전략', '내 가치를 당당히 인정받고 원하는 조건을 얻는 팁', '연봉 협상 투카드', [
            ['협상 테이블의 기운', '협상 기운', 'present', '회사의 여력과 나에 대한 필요도 분위기'],
            ['성공을 부르는 협상 전략', '협상 팁', 'strategy', '설득력을 높여 원하는 숫자를 끌어내는 태도'],
          ], '예: 곧 연봉 협상인데 희망 금액을 당당히 제시해도 될까요?'),
          makeQuestion('career', 'career-eval', 'career-presence', '사내에서 내 입지와 존재감을 키우는 법', '조직 안에서 대체 불가능한 인재로 인정받는 열쇠', '입지 강화 투카드', [
            ['내게 기대되는 핵심 역할', '핵심 역할', 'environment', '팀과 조직이 나에게 진정으로 바라는 기여'],
            ['존재감을 높이는 행동', '성장 조언', 'advice', '조용하지만 확실하게 신뢰를 쌓는 실천'],
          ], '예: 회사에서 내 역할과 존재감을 좀 더 탄탄히 다지고 싶어요.'),
        ],
      },
      {
        id: 'career-direction',
        categoryId: 'career',
        title: '적성 · 커리어 재설계',
        description: '오래 행복하게 일할 수 있는 진짜 방향 찾기',
        questions: [
          makeQuestion('career', 'career-direction', 'career-true-fit', '내가 진짜 빛날 수 있는 천직 · 적성 방향', '숨겨진 재능과 장기적으로 보람을 느낄 무대', '천직 탐색 투카드', [
            ['나의 숨은 핵심 재능', '핵심 재능', 'inner', '남들보다 자연스럽게 잘 해내는 나만의 무기'],
            ['가장 잘 어울리는 무대', '진로 방향', 'future', '성취감과 수익을 함께 얻을 수 있는 분야'],
          ], '예: 지금 하는 일이 내 적성에 정말 맞는지 헷갈려요.'),
          makeQuestion('career', 'career-direction', 'career-stay-field', '지금 직무 · 분야에 계속 남는 게 맞을까?', '전문성을 더 팔지 새로운 분야로 틀지 판단', '직무 유지 투카드', [
            ['현재 직무의 장기 전망', '유지 판단', 'yesno', '지금 분야에서 계속 경력을 쌓을 때의 미래'],
            ['커리어를 넓히는 힌트', '확장 조언', 'advice', '유지하든 전환하든 꼭 챙길 성장 포인트'],
          ], '예: 완전히 다른 직무로 커리어 피봇을 해볼지 고민이에요.', { isYesNo: true }),
          makeQuestion('career', 'career-direction', 'career-future-skill', '3년 뒤 나를 성장시킬 핵심 역량', '지금 미리 투자하고 배워두면 큰 자산이 될 힘', '미래 역량 투카드', [
            ['지금 채워야 할 역량', '핵심 역량', 'strategy', '앞으로 경쟁력을 확 높여줄 배움과 경험'],
            ['그 노력이 가져올 보상', '미래 결실', 'outcome', '꾸준히 준비했을 때 열릴 더 큰 기회'],
          ], '예: 앞으로 AI 시대에 어떤 역량을 키우면 좋을지 감을 잡고 싶어요.'),
        ],
      },
    ],
  },
]
