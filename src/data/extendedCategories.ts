import type { ExtendedCategoryId, SuitType, TarotCard } from '../types/tarot'
import { MAJOR_EXTENDED_CATEGORIES, type ExtendedCategoryMap } from './extendedMajorCategories'

const SUIT_DOMAIN_LENS: Record<
  Exclude<SuitType, 'major'>,
  {
    upright: Record<ExtendedCategoryId, [string, string]>
    reversed: Record<ExtendedCategoryId, [string, string]>
  }
> = {
  wands: {
    upright: {
      marriage: ['가정과 배우자 사이에 생동감 넘치는 열정과 추진력이 흐릅니다.', '함께 새로운 목표나 활기찬 계획을 세울수록 유대가 단단해집니다.'],
      business: ['강력한 추진력과 창의적 아이디어가 사업에 불을 붙입니다.', '망설이기보다 빠르게 실행하고 시장을 두드릴수록 성과가 커집니다.'],
      study: ['공부에 대한 뜨거운 의욕과 돌파력이 살아나는 흐름입니다.', '목표를 분명히 세우고 집중력을 몰아붙이면 빠르게 진도가 나갑니다.'],
      move: ['이사·여행·환경 변화에 시원한 활기와 모험심이 함께합니다.', '활동적인 이동과 새로운 도전이 삶에 신선한 전환을 가져옵니다.'],
      health: ['활력과 신진대사가 활발히 깨어나는 역동적인 컨디션입니다.', '땀을 내는 유산소 운동과 적극적인 야외 활동이 기운을 끌어올립니다.'],
    },
    reversed: {
      marriage: ['가정 내에서 조급한 말투나 과열된 고집으로 작은 마찰이 생기기 쉽습니다.', '속도를 조금 낮추고 가족의 호흡을 기다려 주면 편안해집니다.'],
      business: ['의욕은 크지만 방향이 분산되거나 실행 뒷심이 부족해지기 쉽습니다.', '무작정 벌이기보다 수익이 나는 핵심 전략 하나에 화력을 모으세요.'],
      study: ['초반 의욕에 비해 집중력이 금세 식거나 조급함으로 실수가 나오기 쉽습니다.', '욕심을 줄이고 매일 지킬 수 있는 작은 학습 분량부터 완수하세요.'],
      move: ['성급한 이동 결정이나 빡빡한 여행 스케줄로 피로가 쌓이기 쉽습니다.', '일정과 조건을 한 번 더 여유 있게 점검한 뒤 움직이세요.'],
      health: ['과로와 과열로 에너지가 방전되기 직전인 신호입니다.', '무리하게 몸을 몰아붙이지 말고 휴식과 수면으로 연료를 채우세요.'],
    },
  },
  cups: {
    upright: {
      marriage: ['따뜻한 사랑과 깊은 정서적 공감이 가정을 포근하게 감쌉니다.', '서로의 마음을 다정하게 어루만질수록 화목과 축복이 커집니다.'],
      business: ['고객의 마음을 사로잡는 감성 브랜딩과 진정성 있는 협업이 빛납니다.', '신뢰와 호감을 바탕으로 단골과 좋은 파트너가 자연히 모여듭니다.'],
      study: ['감수성과 직관, 배움에 대한 애정이 깊어져 즐겁게 몰입합니다.', '인문·예술·상담·기획 분야와 따뜻한 스터디 환경에서 특히 좋습니다.'],
      move: ['마음이 포근히 안심되는 보금자리나 감동이 남는 힐링 여행운입니다.', '물가나 감성적인 공간, 소중한 사람과 함께하는 이동이 큰 기쁨을 줍니다.'],
      health: ['정서적 안정이 곧 몸의 회복으로 이어지는 부드러운 치유의 흐름입니다.', '충분한 수분 섭취, 따뜻한 차, 마음을 편안하게 하는 휴식이 약이 됩니다.'],
    },
    reversed: {
      marriage: ['서운한 감정을 속으로만 삼키다 가정 안에 미묘한 거리감이 생기기 쉽습니다.', '눈치 보며 쌓아두지 말고 부드러운 언어로 진심을 나누세요.'],
      business: ['감정적인 판단이나 정에 이끌린 거래로 실속을 놓치기 쉽습니다.', '따뜻한 태도는 유지하되 수익과 계약 조건만큼은 냉정히 챙기세요.'],
      study: ['감정 기복이나 컨디션에 따라 공부 효율이 크게 흔들리기 쉽습니다.', '마음을 다독이고 기분과 무관하게 지킬 최소 루틴을 만들어 두세요.'],
      move: ['지나친 기대나 감정적 충동으로 공간·여행지를 결정하면 아쉬움이 남습니다.', '기분이 차분해진 상태에서 현실 조건을 다시 확인하세요.'],
      health: ['감정 피로와 스트레스가 몸의 무기력이나 수면 저하로 번지기 쉽습니다.', '타인의 감정에서 잠시 떨어져 온전히 나를 돌보는 고요한 쉼이 필요합니다.'],
    },
  },
  swords: {
    upright: {
      marriage: ['애매하던 가족 문제를 명쾌한 대화와 공정한 기준으로 깔끔히 정리합니다.', '솔직하되 날카롭지 않은 배려를 더하면 신뢰가 한층 단단해집니다.'],
      business: ['날카로운 시장 분석, 명쾌한 전략, 빈틈없는 계약으로 우위를 점합니다.', '감정이 아닌 데이터와 논리로 승부할 때 확실한 성과를 거둡니다.'],
      study: ['명철한 이해력과 논리적 사고가 빛을 발하는 최상의 지성 흐름입니다.', '핵심 출제 원리를 꿰뚫고 약점을 정확히 보완해 높은 점수를 얻습니다.'],
      move: ['꼼꼼한 비교와 합리적 판단으로 군더더기 없는 최적의 이동을 해냅니다.', '계약 조건과 동선을 명확히 정리할수록 만족도가 크게 올라갑니다.'],
      health: ['몸 상태를 객관적으로 파악하고 잘못된 습관을 단호히 끊어낼 힘이 생깁니다.', '머리를 식히는 호흡법과 규칙적인 수면 관리가 신경을 맑게 합니다.'],
    },
    reversed: {
      marriage: ['날 선 말 한마디나 지나친 시시비비가 가족의 마음에 상처를 남기기 쉽습니다.', '이기려는 대화보다 상대를 이해하려는 따뜻한 숨 고르기가 필요합니다.'],
      business: ['정보 혼선이나 성급한 의사결정, 소통 오해로 손실이 생길 수 있습니다.', '중요한 계약과 발표는 체크리스트로 한 번 더 교차 검증하세요.'],
      study: ['과도한 걱정과 자기 비판으로 머리가 복잡해져 집중력이 떨어집니다.', '완벽주의를 잠시 내려놓고 지금 풀 수 있는 한 문제에만 시선을 두세요.'],
      move: ['예기치 못한 일정 변경이나 소통 착오로 이동 계획이 흔들리기 쉽습니다.', '예약·계약 서류와 세부 조건을 미리 한 번 더 확인하면 안전하게 넘깁니다.'],
      health: ['생각 과부하와 신경 과민으로 불면이나 두통·긴장이 쌓이기 쉽습니다.', '밤늦은 스마트폰과 고민을 멈추고 뇌를 완전히 쉬게 해 주세요.'],
    },
  },
  pentacles: {
    upright: {
      marriage: ['안정적인 경제 기반과 성실한 돌봄 위에 든든하고 오래가는 가정을 가꿉니다.', '작은 일상과 약속을 꾸준히 챙길수록 가족의 신뢰가 깊어집니다.'],
      business: ['눈에 보이는 실질 매출, 탄탄한 재무 관리, 꾸준한 단골 축적이 빛납니다.', '화려한 요행보다 검증된 품질과 성실한 운영이 큰 번영을 부릅니다.'],
      study: ['매일 쌓아 올린 성실한 반복 학습이 흔들리지 않는 실력으로 굳어집니다.', '자격증, 실무 시험, 장기 수험에서 노력한 만큼 100% 성과로 돌아옵니다.'],
      move: ['자산 가치와 실속이 뛰어난 보금자리, 알차고 편안한 이동·정착운입니다.', '현실적인 조건과 예산을 착실히 챙길수록 오래 만족하는 공간이 됩니다.'],
      health: ['규칙적인 식단, 탄탄한 생활 루틴, 꾸준한 운동이 몸을 건강하게 바꿉니다.', '단기 유행보다 매일 반복하는 소박한 건강 습관이 최고의 보약입니다.'],
    },
    reversed: {
      marriage: ['현실적인 비용 부담이나 가사 피로 때문에 일상의 여유가 줄어들기 쉽습니다.', '가계 흐름과 역할을 현실에 맞게 다시 나누며 숨통을 틔우세요.'],
      business: ['고정비 부담이나 수익성 저하, 디테일 누락을 냉정히 점검할 시점입니다.', '새는 비용을 줄이고 기본 상품의 내실을 다지면 흐름이 안정됩니다.'],
      study: ['지루한 반복에 매너리즘이 오거나 기초 점검을 건너뛰기 쉽습니다.', '학습 환경에 작은 변화를 주고 기본 개념부터 차분히 다시 다지세요.'],
      move: ['예상보다 높은 이사·주거 비용이나 준비 부족으로 부담이 커질 수 있습니다.', '예산 한도를 분명히 지키고 실속 있는 대안을 함께 비교하세요.'],
      health: ['바쁜 현실에 치여 식사·수면·운동 같은 기본 루틴이 무너지기 쉽습니다.', '거창한 목표 대신 오늘 따뜻한 식사와 15분 걷기부터 회복하세요.'],
    },
  },
}

