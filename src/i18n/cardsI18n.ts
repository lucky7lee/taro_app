import { ELEMENT_META, SUIT_META } from '../data/deck'
import type { CategoryId, ElementType, SuitType, TarotCard } from '../types/tarot'
import type { LangCode } from './lang'
import { MAJOR_CARDS_I18N, type NonKoLang } from './cardsMajorI18n'
import { getMinorCardName, MINOR_CARDS_I18N } from './cardsMinorI18n'

export interface LocalizedSuitMeta {
  label: string
  elementLabel: string
  color: string
  description: string
}

export interface LocalizedElementMeta {
  label: string
  shortLabel: string
  symbol: string
  trait: string
  color: string
}

export interface LocalizedCardView {
  name: string
  astrology: string
  luckyColor: { name: string; hex: string }
  affirmation: string
  keywords: [string, string, string, string]
  summary: string
  essence: string
  advice: string
  categoryInsight: string
}

const SUIT_META_LOCAL: Record<SuitType, Record<NonKoLang, { label: string; elementLabel: string; description: string }>> = {
  major: {
    en: { label: 'Major Arcana', elementLabel: 'Spirit · Destiny', description: '22 key cards showing major life turning points and deeper lessons.' },
    es: { label: 'Arcanos Mayores', elementLabel: 'Espíritu · Destino', description: '22 cartas clave que muestran grandes giros y aprendizajes de vida.' },
    fr: { label: 'Arcanes Majeurs', elementLabel: 'Esprit · Destin', description: '22 cartes majeures qui éclairent les grands tournants de la vie.' },
    ru: { label: 'Старшие Арканы', elementLabel: 'Дух · Судьба', description: '22 главные карты, отражающие важные повороты судьбы и уроки.' },
  },
  wands: {
    en: { label: 'Wands (Fire)', elementLabel: 'Fire · Passion & Action', description: 'Energy, drive, creativity, courage, and bold momentum.' },
    es: { label: 'Bastos (Fuego)', elementLabel: 'Fuego · Pasión y acción', description: 'Energía, iniciativa, creatividad, valentía y empuje.' },
    fr: { label: 'Bâtons (Feu)', elementLabel: 'Feu · Passion et action', description: 'Élan, créativité, courage, volonté et projets actifs.' },
    ru: { label: 'Жезлы (Огонь)', elementLabel: 'Огонь · Страсть и действие', description: 'Энергия, смелость, творчество, инициатива и движение.' },
  },
  cups: {
    en: { label: 'Cups (Water)', elementLabel: 'Water · Heart & Intuition', description: 'Love, feelings, intuition, empathy, and close relationships.' },
    es: { label: 'Copas (Agua)', elementLabel: 'Agua · Amor e intuición', description: 'Amor, emociones, intuición, empatía y vínculos cercanos.' },
    fr: { label: 'Coupes (Eau)', elementLabel: 'Eau · Cœur et intuition', description: 'Amour, émotions, intuition, douceur et relations humaines.' },
    ru: { label: 'Кубки (Вода)', elementLabel: 'Вода · Чувства и интуиция', description: 'Любовь, эмоции, интуиция, тепло и близкие отношения.' },
  },
  swords: {
    en: { label: 'Swords (Air)', elementLabel: 'Air · Mind & Truth', description: 'Clarity, decisions, honest talk, strategy, and solving problems.' },
    es: { label: 'Espadas (Aire)', elementLabel: 'Aire · Mente y verdad', description: 'Claridad, decisiones, diálogo sincero, lógica y soluciones.' },
    fr: { label: 'Épées (Air)', elementLabel: 'Air · Esprit et vérité', description: 'Clarté, décisions, dialogue franc, réflexion et stratégie.' },
    ru: { label: 'Мечи (Воздух)', elementLabel: 'Воздух · Мысль и правда', description: 'Ясность, решения, честный разговор, логика и стратегия.' },
  },
  pentacles: {
    en: { label: 'Pentacles (Earth)', elementLabel: 'Earth · Work & Wealth', description: 'Money, career, health, practical results, and lasting security.' },
    es: { label: 'Oros (Tierra)', elementLabel: 'Tierra · Dinero y estabilidad', description: 'Dinero, trabajo, salud, resultados reales y seguridad.' },
    fr: { label: 'Deniers (Terre)', elementLabel: 'Terre · Travail et biens', description: 'Finances, travail, santé, résultats concrets et sécurité.' },
    ru: { label: 'Пентакли (Земля)', elementLabel: 'Земля · Дело и достаток', description: 'Деньги, работа, здоровье, реальные плоды и надёжность.' },
  },
}

