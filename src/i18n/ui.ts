import type { LangCode } from './lang'

export interface UiDictionary {
  appName: string
  pageTitle: string
  homeSubtitle: string
  homeBtnSelect: string
  homeBtnDaily: string
  homeReversedLabel: string
  homeReversedOnDesc: string
  homeReversedOffDesc: string
  navHomeBtn: string
  navBottomHome: string
  navBottomAsk: string
  navBottomDeck: string
  navBottomLog: string
  soundOnAria: string
  soundOffAria: string
  langSelectAria: string

  // Step 1~3 Question selection
  step1Badge: (cats: number, count: number) => string
  step1Title: string
  searchPlaceholder: string
  searchEmpty: string
  clearSearchAria: string
  backToCategories: string
  step2Badge: (catName: string) => string
  step2Title: string
  questionCountLabel: (n: number) => string
  step3Badge: (subName: string) => string
  step3Title: string
  cardCountBadge: (n: number) => string
  cardCountLong: (n: number) => string

  // Personal note
  backToQuestions: string
  noteLabel: string
  noteOptional: string
  notePrivacy: string
  btnSkip: string
  btnShuffle: string

  // Shuffle
  btnBack: string
  reversedShort: string
  shuffleBadge: (count: number) => string
  shuffleTitle: string
  shuffleBusy: string
  shuffleReady: (n: number) => string
  btnShuffleMore: string
  btnGoPick: (n: number) => string

  // Card picker
  btnReshuffle: string
  btnReset: string
  pickerDoneTitle: (n: number) => string
  pickerNeedTitle: (remaining: number) => string
  pickerDoneSub: string
  pickerNextSlot: (num: number, label: string) => string
  deckCompleteText: string
  deckSwipeHint: (total: number) => string
  deckJumpStart: string
  deckJumpMid: string
  deckJumpEnd: string
  selectedTrayTitle: string
  tapForKeywords: string
  slotPickWord: string
  upright: string
  reversed: string
  uprightShort: string
  reversedShortTag: string
  btnClose: string
  btnViewReading: string
  btnNeedMoreCards: (remaining: number) => string

  // Result screen
  myStoryLabel: string
  optionCompareLabel: string
  scoreUnit: (n: number) => string
  overallLabel: string
  harmonyIndex: string
  mainElement: string
  luckyColor: string
  tabAll: string
  slotOrdinal: (n: number) => string
  advicePrefix: string
  timingTitle: string
  elementBalanceTitle: string
  astrologyPrefix: string
  luckyNumberLabel: string
  luckyDirectionLabel: string
  shadowCardTitle: string
  synergySectionTitle: string
  doPrefix: string
  dontPrefix: string
  affirmationTitle: string
  btnAnotherWorry: string
  btnGoMenu: string
  btnShareResult: string

  // Share modal
  shareModalTitle: string
  btnCopied: string
  btnCopyText: string
  btnSavePng: string
  btnNativeShare: string

  // History
  historyTitle: (n: number) => string
  historyEmpty: string
  btnDelete: string

  // Encyclopedia
  encyclopediaTitle: string
  encyclopediaSearch: string
  suitAll: string
  suitMajor: string
  suitWands: string
  suitCups: string
  suitSwords: string
  suitPentacles: string
}

