import type { CategoryId, PositionRole } from '../types/tarot'
import type { LangCode } from './lang'

type NonKoLang = Exclude<LangCode, 'ko'>

export interface LocalizedCatMeta {
  title: string
  shortTitle: string
  shortTag: string
  subtitle: string
}

export const CATEGORIES_I18N: Record<CategoryId, Record<NonKoLang, LocalizedCatMeta>> = {
  daily: {
    en: { title: 'Daily & Period Flow', shortTitle: 'Daily Flow', shortTag: 'Today · Week · Year', subtitle: 'Daily vibe, weekly and yearly rhythm' },
    es: { title: 'Día y Periodo', shortTitle: 'Día y Ciclo', shortTag: 'Hoy · Semana · Año', subtitle: 'Energía de hoy, semana y año' },
    fr: { title: 'Jour et Période', shortTitle: 'Jour & Cycle', shortTag: 'Jour · Semaine · An', subtitle: 'Énergie du jour, de la semaine et de l’année' },
    ru: { title: 'День и Период', shortTitle: 'День и Год', shortTag: 'День · Неделя · Год', subtitle: 'Поток дня, недели, месяца и года' },
  },
  love: {
    en: { title: 'Love & Romance', shortTitle: 'Love', shortTag: 'Crush · Partner · Ex', subtitle: 'Their feelings, dating, new love and reunion' },
    es: { title: 'Amor y Pareja', shortTitle: 'Amor', shortTag: 'Crush · Pareja · Ex', subtitle: 'Sentimientos, citas, nuevo amor y regreso' },
    fr: { title: 'Amour et Couple', shortTitle: 'Amour', shortTag: 'Crush · Couple · Ex', subtitle: 'Sentiments, rencontres, couple et retour' },
    ru: { title: 'Любовь и Романтика', shortTitle: 'Любовь', shortTag: 'Чувства · Пара · Бывш.', subtitle: 'Мысли партнёра, новые встречи и возврат' },
  },
  marriage: {
    en: { title: 'Marriage & Family', shortTitle: 'Family', shortTag: 'Spouse · Home · Kids', subtitle: 'Marriage match, family peace and parenting' },
    es: { title: 'Matrimonio y Familia', shortTitle: 'Familia', shortTag: 'Boda · Hogar · Hijos', subtitle: 'Matrimonio, armonía familiar e hijos' },
    fr: { title: 'Mariage et Famille', shortTitle: 'Famille', shortTag: 'Union · Foyer · Enfants', subtitle: 'Mariage, paix familiale et parentalité' },
    ru: { title: 'Брак и Семья', shortTitle: 'Семья', shortTag: 'Брак · Дом · Дети', subtitle: 'Союз, гармония в доме и воспитание' },
  },
  relationship: {
    en: { title: 'People & Social', shortTitle: 'People', shortTag: 'Work · Friends · Trust', subtitle: 'Coworkers, friends, boundaries and allies' },
    es: { title: 'Relaciones Sociales', shortTitle: 'Personas', shortTag: 'Trabajo · Amigos', subtitle: 'Compañeros, amigos, límites y apoyo' },
    fr: { title: 'Relations Sociales', shortTitle: 'Relations', shortTag: 'Travail · Amis', subtitle: 'Collègues, amis, limites et alliés' },
    ru: { title: 'Общение и Люди', shortTitle: 'Отношения', shortTag: 'Коллеги · Друзья', subtitle: 'Коллектив, дружба, границы и союзники' },
  },
  money: {
    en: { title: 'Money & Wealth', shortTitle: 'Money', shortTag: 'Income · Invest · Spend', subtitle: 'Cash flow, investing, spending and luck' },
    es: { title: 'Dinero y Finanzas', shortTitle: 'Dinero', shortTag: 'Ingresos · Inversión', subtitle: 'Flujo de dinero, inversión y gastos' },
    fr: { title: 'Argent et Finances', shortTitle: 'Argent', shortTag: 'Revenus · Placement', subtitle: 'Flux financier, épargne et dépenses' },
    ru: { title: 'Деньги и Финансы', shortTitle: 'Финансы', shortTag: 'Доход · Вложения', subtitle: 'Поток денег, инвестиции и траты' },
  },
  career: {
    en: { title: 'Job & Career', shortTitle: 'Career', shortTag: 'Hiring · Switch · Raise', subtitle: 'Interviews, job change, promotion and path' },
    es: { title: 'Trabajo y Carrera', shortTitle: 'Trabajo', shortTag: 'Empleo · Cambio · Ascenso', subtitle: 'Entrevistas, cambio laboral y ascenso' },
    fr: { title: 'Travail et Carrière', shortTitle: 'Carrière', shortTag: 'Emploi · Évolution', subtitle: 'Entretien, reconversion et promotion' },
    ru: { title: 'Работа и Карьера', shortTitle: 'Карьера', shortTag: 'Поиск · Смена · Рост', subtitle: 'Собеседование, смена работы и повышение' },
  },
  business: {
    en: { title: 'Business & Freelance', shortTitle: 'Business', shortTag: 'Startup · Sales · Deal', subtitle: 'Launching, sales growth, partners and deals' },
    es: { title: 'Negocios y Freelance', shortTitle: 'Negocios', shortTag: 'Inicio · Ventas · Socio', subtitle: 'Emprender, ventas, socios y contratos' },
    fr: { title: 'Business et Projet', shortTitle: 'Business', shortTag: 'Création · Ventes', subtitle: 'Lancement, ventes, associés et contrats' },
    ru: { title: 'Бизнес и Фриланс', shortTitle: 'Бизнес', shortTag: 'Старт · Продажи', subtitle: 'Своё дело, клиенты, партнёрство и сделки' },
  },
  study: {
    en: { title: 'Study & Exams', shortTitle: 'Study', shortTag: 'Exams · Focus · Major', subtitle: 'Test results, focus, study habits and school' },
    es: { title: 'Estudios y Exámenes', shortTitle: 'Estudios', shortTag: 'Examen · Enfoque', subtitle: 'Aprobar exámenes, método y carrera' },
    fr: { title: 'Études et Examens', shortTitle: 'Études', shortTag: 'Examen · Méthode', subtitle: 'Réussite aux examens, méthode et choix' },
    ru: { title: 'Учёба и Экзамены', shortTitle: 'Учёба', shortTag: 'Экзамен · Фокус', subtitle: 'Сдача экзаменов, концентрация и выбор вуза' },
  },
  choice: {
    en: { title: 'Choices & Yes/No', shortTitle: 'Yes / No', shortTag: 'A vs B · Timing', subtitle: 'Clear Yes/No, A vs B and right timing' },
    es: { title: 'Decisiones y Sí/No', shortTitle: 'Sí / No', shortTag: 'A o B · Momento', subtitle: 'Sí o No claro, A vs B y buen momento' },
    fr: { title: 'Choix et Oui/Non', shortTitle: 'Oui / Non', shortTag: 'A ou B · Timing', subtitle: 'Oui/Non clair, choix A ou B et bon moment' },
    ru: { title: 'Выбор и Да/Нет', shortTitle: 'Да / Нет', shortTag: 'A или B · Момент', subtitle: 'Чёткое Да/Нет, выбор A/B и верный момент' },
  },
  move: {
    en: { title: 'Moving & Travel', shortTitle: 'Travel', shortTag: 'Home · Trip · Abroad', subtitle: 'New home, trips, moving abroad and change' },
    es: { title: 'Mudanza y Viajes', shortTitle: 'Viajes', shortTag: 'Casa · Viaje · Exterior', subtitle: 'Casa nueva, viajes y cambios de lugar' },
    fr: { title: 'Maison et Voyages', shortTitle: 'Voyages', shortTag: 'Maison · Voyage', subtitle: 'Déménagement, voyages et vie à l’étranger' },
    ru: { title: 'Переезд и Поездки', shortTitle: 'Поездки', shortTag: 'Жильё · Путешествие', subtitle: 'Новый дом, поездки и смена обстановки' },
  },
  health: {
    en: { title: 'Health & Habits', shortTitle: 'Health', shortTag: 'Energy · Sleep · Routine', subtitle: 'Body signals, rest, burnout and fitness' },
    es: { title: 'Salud y Hábitos', shortTitle: 'Salud', shortTag: 'Energía · Sueño · Rutina', subtitle: 'Bienestar, descanso, estrés y ejercicio' },
    fr: { title: 'Santé et Habitudes', shortTitle: 'Santé', shortTag: 'Énergie · Sommeil', subtitle: 'Vitalité, repos, stress et forme' },
    ru: { title: 'Здоровье и Привычки', shortTitle: 'Здоровье', shortTag: 'Силы · Сон · Режим', subtitle: 'Самочувствие, отдых, выгорание и спорт' },
  },
  healing: {
    en: { title: 'Mind & Healing', shortTitle: 'Healing', shortTag: 'Calm · Worth · Growth', subtitle: 'Comfort, self-worth, peace and potential' },
    es: { title: 'Mente y Sanación', shortTitle: 'Sanación', shortTag: 'Calma · Autoestima', subtitle: 'Consuelo, autoestima y crecimiento interior' },
    fr: { title: 'Esprit et Bien-être', shortTitle: 'Bien-être', shortTag: 'Calme · Confiance', subtitle: 'Apaisement, estime de soi et potentiel' },
    ru: { title: 'Душа и Гармония', shortTitle: 'Гармония', shortTag: 'Покой · Самооценка', subtitle: 'Поддержка, уверенность и внутренний рост' },
  },
}