export function getExtendedCategoriesForCard(
  card: TarotCard,
  isReversed: boolean
): ExtendedCategoryMap {
  if (card.suit === 'major') {
    const entry = MAJOR_EXTENDED_CATEGORIES[card.id]
    if (entry) {
      return isReversed ? entry.reversed : entry.upright
    }
  }

  const suit = card.suit === 'major' ? 'pentacles' : card.suit
  const data = isReversed ? card.reversed : card.upright
  const lens = isReversed ? SUIT_DOMAIN_LENS[suit].reversed : SUIT_DOMAIN_LENS[suit].upright
  const kw1 = data.keywords[0]
  const kw2 = data.keywords[1]

  const buildDomain = (domain: ExtendedCategoryId, baseRef: string): string => {
    const [lead, tail] = lens[domain]
    return `'${kw1}'와 '${kw2}'의 결이 비추는 흐름입니다. ${lead} ${baseRef} ${tail}`
  }

  return {
    marriage: buildDomain('marriage', data.categories.love),
    business: buildDomain('business', data.categories.money),
    study: buildDomain('study', data.categories.career),
    move: buildDomain('move', data.categories.daily),
    health: buildDomain('health', data.categories.healing),
  }
}

export function hydrateCardWithAllCategories(card: TarotCard): TarotCard {
  const upExt = getExtendedCategoriesForCard(card, false)
  const revExt = getExtendedCategoriesForCard(card, true)
  return {
    ...card,
    upright: {
      ...card.upright,
      categories: {
        ...card.upright.categories,
        ...upExt,
      },
    },
    reversed: {
      ...card.reversed,
      categories: {
        ...card.reversed.categories,
        ...revExt,
      },
    },
  }
}
