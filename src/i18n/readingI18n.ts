import type { ElementType, PositionRole, YesNoVerdict } from '../types/tarot'
import type { NonKoLang } from './cardsMajorI18n'

/* Localized reading engine templates & authentic tarot synergy dictionaries for EN / ES / FR / RU */

export interface ReadingI18nBundle {
  uprightLabel: string
  reversedLabel: string
  uprightShort: string
  reversedShort: string
  roleLead: (role: PositionRole, cardName: string, isReversed: boolean) => string
  yesNo: Record<YesNoVerdict, { badgeLabel: string; title: string; description: string }>
  optionTie: (aLabel: string, aKw: string, bLabel: string, bKw: string) => { title: string; explanation: string }
  optionWin: (
    winLabel: string,
    winCard: string,
    winRev: boolean,
    winKw0: string,
    winKw1: string,
    loseLabel: string,
    loseCard: string,
    loseKw0: string
  ) => { title: string; explanation: string }
  overallTitle: (score: number, primaryCardName: string) => string
  overallSummary2: (s1: string, c1: string, kw1: string, s2: string, c2: string, kw2: string, adv: string) => string
  overallSummary3: (c1: string, kw1: string, c2: string, kw2: string, c3: string, kw3: string, headline: string, adv: string) => string
  shadowMessage: (summary: string, catInsight: string) => string
  doGuide: (cardName: string, isReversed: boolean, kw0: string, advice: string) => string
  dontGuide: (isCaution: boolean, kw0: string, advice: string, missingTip: string) => string
  balanceStepPrefix: string
  directions: string[]
  comboCount: Record<1 | 2 | 3, string>
  missingElement: Record<ElementType, string>
  timing: {
    majorFast: { windowLabel: string; paceLabel: string; detail: string }
    majorSlow: { windowLabel: string; paceLabel: string; detail: string }
    byElement: Record<
      Exclude<ElementType, 'spirit'>,
      {
        fast: { windowLabel: string; paceLabel: string; detail: string }
        slow: { windowLabel: string; paceLabel: string; detail: string }
      }
    >
  }
  planets: Array<{ key: string; label: string; trait: string }>
  astrologyFallback: (astrology: string, trait: string) => { title: string; body: string }
  astrologySingle: (label: string) => string
  astrologyPair: (p1: string, p2: string) => string
  dignities: Record<string, { tag: string; title: string; body: string }>
  dignityMulti: (labels: string) => { tag: string; title: string; body: string }
  orient1: Record<string, { tag: string; title: string; body: string }>
  orient2: Record<string, { tag: string; title: string; body: string }>
  orient3: Record<string, { tag: string; title: string; body: string }>
  arcanaTag: string
  suitTag: string
  singleSuitTag: string
  arcana1Major: { title: string; body: string }
  arcana1Minor: (suitLabel: string, suitDesc: string) => { title: string; body: string }
  arcanaAllMajor: (n: number) => { title: string; body: string }
  arcanaMixed: (maj: number, min: number) => { title: string; body: string }
  arcanaSingleSuit: (suitLabel: string, suitDesc: string) => { title: string; body: string }
  arcanaAllMinor: { title: string; body: string }
  courtTag: string
  courtKing: { title: string; body: string }
  courtQueen: { title: string; body: string }
  courtKnight: { title: string; body: string }
  courtPage: { title: string; body: string }
  courtMixed: { title: string; body: string }
  numTag: string
  numAce: { title: string; body: string }
  numRepeat: Record<number, { title: string; body: string }>
  arcTag: string
  arcUp: (nums: string) => { title: string; body: string }
  arcDown: (nums: string) => { title: string; body: string }
  arcPeak: (nums: string) => { title: string; body: string }
  arcValley: (nums: string) => { title: string; body: string }
  triadTag: string
  pairTag: string
  triadSummary: (c1: string, c2: string, c3: string, kw1: string, kw2: string, kw3: string) => { title: string; body: string }
  pairSummary: (c1: string, c2: string, kw1: string, kw2: string, sum1: string, sum2: string) => { title: string; body: string }
}

const ROLE_NAME: Record<PositionRole, Record<NonKoLang, string>> = {
  overview: { en: 'the core energy', es: 'la energía central', fr: 'l’énergie centrale', ru: 'главная энергия' },
  past: { en: 'the background', es: 'el origen', fr: 'le passé', ru: 'причина ситуации' },
  present: { en: 'the present moment', es: 'el presente', fr: 'le présent', ru: 'текущий момент' },
  future: { en: 'what comes next', es: 'lo que viene', fr: 'la suite', ru: 'ближайшее развитие' },
  advice: { en: 'key advice', es: 'el consejo clave', fr: 'le conseil clé', ru: 'главный совет' },
  obstacle: { en: 'the main challenge', es: 'el reto principal', fr: 'le défi principal', ru: 'главная помеха' },
  luck: { en: 'your lucky point', es: 'tu punto de suerte', fr: 'votre atout chance', ru: 'точка удачи' },
  surface: { en: 'the outer attitude', es: 'lo que se ve', fr: 'l’apparence', ru: 'внешняя сторона' },
  inner: { en: 'true inner feelings', es: 'el sentir profundo', fr: 'le ressenti profond', ru: 'глубокие чувства' },
  hidden: { en: 'the hidden factor', es: 'el factor oculto', fr: 'le facteur caché', ru: 'скрытый фактор' },
  optionA: { en: 'Option A', es: 'la Opción A', fr: 'l’Option A', ru: 'Вариант A' },
  optionB: { en: 'Option B', es: 'la Opción B', fr: 'l’Option B', ru: 'Вариант B' },
  yesno: { en: 'the direct answer', es: 'la respuesta directa', fr: 'la réponse directe', ru: 'прямой ответ' },
  morning: { en: 'the morning mood', es: 'la mañana', fr: 'le matin', ru: 'утренний настрой' },
  afternoon: { en: 'the afternoon flow', es: 'la tarde', fr: 'l’après-midi', ru: 'ход дня' },
  evening: { en: 'the evening note', es: 'la noche', fr: 'la soirée', ru: 'вечерний итог' },
  self: { en: 'your own position', es: 'tu postura', fr: 'votre position', ru: 'ваша позиция' },
  other: { en: 'the other person’s side', es: 'la otra persona', fr: 'l’autre personne', ru: 'позиция другого' },
  outcome: { en: 'the final outcome', es: 'el resultado final', fr: 'le résultat final', ru: 'конечный итог' },
  timing: { en: 'the timing', es: 'el momento', fr: 'le bon moment', ru: 'подходящее время' },
  environment: { en: 'your surroundings', es: 'tu entorno', fr: 'votre entourage', ru: 'окружение' },
  foundation: { en: 'the foundation', es: 'la base', fr: 'la base', ru: 'основа' },
  healthState: { en: 'your wellbeing', es: 'tu estado físico', fr: 'votre forme', ru: 'самочувствие' },
  strategy: { en: 'the best strategy', es: 'la mejor estrategia', fr: 'la meilleure approche', ru: 'лучшая тактика' },
}