export const UI_DICT: Record<LangCode, UiDictionary> = {
  ko: {
    appName: '별빛 타로',
    pageTitle: 'ARCANA ATELIER · 별빛 타로',
    homeSubtitle: '78장의 정통 카드가 비추는 오늘의 답',
    homeBtnSelect: '고민별 질문 고르기',
    homeBtnDaily: '오늘의 운세 1장',
    homeReversedLabel: '역방향 포함',
    homeReversedOnDesc: '정·역 156가지 해석',
    homeReversedOffDesc: '정방향 78가지 해석',
    navHomeBtn: '홈으로',
    navBottomHome: '홈',
    navBottomAsk: '질문',
    navBottomDeck: '도감',
    navBottomLog: '기록',
    soundOnAria: '효과음 끄기',
    soundOffAria: '효과음 켜기',
    langSelectAria: '언어 선택',

    step1Badge: (cats, count) => `1단계 · ${cats}개 주제 · ${count}개 고민`,
    step1Title: '어떤 고민을 비춰볼까요?',
    searchPlaceholder: '고민 검색 (예: 재회, 이직, 시험, 투자, 이사...)',
    searchEmpty: '일치하는 질문이 없습니다. 아래 주제에서 골라보세요.',
    clearSearchAria: '검색어 지우기',
    backToCategories: '큰 주제',
    step2Badge: (catName) => `2단계 · ${catName}`,
    step2Title: '세부 주제를 골라주세요',
    questionCountLabel: (n) => `${n}개 질문`,
    step3Badge: (subName) => `3단계 · ${subName}`,
    step3Title: '질문을 골라주세요',
    cardCountBadge: (n) => `${n}장`,
    cardCountLong: (n) => `총 ${n}장 뽑기`,

    backToQuestions: '질문 선택',
    noteLabel: '추가로 하고 싶은 이야기',
    noteOptional: '(선택)',
    notePrivacy: '서버로 전송되지 않고 기기 안에만 머뭅니다.',
    btnSkip: '건너뛰기',
    btnShuffle: '카드 섞기',

    btnBack: '이전',
    reversedShort: '역방향',
    shuffleBadge: (count) => `78장 셔플 · ${count}회`,
    shuffleTitle: '질문을 떠올리며 카드를 섞어주세요',
    shuffleBusy: '카드를 섞고 있습니다...',
    shuffleReady: (n) => `카드를 펼쳐 ${n}장을 골라주세요`,
    btnShuffleMore: '더 섞기',
    btnGoPick: (n) => `${n}장 뽑으러 가기`,

    btnReshuffle: '다시 섞기',
    btnReset: '초기화',
    pickerDoneTitle: (n) => `${n}장 선택 완료`,
    pickerNeedTitle: (remaining) => `카드 ${remaining}장을 골라주세요`,
    pickerDoneSub: '아래 선택한 카드를 확인하고 해석을 열어보세요',
    pickerNextSlot: (num, label) => `${num}번째 · ${label}`,
    deckCompleteText: '선택 완료',
    deckSwipeHint: (total) => `전체 ${total}장 · 좌우로 밀어 선택`,
    deckJumpStart: '앞',
    deckJumpMid: '중간',
    deckJumpEnd: '끝',
    selectedTrayTitle: '선택한 카드',
    tapForKeywords: '탭하여 키워드 보기',
    slotPickWord: '선택',
    upright: '정방향',
    reversed: '역방향',
    uprightShort: '정',
    reversedShortTag: '역',
    btnClose: '닫기',
    btnViewReading: '해석 보기',
    btnNeedMoreCards: (remaining) => `${remaining}장 더 선택해주세요`,

    myStoryLabel: '나의 이야기',
    optionCompareLabel: '선택지 비교',
    scoreUnit: (n) => `${n}점`,
    overallLabel: '✦ 총평',
    harmonyIndex: '조화 지수',
    mainElement: '중심 원소',
    luckyColor: '행운 컬러',
    tabAll: '전체',
    slotOrdinal: (n) => `${n}번째`,
    advicePrefix: '조언 · ',
    timingTitle: '예상 흐름 시기',
    elementBalanceTitle: '✦ 4원소 에너지 분포 & 균형 보완',
    astrologyPrefix: '✦ 점성학 행성 공명 · ',
    luckyNumberLabel: '행운의 숫자',
    luckyDirectionLabel: '행운의 방위',
    shadowCardTitle: '덱 바닥의 숨은 카드 (무의식 배경)',
    synergySectionTitle: '카드 조합 & 정통 시너지 분석',
    doPrefix: '추천 행동 · ',
    dontPrefix: '주의할 태도 · ',
    affirmationTitle: '✦ 오늘의 확언 ✦',
    btnAnotherWorry: '다른 고민 뽑기',
    btnGoMenu: '메뉴로 가기',
    btnShareResult: '결과 공유하기',

    shareModalTitle: '결과 공유하기',
    btnCopied: '복사되었습니다!',
    btnCopyText: '텍스트 복사하기',
    btnSavePng: '결과 이미지 저장 (PNG)',
    btnNativeShare: '바로 공유하기',

    historyTitle: (n) => `나의 타로 기록 (${n})`,
    historyEmpty: '저장된 타로 기록이 없습니다.',
    btnDelete: '삭제',

    encyclopediaTitle: '78장 타로 도감',
    encyclopediaSearch: '카드 이름 검색...',
    suitAll: '전체 78',
    suitMajor: '메이저',
    suitWands: '완드',
    suitCups: '컵',
    suitSwords: '소드',
    suitPentacles: '펜타클',
  },

  en: {
    appName: 'Starlight Tarot',
    pageTitle: 'ARCANA ATELIER · Starlight Tarot',
    homeSubtitle: '78 classic cards guiding your answer today',
    homeBtnSelect: 'Choose Your Question',
    homeBtnDaily: 'Daily 1-Card Draw',
    homeReversedLabel: 'Include Reversed',
    homeReversedOnDesc: '156 upright & reversed meanings',
    homeReversedOffDesc: '78 upright meanings',
    navHomeBtn: 'Home',
    navBottomHome: 'Home',
    navBottomAsk: 'Ask',
    navBottomDeck: 'Deck',
    navBottomLog: 'Saved',
    soundOnAria: 'Mute sound',
    soundOffAria: 'Enable sound',
    langSelectAria: 'Choose language',

    step1Badge: (cats, count) => `Step 1 · ${cats} Topics · ${count} Questions`,
    step1Title: 'What is on your mind?',
    searchPlaceholder: 'Search topic (love, job, exam, money...)',
    searchEmpty: 'No matching question. Try picking a topic below.',
    clearSearchAria: 'Clear search',
    backToCategories: 'Topics',
    step2Badge: (catName) => `Step 2 · ${catName}`,
    step2Title: 'Choose a focus area',
    questionCountLabel: (n) => `${n} questions`,
    step3Badge: (subName) => `Step 3 · ${subName}`,
    step3Title: 'Select your question',
    cardCountBadge: (n) => `${n} ${n === 1 ? 'Card' : 'Cards'}`,
    cardCountLong: (n) => `Draw ${n} ${n === 1 ? 'Card' : 'Cards'}`,

    backToQuestions: 'Questions',
    noteLabel: 'Anything else to share?',
    noteOptional: '(Optional)',
    notePrivacy: 'Stays private on your device. Never sent online.',
    btnSkip: 'Skip',
    btnShuffle: 'Shuffle Cards',

    btnBack: 'Back',
    reversedShort: 'Reversed',
    shuffleBadge: (count) => `78-Card Shuffle · #${count}`,
    shuffleTitle: 'Hold your question in mind and shuffle',
    shuffleBusy: 'Shuffling the 78 cards...',
    shuffleReady: (n) => `Spread the deck and draw ${n} ${n === 1 ? 'card' : 'cards'}`,
    btnShuffleMore: 'Shuffle Again',
    btnGoPick: (n) => `Draw ${n} ${n === 1 ? 'Card' : 'Cards'}`,

    btnReshuffle: 'Reshuffle',
    btnReset: 'Reset',
    pickerDoneTitle: (n) => `${n} ${n === 1 ? 'Card' : 'Cards'} Ready`,
    pickerNeedTitle: (remaining) => `Pick ${remaining} more ${remaining === 1 ? 'card' : 'cards'}`,
    pickerDoneSub: 'Review your cards below, then open the reading',
    pickerNextSlot: (num, label) => `#${num} · ${label}`,
    deckCompleteText: 'Selection complete',
    deckSwipeHint: (total) => `All ${total} cards · Swipe & tap`,
    deckJumpStart: 'Start',
    deckJumpMid: 'Mid',
    deckJumpEnd: 'End',
    selectedTrayTitle: 'Your Drawn Cards',
    tapForKeywords: 'Tap card for keywords',
    slotPickWord: 'Pick',
    upright: 'Upright',
    reversed: 'Reversed',
    uprightShort: 'Up',
    reversedShortTag: 'Rev',
    btnClose: 'Close',
    btnViewReading: 'View Reading',
    btnNeedMoreCards: (remaining) => `Pick ${remaining} more to reveal`,

    myStoryLabel: 'Your Note',
    optionCompareLabel: 'Option Comparison',
    scoreUnit: (n) => `${n} pts`,
    overallLabel: '✦ Overview',
    harmonyIndex: 'Harmony',
    mainElement: 'Element',
    luckyColor: 'Lucky Color',
    tabAll: 'All',
    slotOrdinal: (n) => `Card ${n}`,
    advicePrefix: 'Advice · ',
    timingTitle: 'Expected Timing',
    elementBalanceTitle: '✦ 4-Element Balance & Tip',
    astrologyPrefix: '✦ Planetary Resonance · ',
    luckyNumberLabel: 'Lucky Number',
    luckyDirectionLabel: 'Lucky Direction',
    shadowCardTitle: 'Shadow Card (Bottom of the Deck)',
    synergySectionTitle: 'Card Synergies & Patterns',
    doPrefix: 'Recommended · ',
    dontPrefix: 'Watch Out · ',
    affirmationTitle: '✦ Daily Affirmation ✦',
    btnAnotherWorry: 'Ask Another Question',
    btnGoMenu: 'Back to Home',
    btnShareResult: 'Share Result',

    shareModalTitle: 'Share Your Reading',
    btnCopied: 'Copied!',
    btnCopyText: 'Copy Reading Text',
    btnSavePng: 'Save Result Card (PNG)',
    btnNativeShare: 'Share Now',

    historyTitle: (n) => `Saved Readings (${n})`,
    historyEmpty: 'No saved readings yet.',
    btnDelete: 'Delete',

    encyclopediaTitle: '78 Tarot Cards Guide',
    encyclopediaSearch: 'Search card name...',
    suitAll: 'All 78',
    suitMajor: 'Major',
    suitWands: 'Wands',
    suitCups: 'Cups',
    suitSwords: 'Swords',
    suitPentacles: 'Pentacles',
  },

  es: {
    appName: 'Tarot Estelar',
    pageTitle: 'ARCANA ATELIER · Tarot Estelar',
    homeSubtitle: '78 cartas clásicas para iluminar tu día',
    homeBtnSelect: 'Elegir tu pregunta',
    homeBtnDaily: 'Carta del día (1)',
    homeReversedLabel: 'Incluir invertidas',
    homeReversedOnDesc: '156 lecturas al derecho e invertidas',
    homeReversedOffDesc: '78 lecturas al derecho',
    navHomeBtn: 'Inicio',
    navBottomHome: 'Inicio',
    navBottomAsk: 'Pregunta',
    navBottomDeck: 'Mazo',
    navBottomLog: 'Historial',
    soundOnAria: 'Silenciar sonido',
    soundOffAria: 'Activar sonido',
    langSelectAria: 'Elegir idioma',

    step1Badge: (cats, count) => `Paso 1 · ${cats} Temas · ${count} Preguntas`,
    step1Title: '¿Qué deseas consultar?',
    searchPlaceholder: 'Buscar tema (amor, trabajo, examen...)',
    searchEmpty: 'Sin resultados. Elige un tema abajo.',
    clearSearchAria: 'Borrar búsqueda',
    backToCategories: 'Temas',
    step2Badge: (catName) => `Paso 2 · ${catName}`,
    step2Title: 'Elige un subtema',
    questionCountLabel: (n) => `${n} preguntas`,
    step3Badge: (subName) => `Paso 3 · ${subName}`,
    step3Title: 'Elige tu pregunta',
    cardCountBadge: (n) => `${n} ${n === 1 ? 'Carta' : 'Cartas'}`,
    cardCountLong: (n) => `Sacar ${n} ${n === 1 ? 'carta' : 'cartas'}`,

    backToQuestions: 'Preguntas',
    noteLabel: '¿Algo más que quieras añadir?',
    noteOptional: '(Opcional)',
    notePrivacy: 'Solo queda en tu dispositivo. Nunca se envía.',
    btnSkip: 'Omitir',
    btnShuffle: 'Barajar cartas',

    btnBack: 'Atrás',
    reversedShort: 'Invertidas',
    shuffleBadge: (count) => `Barajar 78 cartas · #${count}`,
    shuffleTitle: 'Piensa en tu pregunta y baraja',
    shuffleBusy: 'Barajando las 78 cartas...',
    shuffleReady: (n) => `Extiende el mazo y elige ${n} ${n === 1 ? 'carta' : 'cartas'}`,
    btnShuffleMore: 'Barajar más',
    btnGoPick: (n) => `Elegir ${n} ${n === 1 ? 'carta' : 'cartas'}`,

    btnReshuffle: 'Rebarajar',
    btnReset: 'Reiniciar',
    pickerDoneTitle: (n) => `${n} ${n === 1 ? 'carta lista' : 'cartas listas'}`,
    pickerNeedTitle: (remaining) => `Elige ${remaining} ${remaining === 1 ? 'carta más' : 'cartas más'}`,
    pickerDoneSub: 'Revisa tus cartas abajo y abre la lectura',
    pickerNextSlot: (num, label) => `#${num} · ${label}`,
    deckCompleteText: 'Selección completa',
    deckSwipeHint: (total) => `${total} cartas · Desliza y toca`,
    deckJumpStart: 'Inicio',
    deckJumpMid: 'Medio',
    deckJumpEnd: 'Final',
    selectedTrayTitle: 'Cartas elegidas',
    tapForKeywords: 'Toca para ver claves',
    slotPickWord: 'Elegir',
    upright: 'Al derecho',
    reversed: 'Invertida',
    uprightShort: 'Der.',
    reversedShortTag: 'Inv.',
    btnClose: 'Cerrar',
    btnViewReading: 'Ver lectura',
    btnNeedMoreCards: (remaining) => `Faltan ${remaining} ${remaining === 1 ? 'carta' : 'cartas'}`,

    myStoryLabel: 'Tu nota',
    optionCompareLabel: 'Comparación de opciones',
    scoreUnit: (n) => `${n} pts`,
    overallLabel: '✦ Resumen',
    harmonyIndex: 'Armonía',
    mainElement: 'Elemento',
    luckyColor: 'Color suerte',
    tabAll: 'Todo',
    slotOrdinal: (n) => `Carta ${n}`,
    advicePrefix: 'Consejo · ',
    timingTitle: 'Tiempo estimado',
    elementBalanceTitle: '✦ Balance de 4 elementos',
    astrologyPrefix: '✦ Resonancia planetaria · ',
    luckyNumberLabel: 'Número suerte',
    luckyDirectionLabel: 'Dirección suerte',
    shadowCardTitle: 'Carta sombra (base del mazo)',
    synergySectionTitle: 'Sinergias y patrones',
    doPrefix: 'Qué hacer · ',
    dontPrefix: 'Qué evitar · ',
    affirmationTitle: '✦ Afirmación de hoy ✦',
    btnAnotherWorry: 'Otra consulta',
    btnGoMenu: 'Ir al inicio',
    btnShareResult: 'Compartir',

    shareModalTitle: 'Compartir lectura',
    btnCopied: '¡Copiado!',
    btnCopyText: 'Copiar texto',
    btnSavePng: 'Guardar imagen (PNG)',
    btnNativeShare: 'Compartir ahora',

    historyTitle: (n) => `Historial (${n})`,
    historyEmpty: 'Aún no hay lecturas guardadas.',
    btnDelete: 'Borrar',

    encyclopediaTitle: 'Guía de 78 cartas',
    encyclopediaSearch: 'Buscar carta...',
    suitAll: 'Todas 78',
    suitMajor: 'Mayores',
    suitWands: 'Bastos',
    suitCups: 'Copas',
    suitSwords: 'Espadas',
    suitPentacles: 'Oros',
  },

  fr: {
    appName: 'Tarot Étoilé',
    pageTitle: 'ARCANA ATELIER · Tarot Étoilé',
    homeSubtitle: '78 cartes classiques pour éclairer votre jour',
    homeBtnSelect: 'Choisir une question',
    homeBtnDaily: 'Tirage du jour (1)',
    homeReversedLabel: 'Cartes inversées',
    homeReversedOnDesc: '156 sens endroit et inversé',
    homeReversedOffDesc: '78 sens à l’endroit',
    navHomeBtn: 'Accueil',
    navBottomHome: 'Accueil',
    navBottomAsk: 'Tirage',
    navBottomDeck: 'Jeu',
    navBottomLog: 'Notes',
    soundOnAria: 'Couper le son',
    soundOffAria: 'Activer le son',
    langSelectAria: 'Choisir la langue',

    step1Badge: (cats, count) => `Étape 1 · ${cats} Thèmes · ${count} Questions`,
    step1Title: 'Quel est votre souci ?',
    searchPlaceholder: 'Rechercher (amour, travail, examen...)',
    searchEmpty: 'Aucun résultat. Choisissez un thème ci-dessous.',
    clearSearchAria: 'Effacer la recherche',
    backToCategories: 'Thèmes',
    step2Badge: (catName) => `Étape 2 · ${catName}`,
    step2Title: 'Choisissez un sous-thème',
    questionCountLabel: (n) => `${n} questions`,
    step3Badge: (subName) => `Étape 3 · ${subName}`,
    step3Title: 'Choisissez votre question',
    cardCountBadge: (n) => `${n} ${n === 1 ? 'Carte' : 'Cartes'}`,
    cardCountLong: (n) => `Tirer ${n} ${n === 1 ? 'carte' : 'cartes'}`,

    backToQuestions: 'Questions',
    noteLabel: 'Un mot à ajouter ?',
    noteOptional: '(Optionnel)',
    notePrivacy: 'Reste privé sur votre appareil. Jamais envoyé.',
    btnSkip: 'Passer',
    btnShuffle: 'Mélanger',

    btnBack: 'Retour',
    reversedShort: 'Inversées',
    shuffleBadge: (count) => `78 cartes · Mélange #${count}`,
    shuffleTitle: 'Pensez à votre question et mélangez',
    shuffleBusy: 'Mélange des 78 cartes...',
    shuffleReady: (n) => `Étalez le jeu et tirez ${n} ${n === 1 ? 'carte' : 'cartes'}`,
    btnShuffleMore: 'Mélanger encore',
    btnGoPick: (n) => `Tirer ${n} ${n === 1 ? 'carte' : 'cartes'}`,

    btnReshuffle: 'Remélanger',
    btnReset: 'Effacer',
    pickerDoneTitle: (n) => `${n} ${n === 1 ? 'carte prête' : 'cartes prêtes'}`,
    pickerNeedTitle: (remaining) => `Choisissez ${remaining} ${remaining === 1 ? 'carte' : 'cartes'}`,
    pickerDoneSub: 'Observez vos cartes puis ouvrez la lecture',
    pickerNextSlot: (num, label) => `#${num} · ${label}`,
    deckCompleteText: 'Tirage terminé',
    deckSwipeHint: (total) => `${total} cartes · Glissez et touchez`,
    deckJumpStart: 'Début',
    deckJumpMid: 'Milieu',
    deckJumpEnd: 'Fin',
    selectedTrayTitle: 'Cartes tirées',
    tapForKeywords: 'Touchez pour les mots-clés',
    slotPickWord: 'Tirer',
    upright: 'Endroit',
    reversed: 'Inversée',
    uprightShort: 'End.',
    reversedShortTag: 'Inv.',
    btnClose: 'Fermer',
    btnViewReading: 'Voir la lecture',
    btnNeedMoreCards: (remaining) => `Encore ${remaining} ${remaining === 1 ? 'carte' : 'cartes'}`,

    myStoryLabel: 'Votre note',
    optionCompareLabel: 'Comparaison A / B',
    scoreUnit: (n) => `${n} pts`,
    overallLabel: '✦ Synthèse',
    harmonyIndex: 'Harmonie',
    mainElement: 'Élément',
    luckyColor: 'Couleur',
    tabAll: 'Tout',
    slotOrdinal: (n) => `Carte ${n}`,
    advicePrefix: 'Conseil · ',
    timingTitle: 'Délai estimé',
    elementBalanceTitle: '✦ Équilibre des 4 éléments',
    astrologyPrefix: '✦ Résonance astrale · ',
    luckyNumberLabel: 'Nombre chance',
    luckyDirectionLabel: 'Direction',
    shadowCardTitle: 'Carte de l’ombre (dos du paquet)',
    synergySectionTitle: 'Synergies et combinaisons',
    doPrefix: 'À faire · ',
    dontPrefix: 'À éviter · ',
    affirmationTitle: '✦ Affirmation du jour ✦',
    btnAnotherWorry: 'Nouvelle question',
    btnGoMenu: 'Accueil',
    btnShareResult: 'Partager',

    shareModalTitle: 'Partager le tirage',
    btnCopied: 'Copié !',
    btnCopyText: 'Copier le texte',
    btnSavePng: 'Enregistrer l’image (PNG)',
    btnNativeShare: 'Partager maintenant',

    historyTitle: (n) => `Historique (${n})`,
    historyEmpty: 'Aucun tirage enregistré.',
    btnDelete: 'Supprimer',

    encyclopediaTitle: 'Guide des 78 cartes',
    encyclopediaSearch: 'Chercher une carte...',
    suitAll: 'Tout 78',
    suitMajor: 'Majeurs',
    suitWands: 'Bâtons',
    suitCups: 'Coupes',
    suitSwords: 'Épées',
    suitPentacles: 'Deniers',
  },

  ru: {
    appName: 'Звёздное Таро',
    pageTitle: 'ARCANA ATELIER · Звёздное Таро',
    homeSubtitle: '78 карт Таро — ясный ответ на ваш вопрос',
    homeBtnSelect: 'Выбрать вопрос',
    homeBtnDaily: 'Карта дня (1)',
    homeReversedLabel: 'Перевёрнутые',
    homeReversedOnDesc: '156 прямых и обратных значений',
    homeReversedOffDesc: '78 прямых значений',
    navHomeBtn: 'Домой',
    navBottomHome: 'Дом',
    navBottomAsk: 'Вопрос',
    navBottomDeck: 'Колода',
    navBottomLog: 'Архив',
    soundOnAria: 'Выключить звук',
    soundOffAria: 'Включить звук',
    langSelectAria: 'Выбрать язык',

    step1Badge: (cats, count) => `Шаг 1 · ${cats} тем · ${count} вопросов`,
    step1Title: 'О чём вы хотите спросить?',
    searchPlaceholder: 'Поиск (любовь, работа, деньги...)',
    searchEmpty: 'Ничего не найдено. Выберите тему ниже.',
    clearSearchAria: 'Очистить поиск',
    backToCategories: 'Темы',
    step2Badge: (catName) => `Шаг 2 · ${catName}`,
    step2Title: 'Выберите подтему',
    questionCountLabel: (n) => `${n} вопр.`,
    step3Badge: (subName) => `Шаг 3 · ${subName}`,
    step3Title: 'Выберите вопрос',
    cardCountBadge: (n) => `${n} ${n === 1 ? 'карта' : 'карты'}`,
    cardCountLong: (n) => `Выбрать ${n} ${n === 1 ? 'карту' : 'карты'}`,

    backToQuestions: 'Вопросы',
    noteLabel: 'Добавить свои мысли',
    noteOptional: '(По желанию)',
    notePrivacy: 'Остаётся только на вашем устройстве.',
    btnSkip: 'Пропустить',
    btnShuffle: 'Тасовать',

    btnBack: 'Назад',
    reversedShort: 'Обратные',
    shuffleBadge: (count) => `78 карт · Тасование #${count}`,
    shuffleTitle: 'Подумайте о вопросе и перетасуйте',
    shuffleBusy: 'Тасуем 78 карт...',
    shuffleReady: (n) => `Откройте колоду и выберите ${n} ${n === 1 ? 'карту' : 'карты'}`,
    btnShuffleMore: 'Ещё раз',
    btnGoPick: (n) => `Выбрать ${n} ${n === 1 ? 'карту' : 'карты'}`,

    btnReshuffle: 'Перетасовать',
    btnReset: 'Сброс',
    pickerDoneTitle: (n) => `Выбрано: ${n}`,
    pickerNeedTitle: (remaining) => `Выберите ещё ${remaining}`,
    pickerDoneSub: 'Проверьте карты ниже и откройте толкование',
    pickerNextSlot: (num, label) => `#${num} · ${label}`,
    deckCompleteText: 'Выбор завершён',
    deckSwipeHint: (total) => `${total} карт · Листайте и жмите`,
    deckJumpStart: 'Начало',
    deckJumpMid: 'Центр',
    deckJumpEnd: 'Конец',
    selectedTrayTitle: 'Выбранные карты',
    tapForKeywords: 'Нажмите для ключевых слов',
    slotPickWord: 'Выбор',
    upright: 'Прямая',
    reversed: 'Перевёрнутая',
    uprightShort: 'Прям.',
    reversedShortTag: 'Пер.',
    btnClose: 'Закрыть',
    btnViewReading: 'Открыть толкование',
    btnNeedMoreCards: (remaining) => `Выберите ещё ${remaining}`,

    myStoryLabel: 'Ваша заметка',
    optionCompareLabel: 'Сравнение A и B',
    scoreUnit: (n) => `${n} б.`,
    overallLabel: '✦ Общий итог',
    harmonyIndex: 'Гармония',
    mainElement: 'Стихия',
    luckyColor: 'Цвет дня',
    tabAll: 'Все',
    slotOrdinal: (n) => `Карта ${n}`,
    advicePrefix: 'Совет · ',
    timingTitle: 'Сроки событий',
    elementBalanceTitle: '✦ Баланс 4 стихий',
    astrologyPrefix: '✦ Влияние планет · ',
    luckyNumberLabel: 'Число удачи',
    luckyDirectionLabel: 'Направление',
    shadowCardTitle: 'Теневая карта (дно колоды)',
    synergySectionTitle: 'Сочетания и синергия карт',
    doPrefix: 'Что делать · ',
    dontPrefix: 'Чего избегать · ',
    affirmationTitle: '✦ Аффирмация дня ✦',
    btnAnotherWorry: 'Другой вопрос',
    btnGoMenu: 'В меню',
    btnShareResult: 'Поделиться',

    shareModalTitle: 'Поделиться раскладом',
    btnCopied: 'Скопировано!',
    btnCopyText: 'Скопировать текст',
    btnSavePng: 'Сохранить карточку (PNG)',
    btnNativeShare: 'Отправить',

    historyTitle: (n) => `История (${n})`,
    historyEmpty: 'Сохранённых раскладов пока нет.',
    btnDelete: 'Удалить',

    encyclopediaTitle: 'Справочник 78 карт',
    encyclopediaSearch: 'Поиск карты...',
    suitAll: 'Все 78',
    suitMajor: 'Старшие',
    suitWands: 'Жезлы',
    suitCups: 'Кубки',
    suitSwords: 'Мечи',
    suitPentacles: 'Пентакли',
  },
}