export const SUBCATEGORIES_I18N: Record<string, Record<NonKoLang, { title: string; description: string }>> = {
  'daily-today': {
    en: { title: 'Today’s Flow', description: 'How to make the most of today' },
    es: { title: 'Energía de hoy', description: 'Cómo aprovechar mejor este día' },
    fr: { title: 'Flux du jour', description: 'Comment bien vivre cette journée' },
    ru: { title: 'Поток дня', description: 'Как прожить этот день лучше всего' },
  },
  'daily-period': {
    en: { title: 'This Week & Month', description: 'Near-term rhythm and upcoming shifts' },
    es: { title: 'Esta semana y mes', description: 'Tendencias y cambios cercanos' },
    fr: { title: 'Semaine et mois', description: 'Tendance des prochaines semaines' },
    ru: { title: 'Неделя и месяц', description: 'Ближайшие тенденции и перемены' },
  },
  'daily-year': {
    en: { title: 'Next Season & Year', description: 'Big-picture flow and yearly theme' },
    es: { title: 'Trimestre y año', description: 'Visión amplia de los próximos meses' },
    fr: { title: 'Trimestre et année', description: 'Grandes lignes des mois à venir' },
    ru: { title: 'Сезон и год', description: 'Крупный взгляд на ближайший год' },
  },
  'daily-message': {
    en: { title: 'Intuitive Message', description: 'A quiet sign for right now' },
    es: { title: 'Mensaje del momento', description: 'Una señal clara para ahora mismo' },
    fr: { title: 'Message intuitif', description: 'Un signe simple pour l’instant présent' },
    ru: { title: 'Послание момента', description: 'Ясная подсказка именно на сейчас' },
  },
  'love-feelings': {
    en: { title: 'Crush & True Feelings', description: 'Reading what they quietly feel' },
    es: { title: 'Crush y sentimientos', description: 'Lo que esa persona siente en silencio' },
    fr: { title: 'Crush et sentiments', description: 'Ce que cette personne ressent vraiment' },
    ru: { title: 'Симпатия и мысли', description: 'Что человек чувствует на самом деле' },
  },
  'love-couple': {
    en: { title: 'Current Relationship', description: 'Checking your bond and warmth' },
    es: { title: 'Pareja actual', description: 'Estado de su vínculo y futuro cercano' },
    fr: { title: 'Couple actuel', description: 'État de votre lien et suite à venir' },
    ru: { title: 'Текущие отношения', description: 'Теплота в паре и дальнейший путь' },
  },
  'love-new': {
    en: { title: 'New Love & Dates', description: 'Upcoming romance and your charm' },
    es: { title: 'Nuevo amor y citas', description: 'Nuevos encuentros y tu encanto' },
    fr: { title: 'Nouvelles rencontres', description: 'Prochain amour et votre charme' },
    ru: { title: 'Новые знакомства', description: 'Скорая встреча и ваше обаяние' },
  },
  'love-reunion': {
    en: { title: 'Conflict, Breakup & Ex', description: 'Healing tension, reunion or moving on' },
    es: { title: 'Conflictos y ex', description: 'Sanar dudas, regreso o nuevo inicio' },
    fr: { title: 'Conflits et retour', description: 'Apaiser une crise, ex ou renouveau' },
    ru: { title: 'Ссоры и бывшие', description: 'Примирение, возврат или новый старт' },
  },
  'marriage-partner': {
    en: { title: 'Marriage & Future Spouse', description: 'Long-term commitment and wedding flow' },
    es: { title: 'Matrimonio y futuro', description: 'Compromiso serio y planes de boda' },
    fr: { title: 'Mariage et union', description: 'Engagement durable et préparatifs' },
    ru: { title: 'Брак и спутник жизни', description: 'Серьёзный союз и подготовка к свадьбе' },
  },
  'marriage-family': {
    en: { title: 'Spouse & Family Peace', description: 'Warmth at home and resolving friction' },
    es: { title: 'Armonía familiar', description: 'Paz en casa y trato con la familia' },
    fr: { title: 'Paix du foyer', description: 'Harmonie du couple et de la famille' },
    ru: { title: 'Мир в семье', description: 'Согласие в паре и с родными' },
  },
  'marriage-parenting': {
    en: { title: 'Pregnancy & Parenting', description: 'Family plans and supporting your child' },
    es: { title: 'Embarazo e hijos', description: 'Planes de familia y guía para hijos' },
    fr: { title: 'Enfants et famille', description: 'Projet de famille et écoute des enfants' },
    ru: { title: 'Дети и воспитание', description: 'Планы на семью и поддержка ребёнка' },
  },
  'rel-work': {
    en: { title: 'Coworkers & Boss', description: 'Navigating workplace dynamics smoothly' },
    es: { title: 'Jefes y colegas', description: 'Cómo llevarte bien en el trabajo' },
    fr: { title: 'Collègues et chef', description: 'Gérer les liens au travail avec calme' },
    ru: { title: 'Коллеги и руководство', description: 'Здоровое общение в коллективе' },
  },
  'rel-friends': {
    en: { title: 'Friends & Groups', description: 'Reconnecting and meeting good people' },
    es: { title: 'Amigos y grupos', description: 'Retomar lazos y conocer buena gente' },
    fr: { title: 'Amis et cercles', description: 'Retrouver un ami ou un bon groupe' },
    ru: { title: 'Друзья и круги', description: 'Восстановление дружбы и новые люди' },
  },
  'rel-boundary': {
    en: { title: 'Conflict & Boundaries', description: 'Protecting your energy wisely' },
    es: { title: 'Límites y conflictos', description: 'Cuidar tu energía en lazos difíciles' },
    fr: { title: 'Limites et conflits', description: 'Protéger votre énergie avec calme' },
    ru: { title: 'Границы и дистанция', description: 'Как беречь силы в сложном общении' },
  },
  'rel-helper': {
    en: { title: 'Allies & Reputation', description: 'Helpful supporters and growing trust' },
    es: { title: 'Aliados y prestigio', description: 'Quién te ayuda y cómo ganar confianza' },
    fr: { title: 'Alliés et confiance', description: 'Les bons soutiens autour de vous' },
    ru: { title: 'Помощники и доверие', description: 'Кто поддержит и как укрепить авторитет' },
  },
  'money-flow': {
    en: { title: 'Overall Money Flow', description: 'Income, savings and lucky gains' },
    es: { title: 'Flujo económico', description: 'Ingresos, ahorro y golpes de suerte' },
    fr: { title: 'Flux financier', description: 'Revenus, épargne et bonnes surprises' },
    ru: { title: 'Общий денежный поток', description: 'Доходы, накопления и удача' },
  },
  'money-invest': {
    en: { title: 'Stocks, Crypto & Property', description: 'Weighing gains and risks calmly' },
    es: { title: 'Inversiones y bienes', description: 'Evaluar riesgo y beneficio con calma' },
    fr: { title: 'Placements et biens', description: 'Peser les gains et les risques' },
    ru: { title: 'Инвестиции и активы', description: 'Спокойная оценка выгоды и рисков' },
  },
  'money-spend': {
    en: { title: 'Spending & Debt', description: 'Smart purchases and easing pressure' },
    es: { title: 'Gastos y deudas', description: 'Compras sabias y alivio financiero' },
    fr: { title: 'Dépenses et dettes', description: 'Achats réfléchis et budget serein' },
    ru: { title: 'Траты и кредиты', description: 'Разумные покупки и снижение нагрузки' },
  },
  'money-extra': {
    en: { title: 'Side Income & Deals', description: 'Extra earnings and settling payments' },
    es: { title: 'Ingresos extra y pagos', description: 'Proyectos extra y cobros pendientes' },
    fr: { title: 'Revenus extra et accords', description: 'Activité annexe et règlements' },
    ru: { title: 'Подработка и расчёты', description: 'Дополнительный доход и возврат долгов' },
  },
  'career-hire': {
    en: { title: 'Job Hunt & Interviews', description: 'Landing the role and shining bright' },
    es: { title: 'Empleo y entrevistas', description: 'Destacar y lograr la contratación' },
    fr: { title: 'Emploi et entretiens', description: 'Réussir vos entretiens et décrocher le poste' },
    ru: { title: 'Поиск работы и найм', description: 'Успешное собеседование и оффер' },
  },
  'career-change': {
    en: { title: 'Job Switch & Resigning', description: 'Knowing when to stay or move on' },
    es: { title: 'Cambio o renuncia', description: 'Saber cuándo quedarse o dar el salto' },
    fr: { title: 'Reconversion et départ', description: 'Choisir le bon moment pour bouger' },
    ru: { title: 'Смена работы и уход', description: 'Остаться или сделать шаг вперёд' },
  },
  'career-eval': {
    en: { title: 'Promotion & Salary', description: 'Recognition, raise and influence' },
    es: { title: 'Ascenso y salario', description: 'Reconocimiento y mejor sueldo' },
    fr: { title: 'Promotion et salaire', description: 'Reconnaissance et négociation' },
    ru: { title: 'Повышение и зарплата', description: 'Оценка труда и переговоры о доходе' },
  },
  'career-direction': {
    en: { title: 'Calling & Career Path', description: 'Finding work that truly fits you' },
    es: { title: 'Vocación y rumbo', description: 'Encontrar tu camino profesional' },
    fr: { title: 'Vocation et cap', description: 'Trouver une voie qui vous correspond' },
    ru: { title: 'Призвание и путь', description: 'Дело, в котором раскроется ваш талант' },
  },
  'biz-startup': {
    en: { title: 'Launching & Ideas', description: 'Testing your business idea clearly' },
    es: { title: 'Emprender e ideas', description: 'Validar tu idea antes de lanzar' },
    fr: { title: 'Lancement et idée', description: 'Vérifier le potentiel de votre projet' },
    ru: { title: 'Запуск и идея', description: 'Проверка идеи перед стартом' },
  },
  'biz-sales': {
    en: { title: 'Sales & Marketing', description: 'Attracting clients and boosting revenue' },
    es: { title: 'Ventas y clientes', description: 'Impulsar ingresos y atraer clientes' },
    fr: { title: 'Ventes et clients', description: 'Relancer les ventes et la visibilité' },
    ru: { title: 'Продажи и клиенты', description: 'Рост выручки и приток заказов' },
  },
  'biz-partner': {
    en: { title: 'Partners & Growth', description: 'Deals, co-founders and expansion' },
    es: { title: 'Socios y expansión', description: 'Alianzas, contratos y crecimiento' },
    fr: { title: 'Associés et croissance', description: 'Contrats, partenariats et expansion' },
    ru: { title: 'Партнёры и масштаб', description: 'Сделки, партнёрство и расширение' },
  },
  'study-exam': {
    en: { title: 'Exams & Certifications', description: 'Passing scores and exam mindset' },
    es: { title: 'Exámenes y títulos', description: 'Aprobar y rendir al máximo' },
    fr: { title: 'Examens et diplômes', description: 'Réussir l’épreuve avec sérénité' },
    ru: { title: 'Экзамены и тесты', description: 'Успешная сдача и настрой в день экзамена' },
  },
  'study-method': {
    en: { title: 'Study Habits & Slump', description: 'Regaining focus and effective flow' },
    es: { title: 'Método y bloqueo', description: 'Recuperar foco y buen ritmo' },
    fr: { title: 'Méthode et blocage', description: 'Retrouver concentration et rythme' },
    ru: { title: 'Метод и спад', description: 'Возвращение фокуса и ритма учёбы' },
  },
  'study-major': {
    en: { title: 'School, Major & Contests', description: 'Choosing programs and presenting work' },
    es: { title: 'Carrera y proyectos', description: 'Elegir estudios, becas o concursos' },
    fr: { title: 'Orientation et concours', description: 'Choisir une filière ou un concours' },
    ru: { title: 'Вуз, профиль и конкурсы', description: 'Выбор направления и защита проектов' },
  },
  'choice-yesno': {
    en: { title: 'Clear Yes / No', description: 'Direct guidance for your decision' },
    es: { title: 'Sí o No directo', description: 'Orientación clara para decidir' },
    fr: { title: 'Oui ou Non clair', description: 'Une réponse directe pour trancher' },
    ru: { title: 'Чёткое Да / Нет', description: 'Прямой ответ на важный вопрос' },
  },
  'choice-ab': {
    en: { title: 'Option A vs Option B', description: 'Comparing two paths side by side' },
    es: { title: 'Opción A o B', description: 'Comparar dos caminos frente a frente' },
    fr: { title: 'Option A ou B', description: 'Comparer deux voies côte à côte' },
    ru: { title: 'Выбор A или B', description: 'Сравнение двух вариантов пути' },
  },
  'choice-timing': {
    en: { title: 'Timing & Hidden Factors', description: 'When to act and what to check first' },
    es: { title: 'Momento y claves', description: 'Cuándo actuar y qué factor falta ver' },
    fr: { title: 'Bon moment et clés', description: 'Quand agir et quoi vérifier d’abord' },
    ru: { title: 'Момент и скрытые факторы', description: 'Когда действовать и что учесть' },
  },
  'choice-life': {
    en: { title: 'Major Crossroads', description: 'Stepping boldly into a new chapter' },
    es: { title: 'Grandes cambios', description: 'Cruzar hacia una nueva etapa' },
    fr: { title: 'Grands tournants', description: 'Ouvrir un nouveau chapitre de vie' },
    ru: { title: 'Поворот жизни', description: 'Смелый шаг на важной развилке' },
  },
  'move-house': {
    en: { title: 'Moving & New Home', description: 'Checking contracts and home energy' },
    es: { title: 'Casa y mudanza', description: 'Energía del hogar y contratos' },
    fr: { title: 'Logement et déménagement', description: 'Énergie du lieu et signature' },
    ru: { title: 'Жильё и переезд', description: 'Энергетика дома и договор' },
  },
  'move-travel': {
    en: { title: 'Trips & Getaways', description: 'Travel mood, luck and smooth plans' },
    es: { title: 'Viajes y escapadas', description: 'Ambiente del viaje y consejos útiles' },
    fr: { title: 'Voyages et séjours', description: 'Ambiance du voyage et conseils' },
    ru: { title: 'Путешествия и отдых', description: 'Настрой поездки и полезные советы' },
  },
  'move-abroad': {
    en: { title: 'Living Abroad & Change', description: 'Settling into a brand-new place' },
    es: { title: 'Vivir fuera y cambios', description: 'Adaptarte a un nuevo entorno' },
    fr: { title: 'Étranger et renouveau', description: 'S’installer dans un nouveau décor' },
    ru: { title: 'Переезд в другую страну', description: 'Адаптация и новые возможности' },
  },
  'health-body': {
    en: { title: 'Body & Energy Signals', description: 'Listening kindly to your vitality' },
    es: { title: 'Cuerpo y vitalidad', description: 'Escuchar las señales de tu energía' },
    fr: { title: 'Corps et vitalité', description: 'Écouter les signaux de votre énergie' },
    ru: { title: 'Тело и тонус', description: 'Сигналы организма и запас сил' },
  },
  'health-rest': {
    en: { title: 'Sleep, Stress & Burnout', description: 'Calming tension and deep rest' },
    es: { title: 'Sueño y agotamiento', description: 'Soltar el estrés y descansar mejor' },
    fr: { title: 'Sommeil et fatigue', description: 'Relâcher la pression et récupérer' },
    ru: { title: 'Сон, стресс и отдых', description: 'Выход из выгорания и покой' },
  },
  'health-habit': {
    en: { title: 'Fitness, Diet & Routine', description: 'Building healthy habits that last' },
    es: { title: 'Ejercicio y rutina', description: 'Crear hábitos sanos y constantes' },
    fr: { title: 'Sport et routine', description: 'Installer des habitudes durables' },
    ru: { title: 'Спорт, диета и режим', description: 'Здоровые привычки без срывов' },
  },
  'healing-mind': {
    en: { title: 'Looking Inside Today', description: 'Gentle comfort for heavy feelings' },
    es: { title: 'Mirar hacia adentro', description: 'Consuelo suave para tus emociones' },
    fr: { title: 'Écouter son cœur', description: 'Douceur pour les émotions lourdes' },
    ru: { title: 'Заглянуть в себя', description: 'Тёплая поддержка для души' },
  },
  'healing-selfworth': {
    en: { title: 'Self-Worth & Healing', description: 'Releasing guilt and rebuilding pride' },
    es: { title: 'Autoestima y sanación', description: 'Soltar heridas y recuperar confianza' },
    fr: { title: 'Estime et guérison', description: 'Apaiser le passé et reprendre confiance' },
    ru: { title: 'Самооценка и исцеление', description: 'Освобождение от обид и опора на себя' },
  },
  'healing-growth': {
    en: { title: 'Potential & Self-Growth', description: 'Discovering your hidden strengths' },
    es: { title: 'Potencial y crecimiento', description: 'Despertar tus talentos ocultos' },
    fr: { title: 'Potentiel et essor', description: 'Révéler vos forces intérieures' },
    ru: { title: 'Потенциал и рост', description: 'Раскрытие скрытых талантов' },
  },
}