const ELEMENT_META_LOCAL: Record<ElementType, Record<NonKoLang, { label: string; shortLabel: string; trait: string }>> = {
  fire: {
    en: { label: 'Fire', shortLabel: 'Fire', trait: 'Passion · Action · Boldness' },
    es: { label: 'Fuego', shortLabel: 'Fuego', trait: 'Pasión · Acción · Impulso' },
    fr: { label: 'Feu', shortLabel: 'Feu', trait: 'Passion · Action · Audace' },
    ru: { label: 'Огонь', shortLabel: 'Огонь', trait: 'Страсть · Действие · Смелость' },
  },
  water: {
    en: { label: 'Water', shortLabel: 'Water', trait: 'Heart · Intuition · Care' },
    es: { label: 'Agua', shortLabel: 'Agua', trait: 'Emoción · Intuición · Empatía' },
    fr: { label: 'Eau', shortLabel: 'Eau', trait: 'Cœur · Intuition · Douceur' },
    ru: { label: 'Вода', shortLabel: 'Вода', trait: 'Чувства · Интуиция · Тепло' },
  },
  air: {
    en: { label: 'Air', shortLabel: 'Air', trait: 'Clarity · Truth · Logic' },
    es: { label: 'Aire', shortLabel: 'Aire', trait: 'Claridad · Verdad · Lógica' },
    fr: { label: 'Air', shortLabel: 'Air', trait: 'Clarté · Vérité · Logique' },
    ru: { label: 'Воздух', shortLabel: 'Воздух', trait: 'Ясность · Правда · Логика' },
  },
  earth: {
    en: { label: 'Earth', shortLabel: 'Earth', trait: 'Stability · Results · Trust' },
    es: { label: 'Tierra', shortLabel: 'Tierra', trait: 'Estabilidad · Logro · Orden' },
    fr: { label: 'Terre', shortLabel: 'Terre', trait: 'Stabilité · Concret · Patience' },
    ru: { label: 'Земля', shortLabel: 'Земля', trait: 'Опора · Плоды · Порядок' },
  },
  spirit: {
    en: { label: 'Spirit', shortLabel: 'Spirit', trait: 'Destiny · Awakening · Shift' },
    es: { label: 'Espíritu', shortLabel: 'Espíritu', trait: 'Destino · Despertar · Giro' },
    fr: { label: 'Esprit', shortLabel: 'Esprit', trait: 'Destin · Éveil · Tournant' },
    ru: { label: 'Дух', shortLabel: 'Дух', trait: 'Судьба · Пробуждение · Сдвиг' },
  },
}

const SUIT_ASTRO_LOCAL: Record<Exclude<SuitType, 'major'>, Record<NonKoLang, string>> = {
  wands: { en: 'Fire · Action & Drive', es: 'Fuego · Acción y energía', fr: 'Feu · Élan et action', ru: 'Огонь · Энергия и воля' },
  cups: { en: 'Water · Heart & Flow', es: 'Agua · Corazón y calma', fr: 'Eau · Cœur et émotion', ru: 'Вода · Чувства и поток' },
  swords: { en: 'Air · Mind & Clarity', es: 'Aire · Mente y claridad', fr: 'Air · Esprit et clarté', ru: 'Воздух · Ум и ясность' },
  pentacles: { en: 'Earth · Stability & Growth', es: 'Tierra · Base y progreso', fr: 'Terre · Stabilité et fruits', ru: 'Земля · Опора и рост' },
}

const SUIT_COLOR_LOCAL: Record<Exclude<SuitType, 'major'>, Record<NonKoLang, string>> = {
  wands: { en: 'Amber Gold', es: 'Oro ámbar', fr: 'Or ambré', ru: 'Янтарное золото' },
  cups: { en: 'Ocean Pearl', es: 'Perla azul', fr: 'Perle d’eau', ru: 'Морской жемчуг' },
  swords: { en: 'Star Silver', es: 'Plata estelar', fr: 'Argent clair', ru: 'Звёздное серебро' },
  pentacles: { en: 'Jade Gold', es: 'Oro jade', fr: 'Or jade', ru: 'Нефритовое золото' },
}