export const READING_I18N: Record<NonKoLang, ReadingI18nBundle> = {
  en: {
    uprightLabel: 'Upright',
    reversedLabel: 'Reversed',
    uprightShort: 'Up',
    reversedShort: 'Rev',
    roleLead: (role, card, rev) =>
      `For ${ROLE_NAME[role].en}, ${card} (${rev ? 'Reversed' : 'Upright'}) sets the tone.`,
    yesNo: {
      strong_yes: { badgeLabel: 'Strong YES', title: 'A clear, bright green light to move ahead', description: 'The cards open smoothly in your favor. Trust your timing and take confident action.' },
      soft_yes: { badgeLabel: 'Gentle YES', title: 'Positive flow — just check one or two small details', description: 'Overall momentum supports you. Prepare calmly and move forward step by step.' },
      neutral: { badgeLabel: 'WAIT · Pause', title: 'Hold off briefly before making a final call', description: 'Both bright and cautious energies meet here. More clarity arrives soon if you pause.' },
      soft_no: { badgeLabel: 'Gentle NO', title: 'Better to adjust your plan than push as-is', description: 'A hidden snag or early timing could slow you down. Tweak your approach first.' },
      strong_no: { badgeLabel: 'Clear NO', title: 'Step back now to protect your time and peace', description: 'Forcing this path risks extra stress. Pause and look for a safer, smarter option.' },
    },
    optionTie: (aL, aK, bL, bK) => ({
      title: 'Both options are closely balanced in energy',
      explanation: `Each path offers its own strength: ${aL} highlights '${aK}', while ${bL} highlights '${bK}'. Choose the value that feels truer to you right now.`,
    }),
    optionWin: (wL, wC, wR, wK0, wK1, lL, lC, lK0) => ({
      title: `${wL} carries the brighter, smoother energy`,
      explanation: `${wL} (${wC}, ${wR ? 'Reversed' : 'Upright'}) brings '${wK0}' and '${wK1}'. Meanwhile ${lL} (${lC}) involves more friction around '${lK0}', making ${wL} the stronger choice right now.`,
    }),
    overallTitle: (score, name) =>
      score >= 82
        ? `Bright Tailwind · ${name} opens a joyful leap`
        : score >= 65
          ? `Steady Growth · ${name} guides smart progress`
          : score >= 48
            ? `Balance & Shift · ${name} invites careful review`
            : `Pause & Protect · ${name} suggests a calm reset`,
    overallSummary2: (s1, c1, kw1, s2, c2, kw2, adv) =>
      `${c1} (${kw1}) in '${s1}' connects directly with ${c2} (${kw2}) in '${s2}'. ${adv}`,
    overallSummary3: (c1, kw1, c2, kw2, c3, kw3, head, adv) =>
      `Starting from ${c1} (${kw1}), moving through ${c2} (${kw2}), the flow gathers toward ${c3} (${kw3}). ${head} ${adv}`,
    shadowMessage: (sum, cat) =>
      `Hidden at the bottom of the deck, this shows the quiet mood beneath your question: ${sum} ${cat}`,
    doGuide: (c, rev, kw, adv) =>
      rev
        ? `Use ${c} (Reversed) to check in calmly first. ${adv}`
        : `Lean into ${c}’s strength of '${kw}'. ${adv}`,
    dontGuide: (caut, kw, adv, tip) =>
      caut
        ? `Avoid reacting hastily to '${kw}'. ${adv}`
        : `Even in good flow, do not skip basics. ${tip}`,
    balanceStepPrefix: 'Balance Tip',
    directions: ['East (Fresh Start)', 'South (Energy)', 'West (Healing)', 'North (Stability)', 'Southeast (Abundance)', 'Northwest (Clarity)'],
    comboCount: {
      1: '24,024 possible spreads (1 Card + Shadow Card)',
      2: '3,651,648 possible spreads (2 Cards + Shadow Card)',
      3: '547,747,200 possible spreads (3 Cards + Shadow Card)',
    },
    missingElement: {
      fire: 'Fire (action) is light here — take one small concrete step today to spark momentum.',
      water: 'Water (feelings) is light here — add a little warmth, empathy, and self-care.',
      air: 'Air (clarity) is light here — write down your thoughts or have an honest chat.',
      earth: 'Earth (stability) is light here — ground ideas with a simple budget or schedule.',
      spirit: 'Practical everyday choices matter most right now.',
    },
    timing: {
      majorFast: { windowLabel: 'Key Turning Point · Soon', paceLabel: 'Fated Timing', detail: 'Major Arcana lead your spread: change clicks as soon as you feel ready.' },
      majorSlow: { windowLabel: 'After Quiet Preparation', paceLabel: 'Deep Shift', detail: 'Major Arcana ask for inner readiness first — watch for meaningful signs.' },
      byElement: {
        fire: {
          fast: { windowLabel: 'Within days to 2 weeks', paceLabel: 'Very Fast', detail: 'Fire energy moves quickly — catch the wave while momentum is hot.' },
          slow: { windowLabel: 'Within 2 to 4 weeks', paceLabel: 'Warming Up', detail: 'Fire is building up; a brief pause helps you launch more smoothly.' },
        },
        air: {
          fast: { windowLabel: 'Within 1 to 4 weeks', paceLabel: 'Quick & Clear', detail: 'Air moves fast once a decision or honest conversation happens.' },
          slow: { windowLabel: 'Within 3 to 6 weeks', paceLabel: 'After Review', detail: 'Clearing up one missing detail will speed up the answer.' },
        },
        water: {
          fast: { windowLabel: '2 weeks to 2 months', paceLabel: 'Gentle Flow', detail: 'Water ripens naturally through warmth and trust — avoid rushing.' },
          slow: { windowLabel: '1 to 3 months', paceLabel: 'Slow Ripening', detail: 'Give feelings comfortable room to settle and grow deeper.' },
        },
        earth: {
          fast: { windowLabel: '1 to 3 months', paceLabel: 'Steady & Solid', detail: 'Earth builds step by step into reliable, long-lasting results.' },
          slow: { windowLabel: '3 to 6+ months', paceLabel: 'Long-Term', detail: 'Patient foundations take longer now yet pay off for years.' },
        },
      },
    },
    planets: [
      { key: '태양', label: 'Sun (Joy & Success)', trait: 'Warm honesty and confidence brighten your path clearly.' },
      { key: '달', label: 'Moon (Intuition)', trait: 'Quiet instincts reveal more than surface chatter right now.' },
      { key: '금성', label: 'Venus (Love & Beauty)', trait: 'Warmth, attraction, and comfort flow naturally toward you.' },
      { key: '화성', label: 'Mars (Drive)', trait: 'Bold action breaks through delays and moves things forward.' },
      { key: '수성', label: 'Mercury (Clarity)', trait: 'Clear talk, smart ideas, and timely news hold the key.' },
      { key: '목성', label: 'Jupiter (Luck)', trait: 'Optimism and open horizons expand your good fortune.' },
      { key: '토성', label: 'Saturn (Structure)', trait: 'Steady patience and responsibility build lasting wins.' },
      { key: '천왕성', label: 'Uranus (Fresh Shift)', trait: 'A refreshing twist opens a new door beyond routine.' },
      { key: '해왕성', label: 'Neptune (Healing)', trait: 'Gentle inspiration and empathy soothe your heart.' },
      { key: '명왕성', label: 'Pluto (Renewal)', trait: 'Shedding old layers clears space for real renewal.' },
    ],
    astrologyFallback: (a, t) => ({ title: `${a}`, body: `The energy of ${a} anchors your reading. Lean into ${t.toLowerCase()} for the smoothest flow.` }),
    astrologySingle: (l) => `${l} Influence`,
    astrologyPair: (p1, p2) => `${p1} × ${p2} Resonance`,
    dignities: {
      'fire+fire': { tag: 'Element Synergy · Amplified', title: 'Fire × Fire · Unstoppable Drive', body: 'Strong action and bold passion double up. Pace yourself slightly and you can achieve a lot fast.' },
      'water+water': { tag: 'Element Synergy · Amplified', title: 'Water × Water · Deep Empathy', body: 'Warm feelings and intuition run deep. Sincere heart-to-heart talk works far better than cold logic.' },
      'air+air': { tag: 'Element Synergy · Amplified', title: 'Air × Air · Razor Clarity', body: 'Sharp thinking and honest words lead the way. Turn great ideas into one real action so you do not overthink.' },
      'earth+earth': { tag: 'Element Synergy · Amplified', title: 'Earth × Earth · Solid Results', body: 'Practical reliability and steady gains anchor everything. Slow and steady wins lasting security.' },
      'fire+air': { tag: 'Element Synergy · Friendly', title: 'Fire × Air · Sparks Fan Into Flame', body: 'A classic winning match: smart ideas (Air) fuel lively action (Fire) for quick, exciting progress.' },
      'water+earth': { tag: 'Element Synergy · Friendly', title: 'Water × Earth · Fertile Growth', body: 'Warm care (Water) nourishes practical plans (Earth), creating lasting love, trust, and steady abundance.' },
      'fire+earth': { tag: 'Element Synergy · Balanced', title: 'Fire × Earth · Passion Meets Reality', body: 'Enthusiasm turns into tangible results when you pair bold energy with patient everyday steps.' },
      'water+air': { tag: 'Element Synergy · Balanced', title: 'Water × Air · Heart Meets Mind', body: 'Feelings and reason sit side by side. Combine gentle honesty with clear thinking for the wisest path.' },
      'fire+water': { tag: 'Element Synergy · Dynamic', title: 'Fire × Water · Intense Steam & Shift', body: 'Fast passion meets tender feelings. Balancing urgency with patience turns tension into bright creativity.' },
      'air+earth': { tag: 'Element Synergy · Dynamic', title: 'Air × Earth · Ideas Meet Structure', body: 'Quick ideas meet practical limits. Adapt big plans step by step and they become rock solid.' },
    },
    dignityMulti: (labels) => ({ tag: 'Element Synergy · Balanced', title: `${labels} · Well-Rounded Blend`, body: 'Multiple elements balance one another, giving you both heart, clarity, and practical strength.' }),
    orient1: {
      U: { tag: 'Card Flow', title: 'Upright · Open & Direct Flow', body: 'The card’s energy flows naturally and clearly — trust the straightforward message.' },
      R: { tag: 'Card Flow', title: 'Reversed · Inner Check-In', body: 'Reversed is not bad luck; it simply asks you to pause, look inward, and adjust timing.' },
    },
    orient2: {
      UU: { tag: 'Card Flow', title: 'Upright → Upright · Smooth Momentum', body: 'Both cards flow cleanly with little friction. Keep moving confidently.' },
      UR: { tag: 'Card Flow', title: 'Upright → Reversed · Watch the Finish', body: 'A strong start meets a small check later. Pay attention to details as you wrap up.' },
      RU: { tag: 'Card Flow', title: 'Reversed → Upright · Clearing Up', body: 'Early hesitation turns into clear progress. Things get noticeably easier ahead.' },
      RR: { tag: 'Card Flow', title: 'Reversed → Reversed · Calm Reset', body: 'Slow down and check your foundations before pushing forward.' },
    },
    orient3: {
      UUU: { tag: 'Card Flow', title: 'All Upright · Clear Tailwind Arc', body: 'Every card flows openly from start to finish — a rare, smooth rhythm.' },
      UUR: { tag: 'Card Flow', title: 'Up → Up → Rev · Mind the Final Detail', body: 'Early steps go great; stay attentive right through the closing step.' },
      URU: { tag: 'Card Flow', title: 'Up → Rev → Up · Happy Resolution', body: 'After a brief mid-way bump, the ending opens up bright and favorable.' },
      RUU: { tag: 'Card Flow', title: 'Rev → Up → Up · Strong Rebound', body: 'Past delays lift and momentum climbs steadily toward a great finish.' },
      RUR: { tag: 'Card Flow', title: 'Rev → Up → Rev · Step-by-Step Pace', body: 'Bright openings appear alongside things to fine-tune. Take it calmly in stages.' },
      RRU: { tag: 'Card Flow', title: 'Rev → Rev → Up · Breakthrough Finish', body: 'Patience through a slow start pays off as the final card shines wide open.' },
      URR: { tag: 'Card Flow', title: 'Up → Rev → Rev · Pace Yourself', body: 'Strong enthusiasm meets later fatigue or delays — simplify your plan mid-way.' },
      RRR: { tag: 'Card Flow', title: 'All Reversed · Deep Inner Reset', body: 'All three cards invite rest, reflection, and reorganizing before your next big move.' },
    },
    arcanaTag: 'Arcana Balance',
    suitTag: 'Suit Energy',
    singleSuitTag: 'Single Suit Focus',
    arcana1Major: { title: 'Major Arcana · Meaningful Turning Point', body: 'Drawing a Major Arcana shows this question touches a bigger life chapter, not just a passing mood.' },
    arcana1Minor: (l, d) => ({ title: `${l} · In Your Own Hands`, body: `${d} Everyday choices and simple actions can directly shape a great result.` }),
    arcanaAllMajor: (n) => ({ title: `All Major Arcana (${n}) · Pivotal Chapter`, body: 'Every card is a Major Arcana — this moment marks a meaningful turning point in your journey.' }),
    arcanaMixed: (maj, min) => ({ title: `${maj} Major · ${min} Minor Balance`, body: 'Big-picture timing blends neatly with practical daily actions you can control.' }),
    arcanaSingleSuit: (l, d) => ({ title: `All ${l} · Pure Focused Energy`, body: `Every card belongs to ${l}. ${d} Focusing squarely on this area brings the fastest results.` }),
    arcanaAllMinor: { title: 'All Minor Arcana · You Hold the Steering Wheel', body: 'Outcomes depend mostly on your practical habits, conversations, and clear choices right now.' },
    courtTag: 'People & Roles',
    courtKing: { title: 'Multiple Kings · Strong Leadership', body: 'Confident decision-makers or strong pride are in play. Stay calm, fair, and dignified.' },
    courtQueen: { title: 'Multiple Queens · Warm Influence', body: 'Empathy, intuition, and quiet charm accomplish much more than pushing hard.' },
    courtKnight: { title: 'Multiple Knights · Fast Action & Movement', body: 'News, travel, and rapid moves speed up. Enjoy the pace while keeping clear aim.' },
    courtPage: { title: 'Multiple Pages · Fresh News & Learning', body: 'Exciting messages, curiosity, and new beginnings arrive from fresh directions.' },
    courtMixed: { title: 'Multiple Court Cards · Key People Involved', body: 'Other people’s choices and good communication play a central role in this outcome.' },
    numTag: 'Number Pattern',
    numAce: { title: 'Multiple Aces · Powerful Fresh Starts', body: 'Two or more Aces herald bold new beginnings bursting with fresh energy.' },
    numRepeat: {
      2: { title: 'Repeated 2s · Balance & Partnership', body: 'Cooperation and finding a fair balance between two sides hold the key.' },
      3: { title: 'Repeated 3s · Growth & Teamwork', body: 'Creative expansion and friendly collaboration multiply your progress.' },
      4: { title: 'Repeated 4s · Stability & Rest', body: 'Solid routines, boundaries, and steady foundations keep you secure.' },
      5: { title: 'Repeated 5s · Lively Change', body: 'Short-term shake-ups clear space for growth and fresh solutions.' },
      6: { title: 'Repeated 6s · Healing & Harmony', body: 'Kindness, mutual support, and smoother times return.' },
      7: { title: 'Repeated 7s · Strategy & Reflection', body: 'Thinking ahead and checking beneath the surface gives you an edge.' },
      8: { title: 'Repeated 8s · Fast Progress & Skill', body: 'Focused effort accelerates change and turns work into solid mastery.' },
      9: { title: 'Repeated 9s · Near Completion', body: 'A long journey is nearing a proud finish — stay steady just a bit longer.' },
      10: { title: 'Repeated 10s · Full Cycle Complete', body: 'One major chapter wraps up cleanly so a brand-new cycle can begin.' },
    },
    arcTag: 'Number Flow',
    arcUp: (s) => ({ title: `Rising Flow (${s}) · Building Momentum`, body: 'Card numbers climb step by step, pointing to growing scale and stronger results over time.' }),
    arcDown: (s) => ({ title: `Simplifying Flow (${s}) · Back to Basics`, body: 'Numbers step down toward simplicity, showing relief as you cut clutter and focus on essentials.' }),
    arcPeak: (s) => ({ title: `Peak & Settle (${s}) · Climax Then Calm`, body: 'Activity peaks in the middle, then settles smoothly into calmer clarity.' }),
    arcValley: (s) => ({ title: `Dip & Rebound (${s}) · V-Shaped Recovery`, body: 'After a brief quiet dip in the middle, energy rebounds brightly at the finish.' }),
    triadTag: 'Rare 3-Card Combo',
    pairTag: 'Special Card Pairing',
    triadSummary: (c1, c2, c3, k1, k2, k3) => ({
      title: `${c1} × ${c2} × ${c3} · Iconic Triad`,
      body: `A rare classic combination uniting '${k1}', '${k2}', and '${k3}'. These three cards amplify one another into a memorable turning point.`,
    }),
    pairSummary: (c1, c2, k1, k2, s1, s2) => ({
      title: `${c1} × ${c2} · Classic Pairing`,
      body: `A notable tarot pairing blending '${k1}' and '${k2}'. ${s1} ${s2}`,
    }),
  },

  es: {
    uprightLabel: 'Al derecho',
    reversedLabel: 'Invertida',
    uprightShort: 'Der.',
    reversedShort: 'Inv.',
    roleLead: (role, card, rev) =>
      `En ${ROLE_NAME[role].es}, aparece ${card} (${rev ? 'Invertida' : 'Al derecho'}).`,
    yesNo: {
      strong_yes: { badgeLabel: 'SÍ rotundo', title: 'Luz verde clara para avanzar con confianza', description: 'Las cartas abren un camino muy favorable. Confía en tu criterio y da el paso.' },
      soft_yes: { badgeLabel: 'SÍ suave', title: 'Flujo positivo: cuida solo un par de detalles', description: 'La tendencia está a tu favor. Revisa lo básico con calma y sigue adelante.' },
      neutral: { badgeLabel: 'ESPERA · Pausa', title: 'Conviene esperar un poco antes de decidir', description: 'Hay señales positivas y cautelosas a la vez. Pronto tendrás datos más claros.' },
      soft_no: { badgeLabel: 'NO suave', title: 'Mejor ajustar el plan antes de avanzar así', description: 'Hay un detalle por corregir o el momento aún no madura. Reajusta y vuelve a intentar.' },
      strong_no: { badgeLabel: 'NO claro', title: 'Detente hoy para cuidar tu paz y tu tiempo', description: 'Insistir ahora traería desgaste innecesario. Busca una opción más segura.' },
    },
    optionTie: (aL, aK, bL, bK) => ({
      title: 'Ambas opciones están muy equilibradas',
      explanation: `Cada camino tiene su punto fuerte: ${aL} destaca '${aK}' y ${bL} destaca '${bK}'. Elige lo que te dé mayor paz hoy.`,
    }),
    optionWin: (wL, wC, wR, wK0, wK1, lL, lC, lK0) => ({
      title: `${wL} muestra una energía más clara y favorable`,
      explanation: `${wL} (${wC}, ${wR ? 'Invertida' : 'Al derecho'}) abre '${wK0}' y '${wK1}'. En cambio, ${lL} (${lC}) trae más dudas en torno a '${lK0}', por lo que ${wL} resulta mejor ahora.`,
    }),
    overallTitle: (score, name) =>
      score >= 82
        ? `Viento a favor · ${name} abre un gran avance`
        : score >= 65
          ? `Avance estable · ${name} guía un paso sabio`
          : score >= 48
            ? `Equilibrio y ajuste · ${name} pide revisar detalles`
            : `Pausa y cuidado · ${name} invita a recargar fuerzas`,
    overallSummary2: (s1, c1, kw1, s2, c2, kw2, adv) =>
      `${c1} (${kw1}) en '${s1}' se une con ${c2} (${kw2}) en '${s2}'. ${adv}`,
    overallSummary3: (c1, kw1, c2, kw2, c3, kw3, head, adv) =>
      `Desde ${c1} (${kw1}), pasando por ${c2} (${kw2}), todo conduce hacia ${c3} (${kw3}). ${head} ${adv}`,
    shadowMessage: (sum, cat) =>
      `Esta carta oculta en la base del mazo refleja el trasfondo silencioso: ${sum} ${cat}`,
    doGuide: (c, rev, kw, adv) =>
      rev
        ? `Usa ${c} (Invertida) para revisar con calma antes de actuar. ${adv}`
        : `Apóyate en la fuerza de '${kw}' de ${c}. ${adv}`,
    dontGuide: (caut, kw, adv, tip) =>
      caut
        ? `Evita reaccionar con prisa ante '${kw}'. ${adv}`
        : `Aunque el clima sea bueno, no descuides lo básico. ${tip}`,
    balanceStepPrefix: 'Equilibrio',
    directions: ['Este (Inicio)', 'Sur (Energía)', 'Oeste (Calma)', 'Norte (Estabilidad)', 'Sureste (Prosperidad)', 'Noroeste (Claridad)'],
    comboCount: {
      1: '24,024 combinaciones posibles (1 carta + carta sombra)',
      2: '3,651,648 combinaciones posibles (2 cartas + carta sombra)',
      3: '547,747,200 combinaciones posibles (3 cartas + carta sombra)',
    },
    missingElement: {
      fire: 'Falta impulso de Fuego: da hoy un pequeño paso concreto para activar el movimiento.',
      water: 'Falta calidez de Agua: agrega empatía, escucha y cuidado emocional.',
      air: 'Falta claridad de Aire: ordena tus ideas por escrito o ten una charla franca.',
      earth: 'Falta base de Tierra: aterriza tus planes con fechas y cuentas simples.',
      spirit: 'Tus decisiones cotidianas y prácticas son lo más importante hoy.',
    },
    timing: {
      majorFast: { windowLabel: 'Punto de giro · Pronto', paceLabel: 'Momento clave', detail: 'Los Arcanos Mayores guían la tirada: el cambio se activa cuando estés listo.' },
      majorSlow: { windowLabel: 'Tras ordenar tu interior', paceLabel: 'Cambio profundo', detail: 'Los Arcanos Mayores piden madurar la decisión; presta atención a señales claras.' },
      byElement: {
        fire: {
          fast: { windowLabel: 'De unos días a 2 semanas', paceLabel: 'Muy rápido', detail: 'La energía de Fuego acelera todo: actúa con agilidad.' },
          slow: { windowLabel: 'De 2 a 4 semanas', paceLabel: 'Tomando impulso', detail: 'El Fuego se está preparando; una breve pausa mejora el arranque.' },
        },
        air: {
          fast: { windowLabel: 'De 1 a 4 semanas', paceLabel: 'Ágil y claro', detail: 'El Aire avanza rápido en cuanto hay una decisión o conversación clara.' },
          slow: { windowLabel: 'De 3 a 6 semanas', paceLabel: 'Tras revisar', detail: 'Aclarar un dato pendiente destrabará pronto el avance.' },
        },
        water: {
          fast: { windowLabel: 'De 2 semanas a 2 meses', paceLabel: 'Ritmo suave', detail: 'El Agua madura con calma y afecto, sin presiones.' },
          slow: { windowLabel: 'De 1 a 3 meses', paceLabel: 'Maduración lenta', detail: 'Dale tiempo a las emociones para asentarse con tranquilidad.' },
        },
        earth: {
          fast: { windowLabel: 'De 1 a 3 meses', paceLabel: 'Firme y seguro', detail: 'La Tierra construye resultados reales y duraderos paso a paso.' },
          slow: { windowLabel: 'De 3 a 6 meses o más', paceLabel: 'Largo plazo', detail: 'Las bases sólidas toman tiempo, pero perduran por años.' },
        },
      },
    },
    planets: [
      { key: '태양', label: 'Sol (Alegría y éxito)', trait: 'La sinceridad y el optimismo iluminan tu camino.' },
      { key: '달', label: 'Luna (Intuición)', trait: 'Tu intuición percibe más que las palabras superficiales.' },
      { key: '금성', label: 'Venus (Amor y armonía)', trait: 'Atraes afecto, belleza y buen bienestar.' },
      { key: '화성', label: 'Marte (Empuje)', trait: 'La acción decidida rompe bloqueos rápidamente.' },
      { key: '수성', label: 'Mercurio (Comunicación)', trait: 'El diálogo claro, las ideas y las noticias son la clave.' },
      { key: '목성', label: 'Júpiter (Expansión)', trait: 'El optimismo amplía tu suerte y tus oportunidades.' },
      { key: '토성', label: 'Saturno (Solidez)', trait: 'La disciplina y paciencia dejan frutos duraderos.' },
      { key: '천왕성', label: 'Urano (Cambio fresco)', trait: 'Un giro original abre nuevas salidas.' },
      { key: '해왕성', label: 'Neptuno (Sanación)', trait: 'La inspiración y la empatía alivian el corazón.' },
      { key: '명왕성', label: 'Plutón (Renovación)', trait: 'Cerrar lo viejo te renueva por completo.' },
    ],
    astrologyFallback: (a, t) => ({ title: `${a}`, body: `La energía de ${a} marca esta consulta. Apóyate en ${t.toLowerCase()} para fluir mejor.` }),
    astrologySingle: (l) => `Influencia de ${l}`,
    astrologyPair: (p1, p2) => `Resonancia ${p1} × ${p2}`,
    dignities: {
      'fire+fire': { tag: 'Sinergia · Amplificada', title: 'Fuego × Fuego · Gran impulso', body: 'Mucha fuerza y decisión. Dosifica la prisa y lograrás grandes resultados.' },
      'water+water': { tag: 'Sinergia · Amplificada', title: 'Agua × Agua · Empatía profunda', body: 'Las emociones y la intuición mandan. Hablar desde el corazón abre puertas.' },
      'air+air': { tag: 'Sinergia · Amplificada', title: 'Aire × Aire · Mente muy clara', body: 'Predominan la lógica y las ideas claras. Pasa del análisis a un paso concreto.' },
      'earth+earth': { tag: 'Sinergia · Amplificada', title: 'Tierra × Tierra · Resultados firmes', body: 'Estabilidad, realismo y logros duraderos construidos paso a paso.' },
      'fire+air': { tag: 'Sinergia · Favorable', title: 'Fuego × Aire · Ideas en acción', body: 'Gran combinación: las buenas ideas (Aire) avivan tu impulso (Fuego) para avanzar rápido.' },
      'water+earth': { tag: 'Sinergia · Favorable', title: 'Agua × Tierra · Crecimiento fértil', body: 'El cariño sincero (Agua) se vuelve estable y próspero en bases sólidas (Tierra).' },
      'fire+earth': { tag: 'Sinergia · Equilibrio', title: 'Fuego × Tierra · Pasión práctica', body: 'Tu entusiasmo se convierte en hechos duraderos gracias a la constancia.' },
      'water+air': { tag: 'Sinergia · Equilibrio', title: 'Agua × Aire · Corazón y razón', body: 'Unir empatía con claridad mental te dará la decisión más sabia.' },
      'fire+water': { tag: 'Sinergia · Contraste', title: 'Fuego × Agua · Emoción intensa', body: 'Deseo rápido y emociones profundas se cruzan: equilíbralos con paciencia.' },
      'air+earth': { tag: 'Sinergia · Contraste', title: 'Aire × Tierra · Ideas y realidad', body: 'Ajusta tus grandes ideas a condiciones reales paso a paso para triunfar.' },
    },
    dignityMulti: (labels) => ({ tag: 'Sinergia · Equilibrada', title: `${labels} · Armonía completa`, body: 'Varios elementos se equilibran y te dan visión amplia, calma y eficacia.' }),
    orient1: {
      U: { tag: 'Flujo de cartas', title: 'Al derecho · Energía abierta', body: 'La energía fluye sin bloqueos: confía en el mensaje directo.' },
      R: { tag: 'Flujo de cartas', title: 'Invertida · Revisión interna', body: 'No es mala suerte: te invita a pausar, mirar hacia adentro y ajustar el ritmo.' },
    },
    orient2: {
      UU: { tag: 'Flujo de cartas', title: 'Derecho → Derecho · Camino fluido', body: 'Ambas cartas fluyen en armonía y facilitan el avance.' },
      UR: { tag: 'Flujo de cartas', title: 'Derecho → Invertida · Cuida el cierre', body: 'Buen inicio con un detalle a revisar hacia el final.' },
      RU: { tag: 'Flujo de cartas', title: 'Invertida → Derecho · Mejora clara', body: 'Las dudas iniciales se despejan y todo se vuelve más favorable.' },
      RR: { tag: 'Flujo de cartas', title: 'Invertida → Invertida · Pausa útil', body: 'Baja el ritmo y reordena tus bases antes de seguir.' },
    },
    orient3: {
      UUU: { tag: 'Flujo de cartas', title: 'Todo al derecho · Viento favorable', body: 'Las tres cartas fluyen con total claridad de inicio a fin.' },
      UUR: { tag: 'Flujo de cartas', title: 'Der. → Der. → Inv. · Revisa el final', body: 'Excelente desarrollo; mantén la atención hasta completar el cierre.' },
      URU: { tag: 'Flujo de cartas', title: 'Der. → Inv. → Der. · Final feliz', body: 'Tras un pequeño bache intermedio, el desenlace es muy positivo.' },
      RUU: { tag: 'Flujo de cartas', title: 'Inv. → Der. → Der. · Gran repunte', body: 'Queda atrás el bloqueo y la situación mejora con fuerza.' },
      RUR: { tag: 'Flujo de cartas', title: 'Inv. → Der. → Inv. · Paso a paso', body: 'Hay buenas oportunidades junto a puntos por pulir: avanza por etapas.' },
      RRU: { tag: 'Flujo de cartas', title: 'Inv. → Inv. → Der. · Gran alivio final', body: 'Después de un inicio lento, la carta final abre una solución clara.' },
      URR: { tag: 'Flujo de cartas', title: 'Der. → Inv. → Inv. · Dosifica fuerzas', body: 'Evita correr de más al inicio para no agotarte después.' },
      RRR: { tag: 'Flujo de cartas', title: 'Todo invertido · Reajuste interior', body: 'Las tres cartas invitan a descansar y replantear antes de actuar.' },
    },
    arcanaTag: 'Balance de Arcanos',
    suitTag: 'Energía del palo',
    singleSuitTag: 'Enfoque único',
    arcana1Major: { title: 'Arcano Mayor · Mensaje importante', body: 'Un Arcano Mayor indica que este tema marca una etapa significativa, no algo pasajero.' },
    arcana1Minor: (l, d) => ({ title: `${l} · En tus manos`, body: `${d} Tus acciones cotidianas tienen todo el poder para mejorar el resultado.` }),
    arcanaAllMajor: (n) => ({ title: `Todos Arcanos Mayores (${n}) · Gran giro`, body: 'Esta consulta toca una etapa decisiva en tu vida: decide mirando el panorama completo.' }),
    arcanaMixed: (maj, min) => ({ title: `${maj} Mayor · ${min} Menor en equilibrio`, body: 'Un gran rumbo se combina con pasos concretos que tú puedes manejar.' }),
    arcanaSingleSuit: (l, d) => ({ title: `Todo ${l} · Energía concentrada`, body: `Todas las cartas son de ${l}. ${d} Enfócate de lleno en esta área.` }),
    arcanaAllMinor: { title: 'Arcanos Menores · Tú llevas el timón', body: 'El resultado depende directamente de tus decisiones y hábitos diarios.' },
    courtTag: 'Personas clave',
    courtKing: { title: 'Varios Reyes · Liderazgo fuerte', body: 'Hay carácter firme en juego: mantén respeto, calma y buena postura.' },
    courtQueen: { title: 'Varias Reinas · Trato cálido', body: 'La empatía y la serenidad logran mucho más que la presión.' },
    courtKnight: { title: 'Varios Caballeros · Movimiento rápido', body: 'Llegan cambios, viajes o noticias rápidas; mantén bien el rumbo.' },
    courtPage: { title: 'Varias Sotas · Noticias y aprendizaje', body: 'Buenas noticias, ideas frescas y ganas de descubrir algo nuevo.' },
    courtMixed: { title: 'Cartas de Corte · Vínculos decisivos', body: 'Las personas a tu alrededor y el diálogo influyen mucho en este resultado.' },
    numTag: 'Numerología',
    numAce: { title: 'Varios Ases · Comienzos potentes', body: 'Varios Ases anuncian inicios llenos de impulso y buenas oportunidades.' },
    numRepeat: {
      2: { title: 'Número 2 repetido · Alianzas y equilibrio', body: 'Colaborar y buscar un punto justo será la clave.' },
      3: { title: 'Número 3 repetido · Crecimiento', body: 'Tus planes se expanden con creatividad y apoyo mutuo.' },
      4: { title: 'Número 4 repetido · Bases firmes', body: 'El orden, la constancia y el descanso te darán estabilidad.' },
      5: { title: 'Número 5 repetido · Cambios vivos', body: 'Pequeños movimientos te ayudan a salir de la rutina y crecer.' },
      6: { title: 'Número 6 repetido · Armonía', body: 'Llegan alivio, generosidad y acuerdos agradables.' },
      7: { title: 'Número 7 repetido · Estrategia', body: 'Observar con calma antes de mover ficha te dará ventaja.' },
      8: { title: 'Número 8 repetido · Avance firme', body: 'La constancia acelera resultados y consolida tu esfuerzo.' },
      9: { title: 'Número 9 repetido · Cerca de la meta', body: 'Un ciclo largo está por completarse con satisfacción.' },
      10: { title: 'Número 10 repetido · Cierre y nuevo ciclo', body: 'Una etapa se cierra por completo para dar paso a otra mejor.' },
    },
    arcTag: 'Secuencia numérica',
    arcUp: (s) => ({ title: `Curva ascendente (${s}) · Progreso continuo`, body: 'Los números suben paso a paso: el proyecto crece y madura muy bien.' }),
    arcDown: (s) => ({ title: `Simplificación (${s}) · Volver a lo esencial`, body: 'Al quitar lo superfluo encontrarás una respuesta mucho más ligera.' }),
    arcPeak: (s) => ({ title: `Cima y calma (${s}) · Clímax y estabilidad`, body: 'La intensidad llega a su punto máximo en medio y luego todo se serena.' }),
    arcValley: (s) => ({ title: `Pausa y repunte (${s}) · Recuperación`, body: 'Después de un breve respiro intermedio, el cierre repunta con fuerza.' }),
    triadTag: 'Tríada especial',
    pairTag: 'Combinación especial',
    triadSummary: (c1, c2, c3, k1, k2, k3) => ({
      title: `${c1} × ${c2} × ${c3} · Tríada clásica`,
      body: `Una combinación poco común que une '${k1}', '${k2}' y '${k3}' en un momento muy significativo.`,
    }),
    pairSummary: (c1, c2, k1, k2, s1, s2) => ({
      title: `${c1} × ${c2} · Pareja destacada`,
      body: `Estas dos cartas enlazan '${k1}' con '${k2}'. ${s1} ${s2}`,
    }),
  },

  fr: {
    uprightLabel: 'Endroit',
    reversedLabel: 'Inversée',
    uprightShort: 'End.',
    reversedShort: 'Inv.',
    roleLead: (role, card, rev) =>
      `Pour ${ROLE_NAME[role].fr}, ${card} (${rev ? 'Inversée' : 'Endroit'}) donne le ton.`,
    yesNo: {
      strong_yes: { badgeLabel: 'Grand OUI', title: 'Feu vert lumineux pour avancer sereinement', description: 'Les cartes sont largement favorables. Faites-vous confiance et passez à l’action.' },
      soft_yes: { badgeLabel: 'OUI doux', title: 'Tendance positive, avec un petit détail à soigner', description: 'L’élan est avec vous. Vérifiez un ou deux points pratiques et avancez.' },
      neutral: { badgeLabel: 'PAUSE · Attendre', title: 'Prenez un bref recul avant de trancher', description: 'Des forces équilibrées s’observent. Une information utile arrive bientôt.' },
      soft_no: { badgeLabel: 'NON doux', title: 'Mieux vaut ajuster votre approche d’abord', description: 'Un détail ou le timing n’est pas encore idéal. Ajustez avant de repartir.' },
      strong_no: { badgeLabel: 'NON clair', title: 'Prenez du recul pour préserver votre calme', description: 'Forcer maintenant risque de vous fatiguer. Cherchez une piste plus sûre.' },
    },
    optionTie: (aL, aK, bL, bK) => ({
      title: 'Les deux options s’équilibrent de très près',
      explanation: `Chaque choix a sa valeur : ${aL} mise sur « ${aK} » et ${bL} sur « ${bK} ». Suivez ce qui vous apaise le plus.`,
    }),
    optionWin: (wL, wC, wR, wK0, wK1, lL, lC, lK0) => ({
      title: `${wL} offre l’élan le plus fluide et positif`,
      explanation: `${wL} (${wC}, ${wR ? 'Inversée' : 'Endroit'}) apporte « ${wK0} » et « ${wK1} ». En face, ${lL} (${lC}) comporte plus de retenue autour de « ${lK0} ».`,
    }),
    overallTitle: (score, name) =>
      score >= 82
        ? `Vent favorable · ${name} ouvre un bel élan`
        : score >= 65
          ? `Progrès serein · ${name} guide un pas sûr`
          : score >= 48
            ? `Équilibre · ${name} invite à affiner le cap`
            : `Pause utile · ${name} conseille de souffler`,
    overallSummary2: (s1, c1, kw1, s2, c2, kw2, adv) =>
      `${c1} (${kw1}) en « ${s1} » rejoint ${c2} (${kw2}) en « ${s2} ». ${adv}`,
    overallSummary3: (c1, kw1, c2, kw2, c3, kw3, head, adv) =>
      `Partant de ${c1} (${kw1}), en passant par ${c2} (${kw2}), l’élan mène vers ${c3} (${kw3}). ${head} ${adv}`,
    shadowMessage: (sum, cat) =>
      `Cette carte cachée sous le jeu révèle l’ambiance de fond : ${sum} ${cat}`,
    doGuide: (c, rev, kw, adv) =>
      rev
        ? `Écoutez l’invitation de ${c} (Inversée) à ajuster en douceur. ${adv}`
        : `Appuyez-vous sur « ${kw} » avec ${c}. ${adv}`,
    dontGuide: (caut, kw, adv, tip) =>
      caut
        ? `Évitez de réagir trop vite face à « ${kw} ». ${adv}`
        : `Même dans un bon élan, gardez vos bases solides. ${tip}`,
    balanceStepPrefix: 'Équilibre',
    directions: ['Est (Départ)', 'Sud (Énergie)', 'Ouest (Calme)', 'Nord (Stabilité)', 'Sud-Est (Abondance)', 'Nord-Ouest (Clarté)'],
    comboCount: {
      1: '24 024 tirages possibles (1 carte + carte de l’ombre)',
      2: '3 651 648 tirages possibles (2 cartes + carte de l’ombre)',
      3: '547 747 200 tirages possibles (3 cartes + carte de l’ombre)',
    },
    missingElement: {
      fire: 'L’élément Feu manque un peu : posez une petite action concrète dès aujourd’hui.',
      water: 'L’élément Eau est discret : ajoutez de l’écoute, de la chaleur et de la douceur.',
      air: 'L’élément Air est faible : mettez vos idées à plat ou ouvrez un dialogue franc.',
      earth: 'L’élément Terre est léger : ancrez vos projets avec des étapes simples et concrètes.',
      spirit: 'Vos choix concrets du quotidien comptent avant tout.',
    },
    timing: {
      majorFast: { windowLabel: 'Tournant proche', paceLabel: 'Moment clé', detail: 'Les Arcanes Majeurs dominent : le déclic arrive dès que vous êtes prêt.' },
      majorSlow: { windowLabel: 'Après un temps de recul', paceLabel: 'Mûrissement', detail: 'Un changement important mûrit doucement ; restez attentif aux signes.' },
      byElement: {
        fire: {
          fast: { windowLabel: 'Quelques jours à 2 semaines', paceLabel: 'Très rapide', detail: 'Le Feu accélère les choses : saisissez l’élan sans tarder.' },
          slow: { windowLabel: '2 à 4 semaines', paceLabel: 'Élan progressif', detail: 'Un court temps de préparation rendra votre départ plus sûr.' },
        },
        air: {
          fast: { windowLabel: '1 à 4 semaines', paceLabel: 'Vif et clair', detail: 'L’Air débloque vite la situation dès qu’une décision est prise.' },
          slow: { windowLabel: '3 à 6 semaines', paceLabel: 'Après mise au point', detail: 'Clarifier un dernier détail fera avancer tout le reste.' },
        },
        water: {
          fast: { windowLabel: '2 semaines à 2 mois', paceLabel: 'Rythme doux', detail: 'L’Eau évolue en douceur, portée par la confiance et l’écoute.' },
          slow: { windowLabel: '1 à 3 mois', paceLabel: 'Douce maturation', detail: 'Laissez aux émotions le temps de s’apaiser naturellement.' },
        },
        earth: {
          fast: { windowLabel: '1 à 3 mois', paceLabel: 'Solide et sûr', detail: 'La Terre bâtit pas à pas des résultats concrets et durables.' },
          slow: { windowLabel: '3 à 6 mois et plus', paceLabel: 'Long terme', detail: 'Des bases solides demandent patience mais durent longtemps.' },
        },
      },
    },
    planets: [
      { key: '태양', label: 'Soleil (Joie & Succès)', trait: 'La sincérité et la confiance éclairent nettement votre route.' },
      { key: '달', label: 'Lune (Intuition)', trait: 'Votre ressenti profond voit plus juste que les apparences.' },
      { key: '금성', label: 'Vénus (Amour & Douceur)', trait: 'Harmonie, charme et confort s’invitent naturellement.' },
      { key: '화성', label: 'Mars (Élan)', trait: 'Une action franche lève rapidement les obstacles.' },
      { key: '수성', label: 'Mercure (Dialogue)', trait: 'Échanges clairs, idées vives et nouvelles utiles sont la clé.' },
      { key: '목성', label: 'Jupiter (Chance)', trait: 'L’ouverture d’esprit attire de belles opportunités.' },
      { key: '토성', label: 'Saturne (Solidité)', trait: 'La patience et le sérieux portent des fruits durables.' },
      { key: '천왕성', label: 'Uranus (Nouveauté)', trait: 'Un virage original ouvre une porte inattendue.' },
      { key: '해왕성', label: 'Neptune (Apaisement)', trait: 'L’inspiration et la bienveillance apaisent le cœur.' },
      { key: '명왕성', label: 'Pluton (Renouveau)', trait: 'Tourner la page libère un vrai second souffle.' },
    ],
    astrologyFallback: (a, t) => ({ title: `${a}`, body: `L’énergie « ${a} » soutient ce tirage. Misez sur ${t.toLowerCase()}.` }),
    astrologySingle: (l) => `Influence : ${l}`,
    astrologyPair: (p1, p2) => `Résonance ${p1} × ${p2}`,
    dignities: {
      'fire+fire': { tag: 'Synergie · Amplifiée', title: 'Feu × Feu · Élan puissant', body: 'Belle énergie d’action ! Gardez juste un peu de mesure pour réussir pleinement.' },
      'water+water': { tag: 'Synergie · Amplifiée', title: 'Eau × Eau · Grande sensibilité', body: 'L’écoute et la sincérité du cœur ouvrent toutes les portes.' },
      'air+air': { tag: 'Synergie · Amplifiée', title: 'Air × Air · Esprit très clair', body: 'Analyse vive et dialogue franc : passez ensuite à une action simple.' },
      'earth+earth': { tag: 'Synergie · Amplifiée', title: 'Terre × Terre · Résultats solides', body: 'Stabilité, constance et résultats durables assurés pas à pas.' },
      'fire+air': { tag: 'Synergie · Harmonie', title: 'Feu × Air · Idées et action', body: 'Très belle alliance : vos idées claires (Air) boostent votre action (Feu).' },
      'water+earth': { tag: 'Synergie · Harmonie', title: 'Eau × Terre · Croissance fertile', body: 'La douceur du cœur (Eau) nourrit des projets concrets et stables (Terre).' },
      'fire+earth': { tag: 'Synergie · Équilibre', title: 'Feu × Terre · Élan concret', body: 'Votre enthousiasme se transforme en résultats tangibles grâce à la constance.' },
      'water+air': { tag: 'Synergie · Équilibre', title: 'Eau × Air · Cœur et raison', body: 'Allier douceur et lucidité mène au choix le plus juste.' },
      'fire+water': { tag: 'Synergie · Contraste', title: 'Feu × Eau · Vive intensité', body: 'Élan rapide et émotions profondes se croisent : gardez un rythme calme.' },
      'air+earth': { tag: 'Synergie · Contraste', title: 'Air × Terre · Idées et réel', body: 'Adaptez vos idées étape par étape au concret pour bâtir du solide.' },
    },
    dignityMulti: (labels) => ({ tag: 'Synergie · Équilibrée', title: `${labels} · Bel équilibre`, body: 'Plusieurs éléments se complètent pour offrir à la fois recul, cœur et efficacité.' }),
    orient1: {
      U: { tag: 'Orientation', title: 'Endroit · Flux fluide et clair', body: 'L’énergie circule librement : suivez ce message en confiance.' },
      R: { tag: 'Orientation', title: 'Inversée · Temps d’ajustement', body: 'Pas de mauvais présage : c’est une invitation à ajuster doucement votre rythme.' },
    },
    orient2: {
      UU: { tag: 'Orientation', title: 'Endroit → Endroit · Bel élan', body: 'Les deux cartes avancent sans obstacle majeur.' },
      UR: { tag: 'Orientation', title: 'Endroit → Inversée · Soignez la fin', body: 'Bon départ, mais vérifiez bien les détails sur la fin.' },
      RU: { tag: 'Orientation', title: 'Inversée → Endroit · Belle éclaircie', body: 'Les hésitations se lèvent et la suite devient plus fluide.' },
      RR: { tag: 'Orientation', title: 'Inversée → Inversée · Pause utile', body: 'Prenez le temps de clarifier vos bases avant de repartir.' },
    },
    orient3: {
      UUU: { tag: 'Orientation', title: 'Tout à l’endroit · Vent porteur', body: 'Les trois cartes alignent une énergie claire du début à la fin.' },
      UUR: { tag: 'Orientation', title: 'End. → End. → Inv. · Finition soignée', body: 'Tout démarre très bien : restez attentif jusqu’au dernier détail.' },
      URU: { tag: 'Orientation', title: 'End. → Inv. → End. · Heureux dénouement', body: 'Après un petit passage délicat au milieu, la fin s’éclaircit.' },
      RUU: { tag: 'Orientation', title: 'Inv. → End. → End. · Beau rebond', body: 'Les blocages passés s’effacent et l’élan repart à la hausse.' },
      RUR: { tag: 'Orientation', title: 'Inv. → End. → Inv. · Avancer par étapes', body: 'Des ouvertures apparaissent entre deux réglages : avancez calmement.' },
      RRU: { tag: 'Orientation', title: 'Inv. → Inv. → End. · Belle sortie', body: 'La patience paie : la dernière carte ouvre enfin une issue lumineuse.' },
      URR: { tag: 'Orientation', title: 'End. → Inv. → Inv. · Gardez le souffle', body: 'Évitez de brûler toute votre énergie dès le début.' },
      RRR: { tag: 'Orientation', title: 'Tout inversé · Recentrage', body: 'Prenez un vrai temps de repos et de réflexion avant d’agir.' },
    },
    arcanaTag: 'Équilibre des Arcanes',
    suitTag: 'Énergie de la famille',
    singleSuitTag: 'Unité de famille',
    arcana1Major: { title: 'Arcane Majeur · Message fort', body: 'Ce tirage touche un vrai tournant de votre parcours, pas un simple détail.' },
    arcana1Minor: (l, d) => ({ title: `${l} · À votre portée`, body: `${d} Vos gestes quotidiens ont un impact direct sur la suite.` }),
    arcanaAllMajor: (n) => ({ title: `100 % Arcanes Majeurs (${n}) · Grand tournant`, body: 'Une étape importante se dessine : prenez de la hauteur pour choisir.' }),
    arcanaMixed: (maj, min) => ({ title: `${maj} Majeur · ${min} Mineur`, body: 'Une grande tendance se combine avec des actions concrètes à votre main.' }),
    arcanaSingleSuit: (l, d) => ({ title: `Tout ${l} · Focus total`, body: `Toutes les cartes viennent des ${l}. ${d} Concentrez-vous sur ce domaine.` }),
    arcanaAllMinor: { title: 'Arcanes Mineurs · Vous gardez la main', body: 'La suite dépend surtout de vos choix pratiques et de vos échanges.' },
    courtTag: 'Personnes clés',
    courtKing: { title: 'Plusieurs Rois · Forte autorité', body: 'Des personnalités affirmées sont présentes : dialoguez avec calme et respect.' },
    courtQueen: { title: 'Plusieurs Reines · Douce influence', body: 'L’écoute et la finesse ouvrent mieux les portes que la force.' },
    courtKnight: { title: 'Plusieurs Cavaliers · Mouvement vif', body: 'Les choses bougent vite : profitez de l’élan sans perdre le cap.' },
    courtPage: { title: 'Plusieurs Valets · Nouvelles fraîches', body: 'De bonnes nouvelles, de la curiosité et de nouvelles idées arrivent.' },
    courtMixed: { title: 'Cartes de Cour · Relations au centre', body: 'L’entourage et la qualité des échanges jouent un rôle clé.' },
    numTag: 'Numérologie',
    numAce: { title: 'Plusieurs As · Départs prometteurs', body: 'Un souffle neuf et de belles occasions s’ouvrent devant vous.' },
    numRepeat: {
      2: { title: 'Double 2 · Alliance et équilibre', body: 'Trouver un bon accord à deux est la clé du succès.' },
      3: { title: 'Double 3 · Expansion', body: 'Vos efforts grandissent grâce à la créativité et à l’entraide.' },
      4: { title: 'Double 4 · Bases sûres', body: 'L’ordre, la stabilité et le repos sécurisent vos progrès.' },
      5: { title: 'Double 5 · Mouvement', body: 'Un changement vif vous aide à dépasser la routine.' },
      6: { title: 'Double 6 · Harmonie', body: 'Apaisement, entraide et bonne entente reviennent.' },
      7: { title: 'Double 7 · Stratégie', body: 'Prendre du recul et observer avant d’agir vous donne l’avantage.' },
      8: { title: 'Double 8 · Progrès rapide', body: 'Votre constance accélère enfin les résultats concrets.' },
      9: { title: 'Double 9 · Presque au but', body: 'Un cycle important approche d’un bel aboutissement.' },
      10: { title: 'Double 10 · Nouveau chapitre', body: 'Une grande étape se conclut pour ouvrir un cycle neuf.' },
    },
    arcTag: 'Courbe des nombres',
    arcUp: (s) => ({ title: `Progression (${s}) · Montée en puissance`, body: 'Les nombres montent : votre projet gagne en ampleur et en solidité.' }),
    arcDown: (s) => ({ title: `Simplification (${s}) · Retour à l’essentiel`, body: 'Alléger ce qui est complexe rend la réponse beaucoup plus claire.' }),
    arcPeak: (s) => ({ title: `Sommet puis calme (${s}) · Apaisement`, body: 'L’intensité culmine au milieu puis laisse place à la sérénité.' }),
    arcValley: (s) => ({ title: `Creux puis rebond (${s}) · Reprise`, body: 'Après une courte pause au milieu, l’élan repart très bien à la fin.' }),
    triadTag: 'Triade rare',
    pairTag: 'Combinaison clé',
    triadSummary: (c1, c2, c3, k1, k2, k3) => ({
      title: `${c1} × ${c2} × ${c3} · Triade marquante`,
      body: `Association rare qui relie « ${k1} », « ${k2} » et « ${k3} » dans un tournant très porteur.`,
    }),
    pairSummary: (c1, c2, k1, k2, s1, s2) => ({
      title: `${c1} × ${c2} · Duo classique`,
      body: `Un duo notable qui associe « ${k1} » et « ${k2} ». ${s1} ${s2}`,
    }),
  },

  ru: {
    uprightLabel: 'Прямая',
    reversedLabel: 'Перевёрнутая',
    uprightShort: 'Прям.',
    reversedShort: 'Пер.',
    roleLead: (role, card, rev) =>
      `В позиции «${ROLE_NAME[role].ru}» вышла карта «${card}» (${rev ? 'перевёрнутая' : 'прямая'}).`,
    yesNo: {
      strong_yes: { badgeLabel: 'Уверенное ДА', title: 'Ясный зелёный свет — можно смело действовать', description: 'Карты открыты и полностью поддерживают ваш шаг. Доверьтесь себе.' },
      soft_yes: { badgeLabel: 'Мягкое ДА', title: 'Хороший знак — проверьте лишь пару мелочей', description: 'Общий ход событий на вашей стороне. Подготовьте детали и идите вперёд.' },
      neutral: { badgeLabel: 'ПАУЗА · Подождать', title: 'Лучше чуть подождать перед итоговым ответом', description: 'Плюсы и осторожные знаки сейчас равны. Скоро станет яснее.' },
      soft_no: { badgeLabel: 'Мягкое НЕТ', title: 'Лучше подправить план, чем спешить сейчас', description: 'Есть скрытая помеха или время ещё не пришло. Доработайте подход.' },
      strong_no: { badgeLabel: 'Твёрдое НЕТ', title: 'Сейчас разумнее остановиться и беречь силы', description: 'Напор принесёт лишнюю усталость. Лучше найти более спокойный вариант.' },
    },
    optionTie: (aL, aK, bL, bK) => ({
      title: 'Оба варианта почти равны по силе',
      explanation: `У каждого пути свой плюс: ${aL} несёт «${aK}», а ${bL} — «${bK}». Выберите то, что ближе вашему сердцу сейчас.`,
    }),
    optionWin: (wL, wC, wR, wK0, wK1, lL, lC, lK0) => ({
      title: `${wL} выглядит светлее и перспективнее`,
      explanation: `${wL} (${wC}, ${wR ? 'пер.' : 'прям.'}) открывает «${wK0}» и «${wK1}». А ${lL} (${lC}) связан с трудностями вокруг «${lK0}», поэтому ${wL} сейчас выгоднее.`,
    }),
    overallTitle: (score, name) =>
      score >= 82
        ? `Попутный ветер · «${name}» открывает рост`
        : score >= 65
          ? `Уверенный шаг · «${name}» ведёт к успеху`
          : score >= 48
            ? `Баланс и настройка · «${name}» просит внимания`
            : `Пауза и защита · «${name}» советует передышку`,
    overallSummary2: (s1, c1, kw1, s2, c2, kw2, adv) =>
      `«${c1}» (${kw1}) в позиции «${s1}» соединяется с «${c2}» (${kw2}) в «${s2}». ${adv}`,
    overallSummary3: (c1, kw1, c2, kw2, c3, kw3, head, adv) =>
      `От «${c1}» (${kw1}) через «${c2}» (${kw2}) ситуация ведёт к «${c3}» (${kw3}). ${head} ${adv}`,
    shadowMessage: (sum, cat) =>
      `Карта со дна колоды показывает скрытый фон вопроса: ${sum} ${cat}`,
    doGuide: (c, rev, kw, adv) =>
      rev
        ? `Прислушайтесь к паузе карты «${c}» (пер.). ${adv}`
        : `Опирайтесь на сильную сторону «${kw}» карты «${c}». ${adv}`,
    dontGuide: (caut, kw, adv, tip) =>
      caut
        ? `Не реагируйте резко на «${kw}». ${adv}`
        : `Даже при удаче не забывайте о простых основах. ${tip}`,
    balanceStepPrefix: 'Баланс',
    directions: ['Восток (Старт)', 'Юг (Энергия)', 'Запад (Покой)', 'Север (Опора)', 'Юго-Восток (Достаток)', 'Северо-Запад (Ясность)'],
    comboCount: {
      1: '24 024 вариантов расклада (1 карта + теневая карта)',
      2: '3 651 648 вариантов расклада (2 карты + теневая карта)',
      3: '547 747 200 вариантов расклада (3 карты + теневая карта)',
    },
    missingElement: {
      fire: 'Не хватает Огня (действия): сделайте сегодня один небольшой реальный шаг.',
      water: 'Не хватает Воды (тепла): добавьте мягкости, внимания к чувствам и заботы.',
      air: 'Не хватает Воздуха (ясности): запишите мысли на бумаге или поговорите открыто.',
      earth: 'Не хватает Земли (опоры): закрепите идеи простым планом и расчётом.',
      spirit: 'Сейчас главную роль играют ваши личные практичные решения.',
    },
    timing: {
      majorFast: { windowLabel: 'Важный поворот · Скоро', paceLabel: 'Знаковый момент', detail: 'В раскладе главные Старшие Арканы: сдвиг произойдёт, как только вы будете готовы.' },
      majorSlow: { windowLabel: 'После внутренней паузы', paceLabel: 'Глубокий этап', detail: 'Событие созревает изнутри — замечайте повторяющиеся подсказки.' },
      byElement: {
        fire: {
          fast: { windowLabel: 'От пары дней до 2 недель', paceLabel: 'Очень быстро', detail: 'Огонь ускоряет дела — ловите момент без долгой раскачки.' },
          slow: { windowLabel: 'В течение 2–4 недель', paceLabel: 'Разгон', detail: 'Энергия набирает силу; короткая пауза сделает старт удачнее.' },
        },
        air: {
          fast: { windowLabel: 'В течение 1–4 недель', paceLabel: 'Быстро и ясно', detail: 'Воздух быстро решает дело сразу после ясного разговора или выбора.' },
          slow: { windowLabel: 'В течение 3–6 недель', paceLabel: 'После проверки', detail: 'Прояснение одной детали заметно ускорит итог.' },
        },
        water: {
          fast: { windowLabel: 'От 2 недель до 2 месяцев', paceLabel: 'Мягкий ход', detail: 'Вода созревает естественно, в спокойствии и доверии.' },
          slow: { windowLabel: 'От 1 до 3 месяцев', paceLabel: 'Плавный темп', detail: 'Дайте чувствам и ситуации спокойно устояться.' },
        },
        earth: {
          fast: { windowLabel: 'От 1 до 3 месяцев', paceLabel: 'Надёжный темп', detail: 'Земля даёт прочный и долговечный результат шаг за шагом.' },
          slow: { windowLabel: 'От 3 до 6+ месяцев', paceLabel: 'На долгий срок', detail: 'Серьёзная основа строится неспешно, но служит годами.' },
        },
      },
    },
    planets: [
      { key: '태양', label: 'Солнце (Радость и успех)', trait: 'Открытость и уверенность ярко освещают ваш путь.' },
      { key: '달', label: 'Луна (Интуиция)', trait: 'Внутреннее чутьё сейчас точнее внешних слов.' },
      { key: '금성', label: 'Венера (Любовь и уют)', trait: 'Притягиваются тепло, гармония и достаток.' },
      { key: '화성', label: 'Марс (Напор)', trait: 'Смелый шаг легко пробивает застой.' },
      { key: '수성', label: 'Меркурий (Общение)', trait: 'Ясный разговор, новости и умная идея станут ключом.' },
      { key: '목성', label: 'Юпитер (Удача)', trait: 'Открытость новому расширяет удачу и масштаб.' },
      { key: '토성', label: 'Сатурн (Основа)', trait: 'Терпение и порядок приносят прочный итог.' },
      { key: '천왕성', label: 'Уран (Новизна)', trait: 'Свежий поворот открывает неожиданный выход.' },
      { key: '해왕성', label: 'Нептун (Исцеление)', trait: 'Вдохновение и доброта успокаивают душу.' },
      { key: '명왕성', label: 'Плутон (Обновление)', trait: 'Уход старого открывает мощное обновление.' },
    ],
    astrologyFallback: (a, t) => ({ title: `${a}`, body: `Расклад опирается на энергию «${a}». Используйте: ${t.toLowerCase()}.` }),
    astrologySingle: (l) => `Влияние: ${l}`,
    astrologyPair: (p1, p2) => `Созвучие: ${p1} × ${p2}`,
    dignities: {
      'fire+fire': { tag: 'Синергия · Усиление', title: 'Огонь × Огонь · Мощный импульс', body: 'Сила действия удваивается. Чуть сдержите спешку — и добьётесь многого.' },
      'water+water': { tag: 'Синергия · Усиление', title: 'Вода × Вода · Глубокие чувства', body: 'Главная сила — в искренности, чуткости и душевном разговоре.' },
      'air+air': { tag: 'Синергия · Усиление', title: 'Воздух × Воздух · Острая ясность', body: 'Логика и точные слова ведут вперёд — закрепите мысль простым шагом.' },
      'earth+earth': { tag: 'Синергия · Усиление', title: 'Земля × Земля · Прочные плоды', body: 'Надёжность, практичность и долгий результат шаг за шагом.' },
      'fire+air': { tag: 'Синергия · Гармония', title: 'Огонь × Воздух · Идеи в деле', body: 'Отличный союз: умная идея (Воздух) разжигает смелое действие (Огонь).' },
      'water+earth': { tag: 'Синергия · Гармония', title: 'Вода × Земля · Живой рост', body: 'Тёплые чувства (Вода) на прочной почве (Земля) дают богатые плоды.' },
      'fire+earth': { tag: 'Синергия · Баланс', title: 'Огонь × Земля · Страсть и дело', body: 'Задор превращается в реальный успех благодаря терпению и порядку.' },
      'water+air': { tag: 'Синергия · Баланс', title: 'Вода × Воздух · Сердце и разум', body: 'Сочетание доброты и трезвого расчёта даст самое мудрое решение.' },
      'fire+water': { tag: 'Синергия · Контраст', title: 'Огонь × Вода · Сильные эмоции', body: 'Страсть и тонкие чувства спорят — спокойный ритм превратит это в силу.' },
      'air+earth': { tag: 'Синергия · Контраст', title: 'Воздух × Земля · План и реальность', body: 'Соедините смелую идею с простыми реальными шагами.' },
    },
    dignityMulti: (labels) => ({ tag: 'Синергия · Баланс', title: `${labels} · Разносторонний баланс`, body: 'Разные стихии уравновешивают друг друга, давая и чувства, и расчёт, и силу.' }),
    orient1: {
      U: { tag: 'Положение карт', title: 'Прямая · Свободный поток', body: 'Энергия идёт ровно и открыто — доверьтесь прямому значению.' },
      R: { tag: 'Положение карт', title: 'Перевёрнутая · Внутренняя проверка', body: 'Это не плохой знак, а мягкая подсказка притормозить и проверить детали.' },
    },
    orient2: {
      UU: { tag: 'Положение карт', title: 'Прямая → Прямая · Ровный ход', body: 'Обе карты открыты, путь идёт мягко и без лишних преград.' },
      UR: { tag: 'Положение карт', title: 'Прямая → Перевёрнутая · Внимание к финалу', body: 'Старт удачный, но в конце стоит аккуратно проверить мелочи.' },
      RU: { tag: 'Положение карт', title: 'Перевёрнутая → Прямая · Прояснение', body: 'Начальные сомнения уходят, дальше ситуация выправляется.' },
      RR: { tag: 'Положение карт', title: 'Перевёрнутая → Перевёрнутая · Пауза', body: 'Не спешите: спокойно укрепите тыл перед следующим шагом.' },
    },
    orient3: {
      UUU: { tag: 'Положение карт', title: 'Все прямые · Попутный поток', body: 'Все три карты открыты от начала до конца — отличный, лёгкий ритм.' },
      UUR: { tag: 'Положение карт', title: 'Прям. → Прям. → Пер. · Доведите до конца', body: 'Ход отличный, но не расслабляйтесь на последнем шаге.' },
      URU: { tag: 'Положение карт', title: 'Прям. → Пер. → Прям. · Добрый итог', body: 'После небольшой заминки в середине финал складывается светло.' },
      RUU: { tag: 'Положение карт', title: 'Пер. → Прям. → Прям. · Сильный подъём', body: 'Прежние паузы позади — ситуация уверенно идёт в гору.' },
      RUR: { tag: 'Положение карт', title: 'Пер. → Прям. → Пер. · Шаг за шагом', body: 'Хорошие шансы чередуются с настройкой — двигайтесь спокойно.' },
      RRU: { tag: 'Положение карт', title: 'Пер. → Пер. → Прям. · Светлый прорыв', body: 'Терпение вознаграждается: итоговая карта открывает ясный выход.' },
      URR: { tag: 'Положение карт', title: 'Прям. → Пер. → Пер. · Берегите силы', body: 'Не выкладывайтесь до усталости на старте, распределите темп.' },
      RRR: { tag: 'Положение карт', title: 'Все перевёрнутые · Перезагрузка', body: 'Карты советуют выдохнуть и пересмотреть подход до активных шагов.' },
    },
    arcanaTag: 'Баланс Арканов',
    suitTag: 'Энергия масти',
    singleSuitTag: 'Одна масть',
    arcana1Major: { title: 'Старший Аркан · Важный смысл', body: 'Вопрос затрагивает значимый поворот жизни, а не случайную мелочь.' },
    arcana1Minor: (l, d) => ({ title: `${l} · Всё в ваших руках`, body: `${d} Ваши обычные шаги и решения напрямую влияют на итог.` }),
    arcanaAllMajor: (n) => ({ title: `Все Старшие Арканы (${n}) · Рубежный момент`, body: 'Ситуация важная и знаковая — смотрите шире и выбирайте сердцем.' }),
    arcanaMixed: (maj, min) => ({ title: `${maj} Старших · ${min} Младших`, body: 'Большой поворот сочетается с понятными ежедневными шагами.' }),
    arcanaSingleSuit: (l, d) => ({ title: `Только «${l}» · Чёткий фокус`, body: `Все карты одной масти. ${d} Сфокусируйтесь именно на этой сфере.` }),
    arcanaAllMinor: { title: 'Младшие Арканы · Вы у руля', body: 'Итог почти полностью зависит от ваших практичных решений сегодня.' },
    courtTag: 'Роли и люди',
    courtKing: { title: 'Несколько Королей · Сильный характер', body: 'В деле участвуют сильные лидеры — держите достоинство и спокойствие.' },
    courtQueen: { title: 'Несколько Королев · Мягкое влияние', body: 'Чуткость, тепло и такт сейчас сильнее любого нажима.' },
    courtKnight: { title: 'Несколько Рыцарей · Быстрые события', body: 'События, новости и поездки ускоряются — держите верный курс.' },
    courtPage: { title: 'Несколько Пажей · Новости и учёба', body: 'Приходят добрые вести, свежий интерес и новые начинания.' },
    courtMixed: { title: 'Фигурные карты · Важны люди', body: 'Отношения с людьми и живой диалог сыграют главную роль.' },
    numTag: 'Нумерология',
    numAce: { title: 'Несколько Тузов · Сильные старты', body: 'Открываются яркие новые возможности с мощным зарядом энергии.' },
    numRepeat: {
      2: { title: 'Повтор двоек · Союз и баланс', body: 'Главное сейчас — договориться и найти честное равновесие.' },
      3: { title: 'Повтор троек · Рост', body: 'Дела расширяются благодаря творчеству и поддержке.' },
      4: { title: 'Повтор четвёрок · Опора', body: 'Порядок, режим и спокойный отдых укрепляют результат.' },
      5: { title: 'Повтор пятёрок · Живые перемены', body: 'Небольшая встряска помогает вырасти и выйти из застоя.' },
      6: { title: 'Повтор шестёрок · Гармония', body: 'Возвращаются мир, взаимная помощь и душевное тепло.' },
      7: { title: 'Повтор семёрок · Стратегия', body: 'Внимательный расчёт и пауза дадут вам преимущество.' },
      8: { title: 'Повтор восьмёрок · Ускорение', body: 'Упорство и фокус быстро переходят в реальный прогресс.' },
      9: { title: 'Повтор девяток · Почти финиш', body: 'Долгий путь подходит к достойному завершению.' },
      10: { title: 'Повтор десяток · Полный цикл', body: 'Старый этап закрывается, уступая место новой главе.' },
    },
    arcTag: 'Ход чисел',
    arcUp: (s) => ({ title: `Рост (${s}) · Набор силы`, body: 'Числа растут: масштаб и зрелость результата заметно увеличиваются.' }),
    arcDown: (s) => ({ title: `Упрощение (${s}) · К главному`, body: 'Отбросив лишнее, вы быстрее придёте к лёгкому и ясному ответу.' }),
    arcPeak: (s) => ({ title: `Пик и покой (${s}) · Разрядка`, body: 'Пик событий приходится на середину, а затем всё спокойно уляжется.' }),
    arcValley: (s) => ({ title: `Спад и подъём (${s}) · Восстановление`, body: 'После короткой паузы в середине энергия уверенно идёт вверх.' }),
    triadTag: 'Редкая триада',
    pairTag: 'Особое сочетание',
    triadSummary: (c1, c2, c3, k1, k2, k3) => ({
      title: `${c1} × ${c2} × ${c3} · Редкая триада`,
      body: `Сильное классическое сочетание «${k1}», «${k2}» и «${k3}» указывает на яркий поворотный момент.`,
    }),
    pairSummary: (c1, c2, k1, k2, s1, s2) => ({
      title: `${c1} × ${c2} · Знаковая пара`,
      body: `Заметная пара карт, соединяющая «${k1}» и «${k2}». ${s1} ${s2}`,
    }),
  },
}