export const ROLE_LABELS_I18N: Record<
  PositionRole,
  Record<NonKoLang, { label: string; shortLabel: string; description: string }>
> = {
  overview: {
    en: { label: 'Core Energy', shortLabel: 'Core', description: 'Main theme guiding this question' },
    es: { label: 'Energía central', shortLabel: 'Clave', description: 'Tema principal de tu consulta' },
    fr: { label: 'Énergie clé', shortLabel: 'Clé', description: 'Tendance centrale de votre question' },
    ru: { label: 'Главная энергия', shortLabel: 'Суть', description: 'Основной поток вашего вопроса' },
  },
  past: {
    en: { label: 'Root & Past', shortLabel: 'Past', description: 'What led to this situation' },
    es: { label: 'Origen y pasado', shortLabel: 'Pasado', description: 'Lo que trajo esta situación' },
    fr: { label: 'Passé et origine', shortLabel: 'Passé', description: 'Ce qui a mené à ce moment' },
    ru: { label: 'Прошлое и причина', shortLabel: 'Причина', description: 'Что привело к текущей ситуации' },
  },
  present: {
    en: { label: 'Present Flow', shortLabel: 'Now', description: 'Where things stand right now' },
    es: { label: 'Momento actual', shortLabel: 'Ahora', description: 'Cómo están las cosas hoy' },
    fr: { label: 'Situation actuelle', shortLabel: 'Présent', description: 'Où vous en êtes aujourd’hui' },
    ru: { label: 'Текущий момент', shortLabel: 'Сейчас', description: 'Что происходит в данный момент' },
  },
  future: {
    en: { label: 'Upcoming Flow', shortLabel: 'Next', description: 'What is unfolding ahead' },
    es: { label: 'Lo que viene', shortLabel: 'Futuro', description: 'Hacia dónde avanza el camino' },
    fr: { label: 'À venir', shortLabel: 'Suite', description: 'Ce qui se dessine bientôt' },
    ru: { label: 'Ближайшее будущее', shortLabel: 'Далее', description: 'Как будут развиваться события' },
  },
  advice: {
    en: { label: 'Key Advice', shortLabel: 'Advice', description: 'Wisest attitude or next step' },
    es: { label: 'Consejo clave', shortLabel: 'Consejo', description: 'Mejor paso o actitud ahora' },
    fr: { label: 'Conseil clé', shortLabel: 'Conseil', description: 'La meilleure attitude à adopter' },
    ru: { label: 'Главный совет', shortLabel: 'Совет', description: 'Мудрое действие или настрой' },
  },
  obstacle: {
    en: { label: 'Watch Out / Block', shortLabel: 'Caution', description: 'Friction or risk to mind' },
    es: { label: 'Obstáculo / Cuidado', shortLabel: 'Cuidado', description: 'Riesgo o freno a vigilar' },
    fr: { label: 'Frein / Prudence', shortLabel: 'Prudence', description: 'Point de vigilance à anticiper' },
    ru: { label: 'Преграда и риск', shortLabel: 'Риск', description: 'На что обратить внимание' },
  },
  luck: {
    en: { label: 'Lucky Point', shortLabel: 'Luck', description: 'Bright opportunity and blessing' },
    es: { label: 'Punto de suerte', shortLabel: 'Suerte', description: 'Oportunidad y viento a favor' },
    fr: { label: 'Point chance', shortLabel: 'Chance', description: 'Atout lumineux et ouverture' },
    ru: { label: 'Точка удачи', shortLabel: 'Удача', description: 'Светлая возможность и плюс' },
  },
  surface: {
    en: { label: 'Outer Attitude', shortLabel: 'Surface', description: 'What shows on the outside' },
    es: { label: 'Actitud externa', shortLabel: 'Exterior', description: 'Lo que se muestra por fuera' },
    fr: { label: 'Apparence', shortLabel: 'Surface', description: 'Ce qui se voit à l’extérieur' },
    ru: { label: 'Внешнее проявление', shortLabel: 'Снаружи', description: 'Что заметно на поверхности' },
  },
  inner: {
    en: { label: 'Inner Feelings', shortLabel: 'Inside', description: 'Unspoken truth deep inside' },
    es: { label: 'Sentimiento interno', shortLabel: 'Interior', description: 'La verdad profunda y callada' },
    fr: { label: 'Cœur profond', shortLabel: 'Intérieur', description: 'Ce qui reste tu au fond du cœur' },
    ru: { label: 'Истинные чувства', shortLabel: 'Внутри', description: 'Глубокие скрытые переживания' },
  },
  hidden: {
    en: { label: 'Hidden Factor', shortLabel: 'Hidden', description: 'Subtle influence behind the scenes' },
    es: { label: 'Factor oculto', shortLabel: 'Oculto', description: 'Variable que aún no se nota' },
    fr: { label: 'Facteur caché', shortLabel: 'Caché', description: 'Élément discret qui pèse sur la suite' },
    ru: { label: 'Скрытый фактор', shortLabel: 'Скрыто', description: 'Незаметная важная деталь' },
  },
  optionA: {
    en: { label: 'Path A Flow', shortLabel: 'Option A', description: 'How Choice A unfolds' },
    es: { label: 'Camino A', shortLabel: 'Opción A', description: 'Cómo fluye la primera opción' },
    fr: { label: 'Voie A', shortLabel: 'Option A', description: 'Ce qu’apporte le premier choix' },
    ru: { label: 'Вариант A', shortLabel: 'Выбор A', description: 'Развитие первого варианта' },
  },
  optionB: {
    en: { label: 'Path B Flow', shortLabel: 'Option B', description: 'How Choice B unfolds' },
    es: { label: 'Camino B', shortLabel: 'Opción B', description: 'Cómo fluye la segunda opción' },
    fr: { label: 'Voie B', shortLabel: 'Option B', description: 'Ce qu’apporte le second choix' },
    ru: { label: 'Вариант B', shortLabel: 'Выбор B', description: 'Развитие второго варианта' },
  },
  yesno: {
    en: { label: 'Direct Answer', shortLabel: 'Answer', description: 'Core Yes/No direction' },
    es: { label: 'Respuesta directa', shortLabel: 'Respuesta', description: 'Dirección clara de Sí o No' },
    fr: { label: 'Réponse directe', shortLabel: 'Réponse', description: 'Tendance directe Oui / Non' },
    ru: { label: 'Прямой ответ', shortLabel: 'Ответ', description: 'Основное направление Да / Нет' },
  },
  morning: {
    en: { label: 'Morning', shortLabel: 'Morning', description: 'First mood starting the day' },
    es: { label: 'Mañana', shortLabel: 'Mañana', description: 'Primera energía al despertar' },
    fr: { label: 'Matin', shortLabel: 'Matin', description: 'Première ambiance de la journée' },
    ru: { label: 'Утро', shortLabel: 'Утро', description: 'Настрой начала дня' },
  },
  afternoon: {
    en: { label: 'Afternoon', shortLabel: 'Noon', description: 'Main pace during daytime' },
    es: { label: 'Tarde', shortLabel: 'Tarde', description: 'Ritmo principal del día' },
    fr: { label: 'Après-midi', shortLabel: 'Midi', description: 'Élan principal de la journée' },
    ru: { label: 'День', shortLabel: 'День', description: 'Активная фаза днём' },
  },
  evening: {
    en: { label: 'Evening', shortLabel: 'Night', description: 'How the day winds down' },
    es: { label: 'Noche', shortLabel: 'Noche', description: 'Cierre del día y descanso' },
    fr: { label: 'Soir', shortLabel: 'Soir', description: 'Clôture et calme du soir' },
    ru: { label: 'Вечер', shortLabel: 'Вечер', description: 'Завершение и итог дня' },
  },
  self: {
    en: { label: 'Your Position', shortLabel: 'You', description: 'Your feelings and stance' },
    es: { label: 'Tu postura', shortLabel: 'Tú', description: 'Tus emociones y expectativas' },
    fr: { label: 'Votre place', shortLabel: 'Vous', description: 'Vos attentes et votre ressenti' },
    ru: { label: 'Ваша позиция', shortLabel: 'Вы', description: 'Ваши чувства и ожидания' },
  },
  other: {
    en: { label: 'The Other Person', shortLabel: 'Them', description: 'Their view and pace' },
    es: { label: 'La otra persona', shortLabel: 'Otro', description: 'Su mirada y su ritmo' },
    fr: { label: 'L’autre personne', shortLabel: 'L’autre', description: 'Son point de vue et son rythme' },
    ru: { label: 'Другой человек', shortLabel: 'Партнёр', description: 'Его взгляд и темп' },
  },
  outcome: {
    en: { label: 'Expected Outcome', shortLabel: 'Result', description: 'Where the energy leads' },
    es: { label: 'Resultado esperado', shortLabel: 'Resultado', description: 'Hacia qué fruto converge' },
    fr: { label: 'Résultat attendu', shortLabel: 'Résultat', description: 'Aboutissement probable du flux' },
    ru: { label: 'Вероятный итог', shortLabel: 'Итог', description: 'К какому результату всё ведёт' },
  },
  timing: {
    en: { label: 'Timing & Shift', shortLabel: 'Timing', description: 'When momentum turns' },
    es: { label: 'Momento y giro', shortLabel: 'Tiempo', description: 'Cuándo se abre el cambio' },
    fr: { label: 'Timing et tournant', shortLabel: 'Timing', description: 'Quand le mouvement s’ouvre' },
    ru: { label: 'Срок и поворот', shortLabel: 'Срок', description: 'Когда откроется перемена' },
  },
  environment: {
    en: { label: 'Environment Vibe', shortLabel: 'Space', description: 'People and space around you' },
    es: { label: 'Ambiente', shortLabel: 'Entorno', description: 'Energía del lugar y entorno' },
    fr: { label: 'Ambiance du lieu', shortLabel: 'Cadre', description: 'Énergie de votre entourage' },
    ru: { label: 'Обстановка вокруг', shortLabel: 'Среда', description: 'Атмосфера места и окружения' },
  },
  foundation: {
    en: { label: 'Foundation', shortLabel: 'Base', description: 'Core support holding this up' },
    es: { label: 'Base actual', shortLabel: 'Base', description: 'Apoyo sólido que te sostiene' },
    fr: { label: 'Fondation', shortLabel: 'Base', description: 'Socle qui porte votre projet' },
    ru: { label: 'Основа и опора', shortLabel: 'База', description: 'Надёжный фундамент ситуации' },
  },
  healthState: {
    en: { label: 'Body & Energy', shortLabel: 'Energy', description: 'What your vitality signals now' },
    es: { label: 'Estado físico', shortLabel: 'Energía', description: 'Lo que indica tu cuerpo hoy' },
    fr: { label: 'État d’énergie', shortLabel: 'Énergie', description: 'Ce que dit votre vitalité' },
    ru: { label: 'Состояние сил', shortLabel: 'Тонус', description: 'Что подсказывает ваш организм' },
  },
  strategy: {
    en: { label: 'Winning Strategy', shortLabel: 'Strategy', description: 'Smartest practical move' },
    es: { label: 'Estrategia clave', shortLabel: 'Plan', description: 'Jugada práctica más inteligente' },
    fr: { label: 'Stratégie clé', shortLabel: 'Plan', description: 'Le geste pratique le plus efficace' },
    ru: { label: 'Верная стратегия', shortLabel: 'План', description: 'Самый эффективный практический шаг' },
  },
}