const SUIT_AFFIRMATION_LOCAL: Record<Exclude<SuitType, 'major'>, Record<NonKoLang, string>> = {
  wands: {
    en: 'My passion and steady courage turn bold ideas into reality.',
    es: 'Mi entusiasmo y valentía convierten mis ideas en hechos reales.',
    fr: 'Mon élan et mon courage transforment mes idées en vrais succès.',
    ru: 'Моя энергия и смелость легко воплощают задуманное в жизнь.',
  },
  cups: {
    en: 'My open heart attracts sincere warmth, harmony, and peace.',
    es: 'Mi corazón abierto atrae cariño sincero, armonía y paz.',
    fr: 'Mon cœur ouvert attire la douceur, l’harmonie et la paix.',
    ru: 'Моё открытое сердце притягивает тепло, согласие и покой.',
  },
  swords: {
    en: 'Clear thinking and honest choices guide me smoothly forward.',
    es: 'La claridad mental y la honestidad me guían por el mejor camino.',
    fr: 'Ma clarté d’esprit et ma franchise me guident toujours juste.',
    ru: 'Ясный ум и честные решения ведут меня к верному выходу.',
  },
  pentacles: {
    en: 'My steady efforts build lasting security and abundant rewards.',
    es: 'Mi esfuerzo constante construye bienestar y estabilidad duradera.',
    fr: 'Mes efforts réguliers bâtissent une prospérité durable et sereine.',
    ru: 'Мои спокойные и верные шаги приносят прочный достаток.',
  },
}

const CATEGORY_LENS: Record<
  CategoryId,
  Record<NonKoLang, { strong: string; moderate: string; gentle: string }>
