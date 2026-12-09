const authors = [
  {
    id: 1,
    firstName: "Анна",
    lastName: "Смирнова",
    email: "a.smirnova@cms.ru",
    role: "editor",
    bio: "Главный редактор, специализируется на технологиях",
    createdAt: "2024-01-15T10:00:00Z",
    articles: [1, 2, 5]
  },
  {
    id: 2,
    firstName: "Иван",
    lastName: "Петров",
    email: "i.petrov@cms.ru",
    role: "author",
    bio: "Пишет о науке и технологиях",
    createdAt: "2024-02-20T09:30:00Z",
    articles: [3, 7]
  },
  {
    id: 3,
    firstName: "Мария",
    lastName: "Козлова",
    email: "m.kozlova@cms.ru",
    role: "author",
    bio: "Журналист с 5-летним опытом",
    createdAt: "2024-03-10T11:00:00Z",
    articles: [4, 8, 9]
  },
  {
    id: 4,
    firstName: "Дмитрий",
    lastName: "Новиков",
    email: "d.novikov@cms.ru",
    role: "moderator",
    bio: "Модератор и редактор рубрики «Общество»",
    createdAt: "2024-04-05T08:00:00Z",
    articles: [6]
  },
  {
    id: 5,
    firstName: "Елена",
    lastName: "Соколова",
    email: "e.sokolova@cms.ru",
    role: "author",
    bio: "Специалист по культуре и искусству",
    createdAt: "2024-05-12T14:00:00Z",
    articles: [10, 11]
  },
  {
    id: 6,
    firstName: "Алексей",
    lastName: "Морозов",
    email: "a.morozov@cms.ru",
    role: "author",
    bio: "Пишет о спорте и здоровье",
    createdAt: "2024-06-01T10:30:00Z",
    articles: [12]
  },
  {
    id: 7,
    firstName: "Ольга",
    lastName: "Волкова",
    email: "o.volkova@cms.ru",
    role: "editor",
    bio: "Редактор рубрики «Экономика»",
    createdAt: "2024-07-18T09:00:00Z",
    articles: [13, 14]
  },
  {
    id: 8,
    firstName: "Сергей",
    lastName: "Лебедев",
    email: "s.lebedev@cms.ru",
    role: "author",
    bio: "Технический журналист",
    createdAt: "2024-08-22T13:00:00Z",
    articles: [15]
  },
  {
    id: 9,
    firstName: "Татьяна",
    lastName: "Павлова",
    email: "t.pavlova@cms.ru",
    role: "author",
    bio: "Пишет о путешествиях",
    createdAt: "2024-09-05T11:30:00Z",
    articles: []
  },
  {
    id: 10,
    firstName: "Николай",
    lastName: "Семёнов",
    email: "n.semenov@cms.ru",
    role: "author",
    bio: "Репортёр отдела новостей",
    createdAt: "2024-10-10T10:00:00Z",
    articles: []
  },
  {
    id: 11,
    firstName: "Ирина",
    lastName: "Захарова",
    email: "i.zakharova@cms.ru",
    role: "moderator",
    bio: "Модератор и корректор",
    createdAt: "2024-11-01T09:00:00Z",
    articles: []
  },
  {
    id: 12,
    firstName: "Павел",
    lastName: "Орлов",
    email: "p.orlov@cms.ru",
    role: "author",
    bio: "Пишет о бизнесе и стартапах",
    createdAt: "2024-12-15T14:30:00Z",
    articles: []
  },
  {
    id: 13,
    firstName: "Наталья",
    lastName: "Фёдорова",
    email: "n.fedorova@cms.ru",
    role: "author",
    bio: "Журналист-расследователь",
    createdAt: "2025-01-20T08:30:00Z",
    articles: []
  },
  {
    id: 14,
    firstName: "Андрей",
    lastName: "Михайлов",
    email: "a.mikhailov@cms.ru",
    role: "author",
    bio: "Пишет об образовании",
    createdAt: "2025-02-14T10:00:00Z",
    articles: []
  },
  {
    id: 15,
    firstName: "Юлия",
    lastName: "Борисова",
    email: "yu.borisova@cms.ru",
    role: "editor",
    bio: "Шеф-редактор lifestyle-рубрики",
    createdAt: "2025-03-01T11:00:00Z",
    articles: []
  }
];



