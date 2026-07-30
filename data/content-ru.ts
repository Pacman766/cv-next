import type { CVData } from './types';

const contentRu: CVData = {
  profile: {
    name: 'Виктор Кондратюк',
    role: 'Frontend-разработчик',
    location: 'Минск, Беларусь',
    email: '3334976@gmail.com',
    phone: '+375 29 766 04 37',
    telegram: 'viktor_kondratsiuk',
    linkedin: 'viktor-kondratsiuk',
    github: 'Pacman766',
    photo: '/uploads/VIK.jpg',
    available: true,
    availabilityNote: 'Удалённо, гибрид или офис — рассматриваю любые страны',
    cvFile: '/ru/resume',
  },
  hero: {
    titleLines: [
      'Привет, я Виктор.',
      'Создаю _масштабируемые_',
      'веб-приложения.',
    ],
    subtitle:
      'Frontend-разработчик с **4+ годами** опыта создания высокопроизводительных фронтендов на JavaScript, TypeScript, React/Next.js и Vue — сейчас помогаю масштабировать банковскую СЭД в [Isida-Informatica](#experience).',
    stats: [
      { num: '4+', label: ['Года в', 'продакшне'] },
      { num: 'СЭД', label: ['Банковский сектор', 'в промышленных масштабах'] },
      { num: 'B2', label: ['Английский —', 'свободная переписка'] },
      { num: 'Remote', label: ['Любые страны,', 'или релокация'] },
    ],
  },
  about: {
    heading: 'Разработчик, которому важны детали.',
    lead: 'Создаю масштабируемые, высокопроизводительные веб-приложения на JavaScript (ES6+), TypeScript, React, Next.js, Vue и Java. Экспертно управляю внутренней логикой интерфейсов — от архитектуры компонентов и менеджмента состояний до интеграции API. Верю, что надежность продукта кроется в деталях, поэтому глубоко оптимизирую производительность каждого решения.',
    points: [
      '**Компонентный подход.** Переиспользуемые UI-паттерны, модульная архитектура, дизайн-системы.',
      '**Состояние и данные.** Redux Toolkit, RTK Query, Context API, TanStack Query, Apollo.',
      '**Производительность.** Ленивая загрузка, мемоизация, code splitting, профилирование рендеров.',
      '**Качество.** ESLint, Prettier, Vitest, Playwright, Cypress — чистый, поддерживаемый код.',
      '**Полный цикл.** Бэкенд на Java EE, проектирование REST API, CI/CD с TeamCity, Git.',
    ],
  },
  skills: {
    heading: 'Инструментарий.',
    subtitle: 'Сгруппировано по реальному применению в ежедневной работе.',
    groups: [
      {
        title: 'Языки',
        items: ['JavaScript (ES6, ES8)', 'TypeScript', 'Java EE (MVC, JPA, REST API)'],
      },
      {
        title: 'Фронтенд-фреймворки',
        items: [
          'React — Hooks, Context, Router v6, Suspense, Error Boundaries',
          'Next.js',
          'Vue 2 / 3, Vuex, Pinia',
          'ExtJS (Sencha)',
        ],
      },
      {
        title: 'Состояние и данные',
        items: [
          'Redux, Redux Toolkit, RTK Query',
          'React Query / TanStack Query',
          'GraphQL (Apollo)',
          'REST · Axios · JWT',
        ],
      },
      {
        title: 'Стилизация и UI',
        items: [
          'HTML5, CSS, SCSS/SASS, CSS Modules',
          'Tailwind, Styled Components',
          'Material UI, Ant Design, Vuetify · Figma',
        ],
      },
      {
        title: 'Сборка и качество',
        items: [
          'Vite, Webpack',
          'ESLint, Prettier',
          'Vitest, Playwright, Cypress',
          'Git · TeamCity (CI/CD)',
        ],
      },
      {
        title: 'Бэкенд и CMS',
        items: [
          'Java EE — REST, MVC, JPA, Hibernate',
          'Tomcat, WildFly',
          'PostgreSQL, MySQL, Oracle SQL',
          'Payload CMS v3, Strapi (v4 / v5)',
        ],
      },
    ],
  },
  experience: {
    heading: 'Где я создавал продукты.',
    roles: [
      {
        title: 'Middle Web Developer',
        when: 'Апр 2024 — настоящее время',
        org: 'ООО «Исида-Информатика» · Минск, Беларусь',
        stack: 'JS · ExtJS · React/Next.js · Java',
        current: true,
        summary:
          'Руковожу разработкой и оптимизацией ключевых модулей СЭД для банковского сектора — масштабируемость, безопасность и высокая производительность.',
        bullets: [
          'Реализовал модули «Сессия сканирования» и «Расширенный поиск» — внедрены у **10+ банков-клиентов**, от 500 до 4000 пользователей на инсталляцию.',
          'Провёл рефакторинг **~6000 строк** легаси-фронтенда до современного ES6+ и модульной архитектуры; внедрил React, Next.js, TypeScript и переиспользуемые UI-паттерны.',
          'Выстроил паттерны управления состоянием (Redux Toolkit, RTK Query, Context API) и инструментарий качества кода (ESLint, Prettier); менторю джуниор-разработчика через код-ревью и парное программирование.',
        ],
        chips: [
          'TypeScript',
          'Next.js',
          'Apollo / GraphQL',
          'RTK Query',
          'Styled Components',
          'Tailwind',
          'Vite',
          'Vitest',
          'Playwright',
          'Cypress',
        ],
      },
      {
        title: 'Junior Web Developer',
        when: 'Апр 2022 — Апр 2024',
        org: 'ООО «Исида-Информатика» · Минск, Беларусь',
        stack: 'JS · ExtJS · Vue.js · Java',
        summary:
          'Разрабатывал полностековые функции для крупномасштабной системы электронного документооборота в банковской сфере.',
        bullets: [
          'Разрабатывал и поддерживал бэкенд-функциональность на Java — документооборот и интеграции.',
          'Проводил код-ревью и исправлял производственные баги на фронтенде и бэкенде.',
        ],
        chips: ['ExtJS', 'Vue.js', 'Vuetify', 'Java', 'REST', 'SQL', 'SVN', 'Webpack', 'Vitest'],
      },
    ],
  },
  projects: {
    heading: 'Три модуля, которыми горжусь.',
    items: [
      {
        title: 'Сессия сканирования',
        when: 'Янв 2025 — Мар 2025',
        role: 'Middle Web Developer',
        lead: 'Модуль сканирования документов в стиле Chrome с масштабированием, вращением, подгонкой по высоте/ширине и удалением страниц. Синхронизированная прокрутка и выделение между боковой панелью и основным просмотрщиком через Intersection Observer. Связка Chrome-расширения и десктопного приложения давала веб-сессии доступ к сканеру: браузер не может работать с оборудованием напрямую, поэтому команды шли через расширение в десктоп-приложение, а отсканированные страницы возвращались в сессию в реальном времени.',
        resumeLead: 'Модуль сканирования документов с масштабированием, вращением, подгонкой по странице и удалением страниц, с синхронизированной прокруткой между боковой панелью и просмотрщиком. Браузер не работает с оборудованием напрямую, поэтому связка Chrome-расширения и десктоп-приложения давала сессии доступ к сканеру и возвращала страницы в реальном времени.',
        did: [
          'Спроектировал полный рабочий процесс сканирования с персистентным состоянием через React Hooks и Context API.',
          'Реализовал расширенные манипуляции (масштаб, поворот, удаление, подгонка) с оптимизированными ре-рендерами через `React.memo` и `useCallback`.',
          'Модульный UI с React Bootstrap, Tailwind, Styled Components.',
          'RTK Query для кеширования и синхронизации с бэкендом в реальном времени.',
          'Рефакторинг ключевой логики на TypeScript; настройка Vite, ESLint, Prettier.',
          'Проектировал REST-эндпоинты совместно с бэкенд-командой; определял модели данных Java EE.',
        ],
        stack: ['React', 'TypeScript', 'RTK Query', 'Tailwind', 'Styled Components', 'Axios', 'Vite', 'Java EE'],
      },
      {
        title: 'Расширенный поиск — СЭД',
        when: 'Апр 2024 — Май 2024',
        role: 'Middle Web Developer',
        lead: 'Комплексный поиск внутри СЭД, позволяющий строить полностью настраиваемые запросы по гибким критериям. Каждое поле генерируется динамически на основе класса документа, роли пользователя, прав доступа и контекста формы (выдача резолюций, рассылка, архивирование и т.д.). Пользователи строят SQL-подобные запросы с операторами _содержит / начинается с / не включает / и / или / исключая_, сохраняют и загружают шаблоны, объединяют результаты и просматривают историю поиска.',
        resumeLead: 'Конструктор запросов внутри СЭД: каждое поле генерируется динамически из класса документа, роли, прав доступа и контекста формы. Пользователи строят SQL-подобные запросы с операторами _содержит / начинается с / и / или / исключая_, сохраняют шаблоны и объединяют результаты.',
        did: [
          'Рефакторинг и оптимизация существующего поискового движка для повышения скорости, масштабируемости и поддерживаемости.',
          'Динамическая генерация полей на основе класса документа, роли и прав доступа.',
          'Конструктор запросов с логическими операторами и сложными комбинациями.',
          'UX для сохранения/загрузки шаблонов и объединения результатов.',
          'Навигация по истории поиска для повторного обращения к прошлым запросам.',
          'Межмодульный обмен данными через REST API.',
        ],
        stack: ['JavaScript', 'ExtJS', 'REST API', 'SQL', 'Java EE'],
      },
      {
        title: 'Модуль связывания документов',
        when: 'Апр 2023 — Май 2023',
        role: 'Junior Web Developer',
        lead: 'Динамический модуль связывания с контролем доступа, контекстно-зависимым UI и управлением связями — интеграция буфера обмена для быстрого копирования, проверка прав для безопасных операций, инструменты для перемещения и удаления связей.',
        resumeLead: 'Модуль связывания документов с проверкой прав при отрисовке и интеграцией буфера обмена для быстрого копирования связей. UI подстраивается под тип сессии, есть перемещение и удаление связей.',
        did: [
          'Интеграция буфера обмена для копирования ссылок на документы с описаниями и кнопками быстрого доступа.',
          'Валидация прав перед операциями копирования, вставки и рендеринга.',
          'Контекстно-зависимый UI, адаптирующийся к типу сессии — регистрация, основная, создание.',
          'Перемещение и удаление связей внутри сессий для лучшей организации.',
        ],
        stack: ['JavaScript', 'Vue.js', 'Java', 'REST API'],
      },
    ],
    sideHeading: 'Пет-проекты, в свободное время.',
    sideItems: [
      {
        title: 'Storyblok to Payload Migration',
        when: '2026',
        role: 'Личный проект',
        lead: 'Монорепозиторий на Turborepo, демонстрирующий полную миграцию headless-CMS со Storyblok на Payload CMS v3. Node-скрипт сопоставляет контент-модели и записи Storyblok с типизированными коллекциями Payload, а фронтенд на Next.js 16 сохраняет Visual Editor Storyblok и ISR по вебхукам. Архитектурные решения зафиксированы в ADR.',
        resumeLead: 'Монорепозиторий на Turborepo с полной миграцией headless-CMS со Storyblok на Payload CMS v3. Node-скрипт сопоставляет модели Storyblok с типизированными коллекциями Payload, фронтенд на Next.js 16 сохраняет Visual Editor и ISR по вебхукам; компромиссы зафиксированы в ADR.',
        did: [
          'Скрипт миграции с маппингом моделей Storyblok на типизированные коллекции Payload — Lexical rich text, медиа, связи.',
          'Структура монорепозитория на Turborepo (web / cms / migration) с npm workspaces.',
          'Фронтенд на Next.js 16 (App Router) с интеграцией Visual Editor Storyblok и ревалидацией ISR по вебхукам.',
          'Ключевые компромиссы задокументированы в виде ADR.',
        ],
        stack: ['Next.js 16', 'TypeScript', 'Payload CMS v3', 'Storyblok', 'PostgreSQL', 'Turborepo', 'Node.js'],
        repo: 'https://github.com/Pacman766/storyblok-payload-migration',
        demo: 'https://storyblok-payload-migration.vercel.app',
      },
      {
        title: 'Chainline',
        when: '2026',
        role: 'Личный проект',
        lead: 'End-to-end приложение на Next.js 15 + Payload CMS v3, исследующее продакшен-паттерны headless-коммерции: типизированные коллекции с контролем доступа, Lexical-редактор с кастомными блоками, оплата через Stripe и полный набор автотестов — всё в Docker для локальной разработки.',
        resumeLead: 'Приложение на Next.js 15 + Payload CMS v3 с продакшен-паттернами headless-коммерции: типизированные коллекции с контролем доступа, Lexical-редактор с кастомными блоками, оплата через Stripe, автотесты и Docker.',
        did: [
          'Кастомные коллекции Payload с типизированными правилами доступа и Lexical-редактор с кастомными блоками.',
          'Оплата через Stripe с хранением в Vercel Blob и транзакционными письмами через Resend.',
          'Полное покрытие: интеграционные тесты Vitest + E2E на Playwright.',
          'Локальное окружение в Docker через docker-compose.',
        ],
        stack: ['Next.js 15', 'React 19', 'TypeScript', 'Payload CMS v3', 'Stripe', 'PostgreSQL', 'Tailwind', 'Playwright', 'Vitest', 'Docker'],
        repo: 'https://github.com/Pacman766/chainline',
        demo: 'https://payload-start-seven.vercel.app',
      },
    ],
  },
  education: [
    {
      name: 'Rolling Scopes School (EPAM)',
      when: '2021 — 2022',
      degree: 'JavaScript / Frontend-разработка',
    },
    {
      name: 'Udemy',
      when: '2020 — 2022',
      degree: 'JavaScript, React, Redux · Java',
    },
    {
      name: 'Белорусский национальный технический университет',
      when: '2005 — 2010',
      degree: 'Менеджер-экономист',
    },
  ],
  earlierCareer: {
    heading: 'До IT',
    when: '2010 — 2021',
    lines: [
      'Специалист по логистике — Mirtransport LTD (2014—2021) · Торговый резерв (2011—2014)',
      'Менеджер по продажам — Autolightexpress (2010—2011)',
    ],
    note: 'Переход в разработку в 2021 — курсы и самообучение параллельно с основной работой; с апреля 2022 — full-time.',
  },
  languages: [
    { name: 'Английский', level: 'B2 · Upper-Intermediate', pct: 75 },
    { name: 'Русский', level: 'Родной', pct: 100 },
  ],
  contact: {
    heading: 'Давайте создадим что-то вместе.',
    subtitle: 'Быстрее всего можно связаться по email или Telegram. Обычно отвечаю в течение дня.',
  },
  ui: {
    nav: {
      downloadCV: 'Скачать резюме',
      navAbout: 'О себе',
      navSkills: 'Навыки',
      navExperience: 'Опыт',
      navProjects: 'Проекты',
      navContact: 'Контакты',
    },
    hero: {
      ctaWork: 'Смотреть проекты',
      ctaContact: 'Написать мне',
    },
    kickers: {
      kickerAbout: '01 — О себе',
      kickerSkills: '02 — Навыки',
      kickerExperience: '03 — Опыт',
      kickerProjects: '04 — Проекты',
      kickerEducation: '05 — Образование',
      kickerLanguages: '06 — Языки',
      kickerContact: '07 — Контакты',
    },
    sections: {
      educationTitle: 'Образование.',
      languagesTitle: 'Языки.',
    },
    contactCTA: {
      emailBtn: 'Написать на email',
      downloadBtn: 'Скачать резюме (PDF)',
    },
    resume: {
      toolbarHint:
        'Предпросмотр резюме · A4 · Выберите **«Сохранить как PDF»**, затем отключите **«Колонтитулы»** в настройках',
      backBtn: 'Вернуться на сайт',
      printBtn: 'Печать / Сохранить PDF',
      printBtnShort: 'Сохранить PDF',
    },
    footer: {
      footerCredit: 'Сделано с душой · Обновлено {date}',
    },
  },
};

export default contentRu;