> = {
  daily: {
    en: {
      strong: 'For today, this brings bright momentum and smooth progress — lean into the opportunity.',
      moderate: 'Today flows best when you keep a calm pace and focus on what matters most.',
      gentle: 'Today asks you to slow down slightly, avoid rushing, and protect your peace.',
    },
    es: {
      strong: 'Para hoy, esta carta trae buen impulso y fluidez: aprovecha el momento.',
      moderate: 'Hoy te irá mejor si mantienes un ritmo sereno y te enfocas en lo esencial.',
      gentle: 'Hoy conviene ir sin prisa, revisar detalles y cuidar tu tranquilidad.',
    },
    fr: {
      strong: 'Aujourd’hui, un bel élan soutient vos démarches : saisissez l’occasion.',
      moderate: 'La journée sera fluide si vous gardez un rythme calme et clair.',
      gentle: 'Aujourd’hui invite à ralentir, éviter la hâte et préserver votre calme.',
    },
    ru: {
      strong: 'Сегодня день даёт отличный импульс и удачный ход дел — действуйте смело.',
      moderate: 'День пройдёт спокойно и удачно, если держать ровный темп и ясный фокус.',
      gentle: 'Сегодня лучше не спешить, беречь силы и внимательно смотреть по сторонам.',
    },
  },
  love: {
    en: {
      strong: 'In love, warmth and genuine attraction grow easily — sincere feelings are welcomed.',
      moderate: 'In romance, gentle honesty and patience help your connection deepen naturally.',
      gentle: 'In love, avoid guessing or forcing things; give feelings room and speak softly.',
    },
    es: {
      strong: 'En el amor crecen la cercanía y la atracción sincera: tus sentimientos son bien recibidos.',
      moderate: 'En lo romántico, la honestidad suave y la paciencia fortalecen el vínculo.',
      gentle: 'En el amor evita suponer o presionar; da espacio y habla con calma.',
    },
    fr: {
      strong: 'En amour, la chaleur et l’attirance sincère s’épanouissent naturellement.',
      moderate: 'Côté cœur, la franchise douce et la patience renforcent votre lien.',
      gentle: 'En amour, évitez de forcer ou d’imaginer le pire : parlez avec douceur.',
    },
    ru: {
      strong: 'В любви растут тепло, искренний интерес и взаимное притяжение.',
      moderate: 'В отношениях мягкая честность и терпение помогут стать ближе.',
      gentle: 'В любви не торопите события и не додумывайте — говорите бережно и честно.',
    },
  },
  marriage: {
    en: {
      strong: 'For marriage and family, shared trust, warmth, and lasting harmony stand out strongly.',
      moderate: 'In family life, steady respect and open everyday talk keep your home peaceful.',
      gentle: 'For family matters, listen with patience first before trying to settle everything at once.',
    },
    es: {
      strong: 'En pareja y familia destacan la confianza, la calidez y una armonía duradera.',
      moderate: 'En casa, el respeto diario y el diálogo abierto mantienen la paz.',
      gentle: 'En asuntos familiares, escucha primero con paciencia antes de decidir.',
    },
    fr: {
      strong: 'Pour le couple et la famille, la confiance, la chaleur et l’entente dominent.',
      moderate: 'Au foyer, le respect quotidien et une écoute simple maintiennent la paix.',
      gentle: 'Côté famille, écoutez calmement avant de vouloir tout régler vite.',
    },
    ru: {
      strong: 'В браке и семье на первый план выходят доверие, уют и прочное согласие.',
      moderate: 'В семейных делах уважение и спокойный разговор поддержат мир в доме.',
      gentle: 'В семейных вопросах сначала выслушайте близких без спешки и упрёков.',
    },
  },
  relationship: {
    en: {
      strong: 'With people around you, friendly energy and helpful allies open doors easily.',
      moderate: 'In relationships, clear communication and fair give-and-take keep things smooth.',
      gentle: 'With others, keep calm boundaries and avoid getting pulled into small drama.',
    },
    es: {
      strong: 'En tus relaciones sociales llega buena sintonía y apoyo sincero de personas clave.',
      moderate: 'Con los demás, hablar claro y mantener un trato justo evita malentendidos.',
      gentle: 'En lo social, cuida tus límites y aléjate de tensiones innecesarias.',
    },
    fr: {
      strong: 'Dans vos relations, une belle entente et des appuis utiles facilitent tout.',
      moderate: 'Avec votre entourage, la clarté et un échange juste assurent l’harmonie.',
      gentle: 'Dans vos liens, gardez des limites saines et restez loin des tensions.',
    },
    ru: {
      strong: 'В общении царят доброжелательность и поддержка нужных людей.',
      moderate: 'В отношениях честный диалог и взаимное уважение сохранят лёгкость.',
      gentle: 'С окружающими держите спокойные границы и не втягивайтесь в чужие споры.',
    },
  },
  money: {
    en: {
      strong: 'Financially, practical growth, smart income, or a rewarding opportunity is favored.',
      moderate: 'With money, steady planning and calm budgeting keep your finances healthy.',
      gentle: 'For finances, double-check numbers, skip impulse buys, and protect your savings.',
    },
    es: {
      strong: 'En dinero, se favorecen mejoras concretas, buenos ingresos y oportunidades sólidas.',
      moderate: 'En finanzas, un plan ordenado y un presupuesto claro te dan tranquilidad.',
      gentle: 'Con el dinero, revisa bien los números, evita compras impulsivas y cuida tu ahorro.',
    },
    fr: {
      strong: 'Côté finances, une amélioration concrète ou une belle occasion est favorisée.',
      moderate: 'Pour l’argent, une gestion calme et régulière sécurise votre budget.',
      gentle: 'En finances, vérifiez chaque chiffre, évitez les achats impulsifs et protégez votre épargne.',
    },
    ru: {
      strong: 'В финансах вероятны рост дохода, выгодный шанс или удачное решение.',
      moderate: 'В денежных делах спокойный расчёт и порядок принесут уверенность.',
      gentle: 'В финансах проверяйте цифры, избегайте импульсивных трат и берегите запас.',
    },
  },
  career: {
    en: {
      strong: 'At work, your skills stand out clearly — recognition and solid progress are well supported.',
      moderate: 'In your career, steady follow-through and clear teamwork move you reliably upward.',
      gentle: 'At work, pause to review priorities and protect your energy before taking on extra load.',
    },
    es: {
      strong: 'En el trabajo tu capacidad destaca: llegan avances sólidos y buen reconocimiento.',
      moderate: 'En tu carrera, la constancia y una buena coordinación te harán avanzar seguro.',
      gentle: 'En lo laboral, ordena prioridades y cuida tu energía antes de aceptar más carga.',
    },
    fr: {
      strong: 'Au travail, vos talents se remarquent : progrès concrets et reconnaissance suivent.',
      moderate: 'Dans votre carrière, régularité et bon esprit d’équipe vous font avancer.',
      gentle: 'Côté travail, réorganisez vos priorités avant d’accepter une charge en plus.',
    },
    ru: {
      strong: 'В работе ваши навыки заметны — вероятны признание и уверенный шаг вперёд.',
      moderate: 'В карьере стабильность и понятное сотрудничество дадут надёжный рост.',
      gentle: 'В рабочих делах проверьте приоритеты и не берите на себя лишнюю нагрузку.',
    },
  },
  business: {
    en: {
      strong: 'In business, strong demand, smart deals, and fresh growth momentum support your venture.',
      moderate: 'For business plans, focus on reliable service, clear terms, and steady cash flow.',
      gentle: 'In business, test small, verify contracts closely, and avoid unnecessary risk right now.',
    },
    es: {
      strong: 'En negocios y emprendimiento hay buen impulso, acuerdos útiles y potencial de crecimiento.',
      moderate: 'Para tu proyecto, cuida la calidad, las cuentas claras y el trato constante.',
      gentle: 'En negocios, prueba en pequeño, revisa acuerdos y evita riesgos innecesarios hoy.',
    },
    fr: {
      strong: 'En affaires, un bel élan commercial, des accords solides et la croissance sont soutenus.',
      moderate: 'Pour votre activité, misez sur la fiabilité, la clarté et un suivi régulier.',
      gentle: 'En affaires, testez prudemment, relisez vos contrats et limitez les risques.',
    },
    ru: {
      strong: 'В бизнесе открываются хороший спрос, выгодные договорённости и рост.',
      moderate: 'В своём деле опирайтесь на качество, ясные условия и стабильный расчёт.',
      gentle: 'В бизнесе тестируйте идеи аккуратно, проверяйте договоры и не рискуйте зря.',
    },
  },
  study: {
    en: {
      strong: 'For study and exams, sharp focus and strong memory reward your effort with great scores.',
      moderate: 'In learning, consistent daily review beats cramming and builds real confidence.',
      gentle: 'For study, simplify your plan, rest your mind, and lock in the core basics first.',
    },
    es: {
      strong: 'En estudios y exámenes, tu concentración y constancia te darán excelentes resultados.',
      moderate: 'Al estudiar, repasar un poco cada día te dará mucha más seguridad que correr.',
      gentle: 'Para tus estudios, simplifica el plan, descansa bien y asegura primero las bases.',
    },
    fr: {
      strong: 'Pour les études et examens, votre concentration récompense vos efforts avec succès.',
      moderate: 'Dans l’apprentissage, la régularité quotidienne bâtit une vraie confiance.',
      gentle: 'Côté études, allégez votre programme, dormez bien et consolidez les bases.',
    },
    ru: {
      strong: 'В учёбе и на экзаменах ясность ума и старание принесут высокий результат.',
      moderate: 'В обучении спокойная ежедневная система сработает лучше спешки.',
      gentle: 'В учёбе не перегружайтесь: повторите главное и обязательно выспитесь.',
    },
  },
  choice: {
    en: {
      strong: 'For your decision, the green light is bright — trust your judgment and move forward.',
      moderate: 'For this choice, weigh one key condition calmly and pick the path that feels steady.',
      gentle: 'For this choice, do not rush into an answer yet — gather facts or adjust the plan first.',
    },
    es: {
      strong: 'Para tu decisión, la luz verde es clara: confía en tu criterio y avanza.',
      moderate: 'Ante esta elección, evalúa un punto clave y elige lo que te dé mayor paz.',
      gentle: 'No te apures a decidir todavía: reúne más datos o ajusta primero las condiciones.',
    },
    fr: {
      strong: 'Pour votre choix, le feu est au vert : faites-vous confiance et avancez.',
      moderate: 'Face à cette décision, pesez un critère clé et choisissez la voie la plus sereine.',
      gentle: 'Ne décidez pas dans la hâte : vérifiez encore un détail ou ajustez le plan.',
    },
    ru: {
      strong: 'В этом выборе горит зелёный свет — доверьтесь себе и действуйте.',
      moderate: 'В этом решении спокойно взвесьте главный критерий и выберите надёжный путь.',
      gentle: 'Не спешите с окончательным ответом — уточните детали или дайте ситуации созреть.',
    },
  },
  move: {
    en: {
      strong: 'For moving or travel, a change of scenery brings fresh energy, luck, and smooth transitions.',
      moderate: 'For relocation or trips, good checklists and calm timing make the shift go smoothly.',
      gentle: 'For moving or travel, double-check bookings, contracts, and timing before committing.',
    },
    es: {
      strong: 'En mudanzas o viajes, cambiar de aire te trae energía nueva y un traslado fluido.',
      moderate: 'Para mudarte o viajar, organizar fechas y detalles hará que todo salga bien.',
      gentle: 'Antes de mudarte o viajar, revisa contratos, horarios y costos con calma.',
    },
    fr: {
      strong: 'Pour un déménagement ou un voyage, changer d’air apporte chance et fraîcheur.',
      moderate: 'Pour vos déplacements, une bonne organisation assure une transition sereine.',
      gentle: 'Avant de bouger ou voyager, vérifiez bien contrats, dates et réservations.',
    },
    ru: {
      strong: 'В переезде и поездках смена обстановки принесёт удачу и свежую энергию.',
      moderate: 'Для переезда или дороги спокойная подготовка и чёткий план обеспечат успех.',
      gentle: 'Перед переездом или поездкой внимательно проверьте сроки, билеты и договоры.',
    },
  },
  health: {
    en: {
      strong: 'For health and energy, vitality is on the rise — active, joyful habits boost you even more.',
      moderate: 'For wellbeing, steady sleep, hydration, and gentle daily movement keep you balanced.',
      gentle: 'Your body is asking for rest and kinder pacing — prioritize sleep and stress relief.',
    },
    es: {
      strong: 'En salud y energía sube tu vitalidad: mantener hábitos activos te sentará genial.',
      moderate: 'Para tu bienestar, dormir bien, hidratarte y moverte suave mantienen tu equilibrio.',
      gentle: 'Tu cuerpo pide descanso y menos presión: prioriza dormir bien y bajar el estrés.',
    },
    fr: {
      strong: 'Côté santé, votre vitalité remonte : de bonnes habitudes actives vous font du bien.',
      moderate: 'Pour votre forme, un bon sommeil, de l’eau et un rythme doux maintiennent l’équilibre.',
      gentle: 'Votre corps demande du repos et de la douceur : privilégiez le sommeil et le calme.',
    },
    ru: {
      strong: 'Для здоровья и тонуса сейчас подъём сил — полезные привычки быстро дадут эффект.',
      moderate: 'Для самочувствия лучше всего сработают сон, вода и мягкий ежедневный режим.',
      gentle: 'Организм просит бережного отдыха — выспитесь и снизьте уровень стресса.',
    },
  },
  healing: {
    en: {
      strong: 'For your inner peace, a warm sense of relief and fresh lightness fills your heart.',
      moderate: 'Emotionally, gentle self-kindness and quiet reflection restore your steady calm.',
      gentle: 'Be extra tender with yourself right now — let go of harsh pressure and breathe deeply.',
    },
    es: {
      strong: 'Para tu paz interior llega un alivio cálido y una sensación renovada de ligereza.',
      moderate: 'A nivel emocional, tratarte con amabilidad y darte calma te devolverá el equilibrio.',
      gentle: 'Sé muy amable contigo hoy: suelta la autoexigencia y respira profundo.',
    },
    fr: {
      strong: 'Pour votre paix intérieure, un vrai soulagement et une belle légèreté s’installent.',
      moderate: 'Côté cœur, la bienveillance envers vous-même et un peu de calme vous ressourcent.',
      gentle: 'Soyez particulièrement doux avec vous-même : relâchez la pression et soufflez.',
    },
    ru: {
      strong: 'Для души приходит тёплое облегчение, внутренний свет и лёгкость.',
      moderate: 'Эмоционально вам помогут бережность к себе и спокойное время в тишине.',
      gentle: 'Будьте сейчас особенно добры к себе — отпустите давление и дайте душе передышку.',
    },
  },
}