const categories = [
  {
    id: 1,
    name: "Технологии",
    description: "Новости IT и цифрового мира",
    slug: "technology",
    parentId: null,
    createdAt: "2024-01-01T00:00:00Z",
    articlesCount: 5,
    isActive: true
  },
  {
    id: 2,
    name: "Наука",
    description: "Научные открытия и исследования",
    slug: "science",
    parentId: null,
    createdAt: "2024-01-01T00:00:00Z",
    articlesCount: 3,
    isActive: true
  },
  {
    id: 3,
    name: "Общество",
    description: "Социальные темы и события",
    slug: "society",
    parentId: null,
    createdAt: "2024-01-01T00:00:00Z",
    articlesCount: 4,
    isActive: true
  },
  {
    id: 4,
    name: "Культура",
    description: "Искусство, кино, музыка",
    slug: "culture",
    parentId: null,
    createdAt: "2024-01-02T00:00:00Z",
    articlesCount: 2,
    isActive: true
  },
  {
    id: 5,
    name: "Экономика",
    description: "Бизнес, финансы, рынки",
    slug: "economy",
    parentId: null,
    createdAt: "2024-01-02T00:00:00Z",
    articlesCount: 3,
    isActive: true
  },
  {
    id: 6,
    name: "Спорт",
    description: "Спортивные события и результаты",
    slug: "sport",
    parentId: null,
    createdAt: "2024-01-03T00:00:00Z",
    articlesCount: 1,
    isActive: true
  },
  {
    id: 7,
    name: "Здоровье",
    description: "Медицина и здоровый образ жизни",
    slug: "health",
    parentId: null,
    createdAt: "2024-01-03T00:00:00Z",
    articlesCount: 2,
    isActive: true
  },
  {
    id: 8,
    name: "Путешествия",
    description: "Репортажи и советы путешественникам",
    slug: "travel",
    parentId: null,
    createdAt: "2024-01-04T00:00:00Z",
    articlesCount: 1,
    isActive: true
  },
  {
    id: 9,
    name: "Образование",
    description: "Учёба, курсы, школы",
    slug: "education",
    parentId: null,
    createdAt: "2024-01-04T00:00:00Z",
    articlesCount: 1,
    isActive: true
  },
  {
    id: 10,
    name: "Искусственный интеллект",
    description: "AI, машинное обучение, нейросети",
    slug: "ai",
    parentId: 1,
    createdAt: "2024-02-01T00:00:00Z",
    articlesCount: 3,
    isActive: true
  },
  {
    id: 11,
    name: "Кибербезопасность",
    description: "Защита данных и угрозы",
    slug: "security",
    parentId: 1,
    createdAt: "2024-02-01T00:00:00Z",
    articlesCount: 2,
    isActive: true
  },
  {
    id: 12,
    name: "Стартапы",
    description: "Новые компании и идеи",
    slug: "startups",
    parentId: 5,
    createdAt: "2024-02-15T00:00:00Z",
    articlesCount: 1,
    isActive: true
  },
  {
    id: 13,
    name: "Кино",
    description: "Рецензии и новости кино",
    slug: "cinema",
    parentId: 4,
    createdAt: "2024-03-01T00:00:00Z",
    articlesCount: 1,
    isActive: true
  },
  {
    id: 14,
    name: "Экология",
    description: "Природа и окружающая среда",
    slug: "ecology",
    parentId: null,
    createdAt: "2024-03-15T00:00:00Z",
    articlesCount: 0,
    isActive: false
  },
  {
    id: 15,
    name: "Политика",
    description: "Политические события",
    slug: "politics",
    parentId: null,
    createdAt: "2024-04-01T00:00:00Z",
    articlesCount: 0,
    isActive: false
  }
];



