import type { LangCode } from './lang'

type NonKoLang = Exclude<LangCode, 'ko'>
export type QuestionTranslationMap = Record<string, Record<NonKoLang, string>>

/* Localized natural titles for Part 1 (65 questions: daily, love, marriage, relationship, money, career) */
export const QUESTIONS_TEXT_PART_1: QuestionTranslationMap = {
  'daily-one-card': {
    en: 'What is my core message for today?',
    es: '¿Cuál es mi mensaje clave para hoy?',
    fr: 'Quel est mon message clé pour aujourd’hui ?',
    ru: 'Какой главный знак ждёт меня сегодня?',
  },
  'daily-luck-caution': {
    en: 'Today’s lucky point and what to watch out for',
    es: 'Mi suerte de hoy y de qué cuidarme',
    fr: 'Ma chance du jour et le point de vigilance',
    ru: 'Удача дня и чего стоит избегать сегодня',
  },
  'daily-timeflow': {
    en: 'How will my morning, afternoon, and night flow?',
    es: '¿Cómo fluirán mi mañana, tarde y noche?',
    fr: 'Comment vont se dérouler matin, midi et soir ?',
    ru: 'Как пройдут моё утро, день и вечер?',
  },
  'daily-week-flow': {
    en: 'Overall flow and best advice for this week',
    es: 'Tendencia general y consejo para esta semana',
    fr: 'Tendance globale et conseil de la semaine',
    ru: 'Общий поток и главный совет на эту неделю',
  },
  'daily-month-flow': {
    en: 'Key opportunity and challenge this month',
    es: 'Gran oportunidad y reto de este mes',
    fr: 'Opportunité majeure et défi de ce mois',
    ru: 'Главный шанс и испытание этого месяца',
  },
  'daily-month-opportunity': {
    en: 'An unexpected change coming soon and how to prepare',
    es: 'Un cambio inesperado cercano y cómo prepararme',
    fr: 'Un changement imprévu bientôt et comment m’y préparer',
    ru: 'Неожиданная перемена впереди и как к ней подготовиться',
  },
  'daily-quarter-turn': {
    en: 'Turning point and reward over the next 3 months',
    es: 'Punto de giro y logros en los próximos 3 meses',
    fr: 'Tournant et récompense dans les 3 prochains mois',
    ru: 'Поворотный момент и плоды за ближайшие 3 месяца',
  },
  'daily-year-luck': {
    en: 'Biggest blessing and trap to avoid this year',
    es: 'Mayor suerte y trampa que evitar este año',
    fr: 'Plus belle chance et piège à éviter cette année',
    ru: 'Главная удача и ловушка этого года',
  },
  'daily-year-theme': {
    en: 'My defining theme for this year',
    es: 'Mi gran tema personal de este año',
    fr: 'Le grand thème de mon année',
    ru: 'Главная тема моего года',
  },
  'daily-universe-note': {
    en: 'The message I need to hear right now',
    es: 'El mensaje que necesito escuchar ahora',
    fr: 'Le message dont j’ai besoin maintenant',
    ru: 'Слова, которые мне нужны прямо сейчас',
  },
  'daily-release-keep': {
    en: 'What to let go of and what to hold onto now',
    es: 'Qué soltar ahora y qué conservar',
    fr: 'Ce qu’il faut lâcher et ce qu’il faut garder',
    ru: 'Что пора отпустить, а что важно сохранить',
  },

  // Love
  'love-inner-mind': {
    en: 'How does that person really feel about me?',
    es: '¿Qué siente realmente esa persona por mí?',
    fr: 'Que ressent vraiment cette personne pour moi ?',
    ru: 'Что этот человек на самом деле думает обо мне?',
  },
  'love-contact-first': {
    en: 'Should I reach out or make the first move?',
    es: '¿Debería escribirle o dar el primer paso?',
    fr: 'Dois-je écrire ou faire le premier pas ?',
    ru: 'Стоит ли мне написать или сделать первый шаг?',
  },
  'love-some-progress': {
    en: 'Will this crush turn into a real relationship?',
    es: '¿Esta ilusión llegará a ser una relación real?',
    fr: 'Ce coup de cœur va-t-il devenir une vraie relation ?',
    ru: 'Перерастёт ли эта симпатия в настоящие отношения?',
  },
  'love-current-flow': {
    en: 'Our relationship warmth now and where it’s heading',
    es: 'Cómo está nuestra pareja hoy y hacia dónde va',
    fr: 'L’état actuel de notre couple et notre avenir',
    ru: 'Атмосфера в нашей паре сейчас и что ждёт дальше',
  },
  'love-partner-wish': {
    en: 'What does my partner quietly wish from me?',
    es: '¿Qué espera mi pareja de mí en silencio?',
    fr: 'Qu’attend secrètement mon partenaire de moi ?',
    ru: 'Чего мой партнёр ждёт от меня в глубине души?',
  },
  'love-boredom-spark': {
    en: 'How can we bring back the spark in our love?',
    es: '¿Cómo recuperar la chispa en nuestra relación?',
    fr: 'Comment raviver la flamme dans notre couple ?',
    ru: 'Как вернуть искренность и искру в наши отношения?',
  },
  'love-new-person': {
    en: 'Will a new love enter my life soon?',
    es: '¿Llegará un nuevo amor pronto a mi vida?',
    fr: 'Un nouvel amour va-t-il bientôt entrer dans ma vie ?',
    ru: 'Появится ли скоро новая любовь в моей жизни?',
  },
  'love-blind-date': {
    en: 'How will my upcoming date go?',
    es: '¿Cómo saldrá mi próxima cita o encuentro?',
    fr: 'Comment va se passer mon prochain rendez-vous ?',
    ru: 'Как пройдёт предстоящее свидание?',
  },
  'love-my-charm': {
    en: 'What makes me most attractive right now?',
    es: '¿Cuál es mi mayor encanto en este momento?',
    fr: 'Qu’est-ce qui fait mon plus grand charme en ce moment ?',
    ru: 'В чём сейчас моё главное обаяние?',
  },
  'love-conflict-heal': {
    en: 'How can we heal our recent conflict?',
    es: '¿Cómo resolver nuestra discusión o distancia?',
    fr: 'Comment apaiser notre conflit actuel ?',
    ru: 'Как нам уладить ссору и убрать обиды?',
  },
  'love-reunion-flow': {
    en: 'Does my ex still have feelings for me?',
    es: '¿Mi ex aún guarda sentimientos por mí?',
    fr: 'Mon ex a-t-il encore des sentiments pour moi ?',
    ru: 'Остались ли у бывшего партнёра чувства ко мне?',
  },
  'love-let-go': {
    en: 'Is it time to let go and start fresh?',
    es: '¿Es momento de soltar y empezar de nuevo?',
    fr: 'Est-il temps de tourner la page et repartir ?',
    ru: 'Пора ли отпустить прошлое и начать заново?',
  },

  // Marriage
  'marriage-will-marry': {
    en: 'Could this relationship lead to marriage?',
    es: '¿Esta relación puede llegar al matrimonio?',
    fr: 'Cette relation peut-elle mener au mariage ?',
    ru: 'Могут ли эти отношения привести к браку?',
  },
  'marriage-future-spouse': {
    en: 'What kind of life partner suits me best?',
    es: '¿Qué tipo de pareja de vida encaja mejor conmigo?',
    fr: 'Quel type de partenaire de vie me convient le mieux ?',
    ru: 'Какой спутник жизни подходит мне лучше всего?',
  },
  'marriage-prep-flow': {
    en: 'Will wedding plans and family meetings go smoothly?',
    es: '¿Saldrán bien los planes de boda y familia?',
    fr: 'Les préparatifs de mariage vont-ils bien se passer ?',
    ru: 'Гладко ли пройдут подготовка к свадьбе и знакомство семей?',
  },
  'marriage-couple-peace': {
    en: 'How can we rebuild warmth in our marriage?',
    es: '¿Cómo recuperar la calidez en el matrimonio?',
    fr: 'Comment retrouver la douceur dans notre mariage ?',
    ru: 'Как вернуть теплоту и близость в наш брак?',
  },
  'marriage-inlaws': {
    en: 'How to handle tension with parents or in-laws',
    es: 'Cómo manejar roces con padres o suegros',
    fr: 'Comment apaiser les tensions avec la belle-famille ?',
    ru: 'Как мягко уладить трения с родителями или роднёй?',
  },
  'marriage-home-blessing': {
    en: 'Good news and blessings coming to our home',
    es: 'Buenas noticias que llegan a nuestro hogar',
    fr: 'Bonnes nouvelles à venir pour notre foyer',
    ru: 'Какие радостные события ждут нашу семью?',
  },
  'marriage-baby-plan': {
    en: 'Energy around pregnancy and family plans',
    es: 'Energía para embarazo y planes de familia',
    fr: 'Énergie autour d’un projet d’enfant',
    ru: 'Поток и настрой для планов о ребёнке',
  },
  'marriage-child-mind': {
    en: 'What my child quietly feels and needs now',
    es: 'Qué siente y necesita mi hijo en este momento',
    fr: 'Ce que mon enfant ressent et attend maintenant',
    ru: 'Что чувствует мой ребёнок и какая поддержка ему нужна',
  },
  'marriage-child-path': {
    en: 'How to best support my child’s future path',
    es: 'Cómo apoyar mejor el futuro de mi hijo',
    fr: 'Comment guider au mieux l’avenir de mon enfant',
    ru: 'Как лучше поддержать учёбу и выбор ребёнка',
  },

  // Relationship
  'rel-first-impression': {
    en: 'How do coworkers and my boss see me?',
    es: '¿Cómo me ven mis jefes y compañeros?',
    fr: 'Comment mes collègues et mon chef me perçoivent-ils ?',
    ru: 'Как меня видят коллеги и руководство?',
  },
  'rel-work-colleague': {
    en: 'How to deal with a difficult coworker or boss',
    es: 'Cómo tratar a un colega o jefe difícil',
    fr: 'Comment gérer un collègue ou un chef difficile ?',
    ru: 'Как выстроить общение со сложным коллегой или боссом?',
  },
  'rel-team-harmony': {
    en: 'Teamwork flow and outcome of our project',
    es: 'Dinámica del equipo y resultado del proyecto',
    fr: 'Ambiance d’équipe et résultat du projet',
    ru: 'Сработанность команды и итог общего проекта',
  },
  'rel-friend-reconnect': {
    en: 'Can I reconnect with a distant friend?',
    es: '¿Podré volver a acercarme a ese amigo?',
    fr: 'Puis-je renouer avec un ami éloigné ?',
    ru: 'Получится ли вновь сблизиться со старым другом?',
  },
  'rel-new-community': {
    en: 'Will I meet great people in a new group?',
    es: '¿Haré buenas amistades en este nuevo grupo?',
    fr: 'Vais-je faire de belles rencontres dans ce groupe ?',
    ru: 'Появятся ли хорошие знакомые в новом кругу?',
  },
  'rel-precious-bond': {
    en: 'Who are the true people I should cherish now?',
    es: '¿Qué personas valiosas debo cuidar cerca?',
    fr: 'Quelles personnes précieuses dois-je garder près de moi ?',
    ru: 'Каких близких людей особенно важно беречь сейчас?',
  },
  'rel-distance-or-keep': {
    en: 'Should I step back from a draining relationship?',
    es: '¿Debo tomar distancia de una relación que agota?',
    fr: 'Dois-je prendre mes distances avec cette personne ?',
    ru: 'Стоит ли отдалиться от утомляющего общения?',
  },
  'rel-rumor-protect': {
    en: 'How to stay calm amid rumors or misunderstandings',
    es: 'Cómo protegerme ante rumores o malentendidos',
    fr: 'Comment me protéger face aux malentendus ?',
    ru: 'Как сохранить спокойствие среди слухов и недопонимания?',
  },
  'rel-say-no': {
    en: 'Will the relationship stay okay if I say no?',
    es: '¿Seguirá bien la relación si digo que no?',
    fr: 'La relation restera-t-elle bonne si je refuse ?',
    ru: 'Сохранятся ли хорошие отношения, если я откажу?',
  },
  'rel-noble-helper': {
    en: 'Who will bring me real help and support now?',
    es: '¿Qué tipo de aliado me ayudará ahora?',
    fr: 'Quel genre de soutien viendra m’aider maintenant ?',
    ru: 'Кто сейчас станет для меня настоящей опорой?',
  },
  'rel-trust-boost': {
    en: 'How to build stronger trust and goodwill',
    es: 'Cómo ganar más confianza y buena fama',
    fr: 'Comment renforcer la confiance autour de moi ?',
    ru: 'Как укрепить доверие и уважение окружающих?',
  },

  // Money
  'money-overall-flow': {
    en: 'My overall money flow and financial outlook',
    es: 'Mi flujo de dinero y panorama financiero',
    fr: 'Mon flux d’argent et mes perspectives financières',
    ru: 'Общий финансовый поток и прогноз по деньгам',
  },
  'money-saving-goal': {
    en: 'Will I reach my savings goal this year?',
    es: '¿Lograré cumplir mi meta de ahorro este año?',
    fr: 'Vais-je atteindre mon objectif d’épargne cette année ?',
    ru: 'Удастся ли накопить нужную сумму в этом году?',
  },
  'money-windfall': {
    en: 'Is unexpected income or a lucky bonus coming?',
    es: '¿Llegará algún ingreso extra o golpe de suerte?',
    fr: 'Une rentrée d’argent imprévue arrive-t-elle ?',
    ru: 'Ждёт ли меня неожиданный доход или премия?',
  },
  'money-invest-buy': {
    en: 'Is now a good time for the investment I’m eyeing?',
    es: '¿Es buen momento para la inversión que miro?',
    fr: 'Est-ce le bon moment pour cet investissement ?',
    ru: 'Подходит ли сейчас момент для задуманного вложения?',
  },
  'money-hold-or-sell': {
    en: 'Keep holding (A) vs sell and exit now (B)',
    es: 'Seguir manteniendo (A) vs vender ahora (B)',
    fr: 'Garder le placement (A) ou vendre maintenant (B) ?',
    ru: 'Продолжать держать (A) или продать сейчас (B)?',
  },
  'money-asset-style': {
    en: 'What steady wealth-building style fits me best?',
    es: '¿Qué forma de hacer crecer mi dinero va conmigo?',
    fr: 'Quelle façon stable de faire grandir mon argent me convient ?',
    ru: 'Какой способ приумножения денег подходит мне лучше?',
  },
  'money-big-purchase': {
    en: 'Should I go ahead with this big purchase?',
    es: '¿Debería hacer esa compra importante ahora?',
    fr: 'Dois-je faire cet achat important maintenant ?',
    ru: 'Стоит ли сейчас совершать эту крупную покупку?',
  },
  'money-debt-relief': {
    en: 'How to lighten loans and financial pressure',
    es: 'Cómo aliviar deudas y presión económica',
    fr: 'Comment alléger mes dettes et mon budget ?',
    ru: 'Как снизить кредитную и финансовую нагрузку?',
  },
  'money-leak-check': {
    en: 'Hidden reason my money keeps slipping away',
    es: 'Motivo oculto por el que se me escapa el dinero',
    fr: 'Pourquoi mon argent file-t-il si vite ?',
    ru: 'Скрытая причина, почему деньги утекают',
  },
  'money-side-income': {
    en: 'Could my side-hustle idea earn real income?',
    es: '¿Mi idea de ingreso extra puede dar dinero?',
    fr: 'Mon idée d’activité annexe peut-elle être rentable ?',
    ru: 'Сможет ли моя идея подработки приносить доход?',
  },
  'money-settlement': {
    en: 'Will pending payments or money deals settle cleanly?',
    es: '¿Se resolverán bien los pagos pendientes?',
    fr: 'Les paiements en attente vont-ils se régler ?',
    ru: 'Разрешатся ли благополучно денежные расчёты?',
  },

  // Career
  'career-interview-pass': {
    en: 'Will I pass this job application or interview?',
    es: '¿Pasaré esta entrevista o proceso de selección?',
    fr: 'Vais-je réussir cet entretien d’embauche ?',
    ru: 'Пройду ли я собеседование на желаемую позицию?',
  },
  'career-interview-tip': {
    en: 'How to highlight my strengths in an interview',
    es: 'Cómo mostrar mejor mis puntos fuertes en la entrevista',
    fr: 'Comment mettre en valeur mes atouts en entretien ?',
    ru: 'Как лучше раскрыть свои сильные стороны на собеседовании?',
  },
  'career-job-timing': {
    en: 'When will my job hunt open into an offer?',
    es: '¿Cuándo se abrirá una buena oferta de empleo?',
    fr: 'Quand une belle offre d’emploi va-t-elle arriver ?',
    ru: 'Когда откроется удачный период для трудоустройства?',
  },
  'career-job-change': {
    en: 'How will things go if I look for a new job now?',
    es: '¿Qué pasará si busco cambiar de trabajo ahora?',
    fr: 'Que se passera-t-il si je change de poste maintenant ?',
    ru: 'Как сложится ситуация, если начать поиск новой работы?',
  },
  'career-stay-or-leave': {
    en: 'Stay at my current job (A) vs move on (B)',
    es: 'Quedarme en mi empleo (A) vs cambiar (B)',
    fr: 'Rester à mon poste (A) ou partir ailleurs (B) ?',
    ru: 'Остаться на текущей работе (A) или уйти (B)?',
  },
  'career-resign-gap': {
    en: 'Will I be okay taking a break after resigning?',
    es: '¿Estaré bien si renuncio y tomo una pausa?',
    fr: 'Puis-je quitter mon poste et faire une pause ?',
    ru: 'Удастся ли спокойно пройти паузу после увольнения?',
  },
  'career-promotion': {
    en: 'Outlook for my upcoming review or promotion',
    es: 'Panorama para mi evaluación o ascenso',
    fr: 'Perspectives pour mon évaluation ou ma promotion',
    ru: 'Перспективы оценки работы и повышения',
  },
  'career-salary-nego': {
    en: 'Best strategy to negotiate a better salary',
    es: 'Mejor estrategia para negociar un aumento',
    fr: 'Meilleure stratégie pour négocier mon salaire',
    ru: 'Лучшая тактика для переговоров о зарплате',
  },
  'career-presence': {
    en: 'How to grow my standing and trust at work',
    es: 'Cómo fortalecer mi posición en el trabajo',
    fr: 'Comment renforcer ma place dans l’entreprise ?',
    ru: 'Как укрепить свой авторитет и влияние на работе?',
  },
  'career-true-fit': {
    en: 'What career direction truly matches my talent?',
    es: '¿Qué camino laboral encaja mejor con mi talento?',
    fr: 'Quelle voie professionnelle correspond à mon talent ?',
    ru: 'Какое направление работы лучше раскрывает мой талант?',
  },
  'career-stay-field': {
    en: 'Should I stay in my current field long term?',
    es: '¿Me conviene seguir en mi profesión actual?',
    fr: 'Dois-je rester durablement dans ce métier ?',
    ru: 'Стоит ли оставаться в текущей профессии надолго?',
  },
  'career-future-skill': {
    en: 'Key skill that will grow my career over 3 years',
    es: 'Habilidad clave para crecer en los próximos 3 años',
    fr: 'Compétence clé à développer pour les 3 prochaines années',
    ru: 'Ключевой навык, который усилит меня за 3 года',
  },
}