export function getCardDisplayName(card: TarotCard, lang: LangCode): string {
  if (lang === 'ko') return card.nameKo
  if (card.suit === 'major') {
    return MAJOR_CARDS_I18N[card.id]?.[lang]?.name ?? card.nameEn
  }
  return getMinorCardName(card.suit, card.number, lang)
}

export function getLocalizedSuitMeta(suit: SuitType, lang: LangCode): LocalizedSuitMeta {
  const base = SUIT_META[suit]
  if (lang === 'ko') {
    return {
      label: base.labelKo,
      elementLabel: base.elementKo,
      color: base.color,
      description: base.description,
    }
  }
  const loc = SUIT_META_LOCAL[suit][lang]
  return {
    label: loc.label,
    elementLabel: loc.elementLabel,
    color: base.color,
    description: loc.description,
  }
}

export function getLocalizedElementMeta(el: ElementType, lang: LangCode): LocalizedElementMeta {
  const base = ELEMENT_META[el]
  if (lang === 'ko') {
    return {
      label: base.labelKo,
      shortLabel: base.labelKo.split(' ')[0],
      symbol: base.symbol,
      trait: base.trait,
      color: base.color,
    }
  }
  const loc = ELEMENT_META_LOCAL[el][lang]
  return {
    label: loc.label,
    shortLabel: loc.shortLabel,
    symbol: base.symbol,
    trait: loc.trait,
    color: base.color,
  }
}