const articles = [
  {
    id: 1,
    title: "Нейросети меняют мир",
    content: "Искусственный интеллект проникает во все сферы жизни...",
    status: "published",
    createdAt: "2026-11-01T10:00:00Z",
    categoryId: 10,
    authorId: 1,
    tags: ["AI", "технологии", "будущее"],
    author: { name: "Анна Смирнова", role: "editor" }
  },
  {
    id: 2,
    title: "Квантовые компьютеры: что нас ждёт",
    content: "Квантовые вычисления обещают революцию в науке...",
    status: "published",
    createdAt: "2026-11-05T09:00:00Z",
    categoryId: 2,
    authorId: 1,
    tags: ["квантовые", "наука", "технологии"],
    author: { name: "Анна Смирнова", role: "editor" }
  },
  {
    id: 3,
    title: "Защита персональных данных в 2026 году",
    content: "Как компании обращаются с вашими данными...",
    status: "published",
    createdAt: "2026-11-08T14:00:00Z",
    categoryId: 11,
    authorId: 2,
    tags: ["безопасность", "данные", "GDPR"],
    author: { name: "Иван Петров", role: "author" }
  },
  {
    id: 4,
    title: "Молодёжь и цифровая зависимость",
    content: "Исследование показало рост времени экранного использования...",
    status: "pending",
    createdAt: "2026-11-10T11:00:00Z",
    categoryId: 3,
    authorId: 3,
    tags: ["общество", "молодёжь", "здоровье"],
    author: { name: "Мария Козлова", role: "author" }
  },
  {
    id: 5,
    title: "Рынок стриминга: кто победит",
    content: "Netflix, Disney+ и другие борются за зрителя...",
    status: "published",
    createdAt: "2026-11-12T16:00:00Z",
    categoryId: 13,
    authorId: 1,
    tags: ["кино", "стриминг", "бизнес"],
    author: { name: "Анна Смирнова", role: "editor" }
  },
  {
    id: 6,
    title: "Инфляция и средний класс",
    content: "Как рост цен влияет на жизнь обычных людей...",
    status: "published",
    createdAt: "2026-11-15T10:30:00Z",
    categoryId: 5,
    authorId: 4,
    tags: ["экономика", "инфляция", "финансы"],
    author: { name: "Дмитрий Новиков", role: "moderator" }
  },
  {
    id: 7,
    title: "Марс: новые снимки от NASA",
    content: "Марсоход Perseverance передал уникальные фотографии...",
    status: "published",
    createdAt: "2026-11-18T08:00:00Z",
    categoryId: 2,
    authorId: 2,
    tags: ["космос", "NASA", "наука"],
    author: { name: "Иван Петров", role: "author" }
  },
  {
    id: 8,
    title: "Фестиваль современного искусства в Москве",
    content: "Более 200 художников представили свои работы...",
    status: "published",
    createdAt: "2026-11-20T12:00:00Z",
    categoryId: 4,
    authorId: 3,
    tags: ["искусство", "выставка", "Москва"],
    author: { name: "Мария Козлова", role: "author" }
  },
  {
    id: 9,
    title: "Веганство: тренд или образ жизни",
    content: "Всё больше людей отказываются от мяса...",
    status: "draft",
    createdAt: "2026-11-22T15:00:00Z",
    categoryId: 7,
    authorId: 3,
    tags: ["здоровье", "питание", "веганство"],
    author: { name: "Мария Козлова", role: "author" }
  },
  {
    id: 10,
    title: "Топ-10 мест для отдыха в 2026 году",
    content: "Эксперты назвали лучшие направления для туризма...",
    status: "published",
    createdAt: "2026-11-25T09:30:00Z",
    categoryId: 8,
    authorId: 5,
    tags: ["путешествия", "туризм", "отдых"],
    author: { name: "Елена Соколова", role: "author" }
  },
  {
    id: 11,
    title: "Импрессионизм: взгляд из XXI века",
    content: "Выставка Моне собрала рекордную аудиторию...",
    status: "pending",
    createdAt: "2026-11-27T13:00:00Z",
    categoryId: 4,
    authorId: 5,
    tags: ["живопись", "культура", "история"],
    author: { name: "Елена Соколова", role: "author" }
  },
  {
    id: 12,
    title: "Чемпионат мира по футболу 2026: итоги",
    content: "Финальный матч собрал миллиард зрителей...",
    status: "published",
    createdAt: "2026-11-28T20:00:00Z",
    categoryId: 6,
    authorId: 6,
    tags: ["футбол", "спорт", "чемпионат"],
    author: { name: "Алексей Морозов", role: "author" }
  },
  {
    id: 13,
    title: "Стартапы: куда инвестировать в 2026",
    content: "Венчурные фонды называют перспективные ниши...",
    status: "published",
    createdAt: "2026-11-29T11:00:00Z",
    categoryId: 12,
    authorId: 7,
    tags: ["стартапы", "инвестиции", "бизнес"],
    author: { name: "Ольга Волкова", role: "editor" }
  },
  {
    id: 14,
    title: "Цифровой рубль: первый год работы",
    content: "Итоги внедрения цифровой валюты в России...",
    status: "pending",
    createdAt: "2026-11-30T10:00:00Z",
    categoryId: 5,
    authorId: 7,
    tags: ["финансы", "цифровой рубль", "экономика"],
    author: { name: "Ольга Волкова", role: "editor" }
  },
  {
    id: 15,
    title: "Онлайн-образование после пандемии",
    content: "Как изменился рынок онлайн-курсов за последние годы...",
    status: "draft",
    createdAt: "2026-12-01T09:00:00Z",
    categoryId: 9,
    authorId: 8,
    tags: ["образование", "онлайн", "курсы"],
    author: { name: "Сергей Лебедев", role: "author" }
  }
];