export function getLocalizedCardContent(
  card: TarotCard,
  isReversed: boolean,
  categoryId: CategoryId,
  lang: LangCode
): LocalizedCardView {
  const rawOrient = isReversed ? card.reversed : card.upright
  if (lang === 'ko') {
    return {
      name: card.nameKo,
      astrology: card.astrology,
      luckyColor: card.luckyColor,
      affirmation: card.affirmation,
      keywords: rawOrient.keywords,
      summary: rawOrient.summary,
      essence: rawOrient.essence,
      advice: rawOrient.advice,
      categoryInsight: rawOrient.categories[categoryId] ?? rawOrient.categories.daily,
    }
  }

  const score = rawOrient.energyScore
  const tier: 'strong' | 'moderate' | 'gentle' =
    score >= 72 ? 'strong' : score >= 48 ? 'moderate' : 'gentle'
  const lens = CATEGORY_LENS[categoryId][lang][tier]

  if (card.suit === 'major') {
    const m = MAJOR_CARDS_I18N[card.id]?.[lang]
    if (m) {
      const o = isReversed ? m.reversed : m.upright
      return {
        name: m.name,
        astrology: m.astrology,
        luckyColor: { name: m.luckyColor, hex: card.luckyColor.hex },
        affirmation: m.affirmation,
        keywords: o.keywords,
        summary: o.summary,
        essence: o.essence,
        advice: o.advice,
        categoryInsight: `${o.summary} ${lens}`,
      }
    }
  }

  const minorSuit = card.suit === 'major' ? 'wands' : card.suit
  const minor = MINOR_CARDS_I18N[card.id]?.[lang]
  const name = getCardDisplayName(card, lang)
  const suitDesc = SUIT_META_LOCAL[minorSuit][lang].description

  if (minor) {
    const keywords = isReversed ? minor.revKw : minor.upKw
    const summary = isReversed ? minor.revSum : minor.upSum
    const advice = isReversed ? minor.revAdv : minor.upAdv
    const essence =
      lang === 'en'
        ? `${summary} Linked to ${SUIT_META_LOCAL[minorSuit].en.label}, this highlights ${suitDesc.toLowerCase()}`
        : lang === 'es'
          ? `${summary} Como carta de ${SUIT_META_LOCAL[minorSuit].es.label}, refleja ${suitDesc.toLowerCase()}`
          : lang === 'fr'
            ? `${summary} Carte de ${SUIT_META_LOCAL[minorSuit].fr.label}, elle met en lumière : ${suitDesc.toLowerCase()}`
            : `${summary} Масть «${SUIT_META_LOCAL[minorSuit].ru.label}» подчёркивает: ${suitDesc.toLowerCase()}`

    return {
      name,
      astrology: SUIT_ASTRO_LOCAL[minorSuit][lang],
      luckyColor: { name: SUIT_COLOR_LOCAL[minorSuit][lang], hex: card.luckyColor.hex },
      affirmation: SUIT_AFFIRMATION_LOCAL[minorSuit][lang],
      keywords,
      summary,
      essence,
      advice,
      categoryInsight: `${summary} ${lens}`,
    }
  }

  return {
    name,
    astrology: SUIT_ASTRO_LOCAL[minorSuit][lang],
    luckyColor: { name: SUIT_COLOR_LOCAL[minorSuit][lang], hex: card.luckyColor.hex },
    affirmation: SUIT_AFFIRMATION_LOCAL[minorSuit][lang],
    keywords: rawOrient.keywords,
    summary: lens,
    essence: suitDesc,
    advice: lens,
    categoryInsight: lens,
  }
}
