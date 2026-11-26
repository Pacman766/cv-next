// Content for the printable PDF resumes (/cv/<variant>). Independent of the site content.
// Inline markup: **bold** only.

export type Lang = 'ru' | 'en';

export interface CvBlock {
  title: string;
  items: string[];
}

export interface CvProject {
  title: string;
  links: string[]; 
  desc: string;
  stack: string[];
}

export interface CvVariant {
  lang: Lang;
  docTitle: string;
  tagline: string;
  summary: string;
  logisticsFirst: boolean;
}

interface CvCommon {
  name: string;
  location: string;
  workFormat: string;
  labels: Record<
    | 'contacts' | 'phone' | 'skills' | 'summary' | 'experience' | 'projects'
    | 'logistics' | 'languages' | 'education' | 'earlier' | 'page' | 'of',
    string
  >;
  skills: CvBlock[];
  job: { org: string; context: string; roles: { title: string; when: string }[]; bullets: string[] };
  logistics: { role: string; when: string; companies: string; bullets: string[] };
  earlier: string[];
  projectsNote: string;
  projects: CvProject[];
  languages: { name: string; level: string }[];
  education: { name: string; degree: string; when: string }[];
}

export const contacts = {
  email: '3334976@gmail.com',
  phone: '+375 29 766 04 37',
  telegram: 'viktor_kondratsiuk',
  github: 'Pacman766',
  linkedin: 'viktor-kondratsiuk',
};

const ru: CvCommon = {
  name: 'Виктор Кондратюк',
  location: 'Минск, Беларусь',
  workFormat: 'Удалённо · гибрид · офис',
  labels: {
    contacts: 'Контакты', phone: 'Телефон', skills: 'Навыки', summary: 'О себе',
    experience: 'Опыт в разработке', projects: 'Пет-проекты', logistics: 'Логистика — 10 лет',
    languages: 'Языки', education: 'Образование', earlier: 'Ранее', page: 'Стр.', of: 'из',
  },
  skills: [
    { title: 'Коммерческий опыт', items: ['JavaScript (ES6+)', 'TypeScript', 'ExtJS (Sencha)', 'Vue 3 (Composition API)', 'Vuetify', 'Tailwind CSS', 'HTML, CSS, SCSS'] },
    { title: 'React', items: ['React 19', 'Redux Toolkit', 'Hooks, Context'] },
    { title: 'Next.js и headless CMS', items: ['Next.js 15/16 (App Router)', 'Payload CMS v3', 'Strapi 5', 'PostgreSQL', 'пет-проекты'] },
    { title: 'Бэкенд', items: ['Java EE (REST, доработки)', 'SQL', 'проектирование REST-контрактов'] },
    { title: 'Инструменты', items: ['Vite', 'Webpack', 'ESLint', 'Prettier', 'Vitest', 'Playwright', 'Docker', 'Git', 'SVN', 'TeamCity'] },
    { title: 'ИИ в разработке', items: ['Claude Code', 'агентный процесс с проверкой каждого шага', 'фронтенд для RAG-поиска'] },
  ],
  job: {
    org: 'ООО «Исида-Информатика», Минск',
    context: 'СЭД для Национального банка РБ и коммерческих банков. 230+ задач, 2300+ коммитов: ~75% фронтенд (ExtJS), ~25% Java EE и SQL.',
    roles: [
      { title: 'Senior Web Developer', when: 'июл 2026 — н.в.' },
      { title: 'Middle Web Developer', when: 'апр 2024 — июл 2026' },
      { title: 'Junior Web Developer', when: 'апр 2022 — апр 2024' },
    ],
    bullets: [
      '**Перенос функциональности из десктопного клиента в веб-портал** (ExtJS + Java EE) — 35+ задач: учёт экземпляров ДСП-документов, рассылка, отчёты регистраторов и контролёров, ссылки.',
      'Интеграция с госсистемами **СМДО** и **ЕИС КВП**: приём, предпросмотр и регистрация документов межведомственного документооборота, предпросмотр ЭЦП.',
      'Рефакторинг модуля **«Расширенный поиск»**: реквизиты подгружаются по выбранному типу документа, а не все при входе в портал; динамические поля по роли и правам, конструктор запросов, шаблоны, история.',
      '**Аудит операций** по требованиям ОАЦ: расширение модели событий информационной безопасности (Java EE).',
      'Переход портала с IE на **Chrome/Edge**: адаптация админки, новый pdf.js, подписание через КриптоПро ЭЦП Browser Plugin.',
      '**ИИ в документообороте на базе RAG-сервиса daiger.** Первый шаг — автоматические аннотации: краткое содержание документа в карточке, вьюере и списке (ExtJS, Java EE, Hibernate, MSSQL, REST). Следующий — полноценный **ИИ-поиск** по содержимому документов: гибридный полнотекстовый и векторный поиск, ответ с цитатами, переход к найденному фрагменту в PDF (Vue 3, TypeScript, Tailwind), готов к внедрению.',
      'Модуль **«Сессия сканирования»** (Vue 3, Vuetify) в эксплуатации: обработка страниц, доступ браузера к сканеру через связку Chrome-расширения и десктоп-приложения.',
      'Код-ревью и менторство джуниор-разработчика.',
    ],
  },
  logistics: {
    role: 'Экспедитор, международные автоперевозки',
    when: '2011 — 2021',
    companies: 'Mirtransport LTD (2014—2021) · Торговый резерв (2011—2014)',
    bullets: [
      'Автоперевозки Европа ↔ Беларусь/Россия: от малотоннажных до негабарита.',
      'Поиск перевозчиков и работа с ними через **Lardi-Trans, ATI.su, Trans.eu**: ставки, условия, контроль исполнения.',
      'Документооборот между ЕАЭС и ЕС: **CMR, TIR**, транзитные и таможенные документы.',
      'Сопровождение груза на всём маршруте: сроки, граница, решение проблем в пути.',
    ],
  },
  earlier: [
    'Менеджер по продажам — Autolightexpress (2010—2011).',
    'В разработку перешёл в 2021: Rolling Scopes School и самообучение параллельно с работой, с апреля 2022 — full-time.',
  ],
  projectsNote: 'Next.js и headless CMS — вне основной работы, код открыт на GitHub.',
  projects: [
    {
      title: 'Миграция Storyblok → Payload CMS',
      links: ['storyblok-payload-migration.vercel.app', 'github.com/Pacman766/storyblok-payload-migration'],
      desc: 'Монорепозиторий с полным переносом контента между CMS: скрипт миграции через API, коллекции и права доступа в Payload, фронтенд с ISR по вебхукам. Архитектурные решения зафиксированы в ADR.',
      stack: ['Next.js 16', 'React 19', 'TypeScript', 'Payload CMS v3', 'PostgreSQL', 'Turborepo'],
    },
    {
      title: 'Chainline',
      links: ['payload-start-seven.vercel.app', 'github.com/Pacman766/chainline'],
      desc: 'Приложение на Next.js + Payload CMS: типизированные коллекции с правами доступа, свои блоки в редакторе Lexical, оплата через Stripe, интеграционные и E2E-тесты, локальное окружение в Docker.',
      stack: ['Next.js 15', 'Payload CMS v3', 'PostgreSQL', 'Stripe', 'shadcn/ui', 'Vitest', 'Playwright', 'Docker'],
    },
    {
      title: 'Next.js + Strapi',
      links: ['github.com/Pacman766/nextjs-cms'],
      desc: 'Фронтенд на Next.js с контентом из Strapi 5 через REST и GraphQL.',
      stack: ['Next.js 16', 'Strapi 5', 'GraphQL', 'Tailwind', 'shadcn/ui'],
    },
  ],
  languages: [
    { name: 'Русский', level: 'Родной' },
    { name: 'Английский', level: 'B2 · Upper-Intermediate' },
  ],
  education: [
    { name: 'Rolling Scopes School (EPAM)', degree: 'JavaScript / Frontend', when: '2021 — 2022' },
    { name: 'БНТУ', degree: 'Менеджер-экономист', when: '2005 — 2010' },
  ],
};

const en: CvCommon = {
  name: 'Viktor Kondratsiuk',
  location: 'Minsk, Belarus',
  workFormat: 'Remote · hybrid · on-site',
  labels: {
    contacts: 'Contacts', phone: 'Phone', skills: 'Skills', summary: 'Summary',
    experience: 'Software experience', projects: 'Side projects', logistics: 'Logistics — 10 years',
    languages: 'Languages', education: 'Education', earlier: 'Earlier', page: 'Page', of: 'of',
  },
  skills: [
    { title: 'Commercial experience', items: ['JavaScript (ES6+)', 'TypeScript', 'ExtJS (Sencha)', 'Vue 3 (Composition API)', 'Vuetify', 'Tailwind CSS', 'HTML, CSS, SCSS'] },
    { title: 'React', items: ['React 19', 'Redux Toolkit', 'Hooks, Context'] },
    { title: 'Next.js & headless CMS', items: ['Next.js 15/16 (App Router)', 'Payload CMS v3', 'Strapi 5', 'PostgreSQL', 'side projects'] },
    { title: 'Backend', items: ['Java EE (REST, feature work)', 'SQL', 'REST contract design'] },
    { title: 'Tooling', items: ['Vite', 'Webpack', 'ESLint', 'Prettier', 'Vitest', 'Playwright', 'Docker', 'Git', 'SVN', 'TeamCity'] },
    { title: 'AI in development', items: ['Claude Code', 'agentic workflow with step-by-step verification', 'RAG search frontend'] },
  ],
  job: {
    org: 'Isida-Informatica LLC, Minsk',
    context: 'EDMS for the National Bank of Belarus and commercial banks. 230+ tasks, 2,300+ commits: ~75% frontend (ExtJS), ~25% Java EE and SQL.',
    roles: [
      { title: 'Senior Web Developer', when: 'Jul 2026 — present' },
      { title: 'Middle Web Developer', when: 'Apr 2024 — Jul 2026' },
      { title: 'Junior Web Developer', when: 'Apr 2022 — Apr 2024' },
    ],
    bullets: [
      '**Migrated features from the desktop client to the web portal** (ExtJS + Java EE) — 35+ tasks: tracking copies of restricted documents, distribution, registrar and controller reports, document links.',
      'Integrations with government systems **SMDO** (inter-agency document exchange) and **EIS KVP**: receiving, previewing and registering documents, digital signature preview.',
      'Refactored the **Advanced Search** module: search fields load for the selected document type instead of all at portal start; dynamic fields by role and access rights, query builder, templates, history.',
      '**Operations audit** per national infosec regulations (OAC): extended the security event model (Java EE).',
      'Moved the portal from IE to **Chrome/Edge**: admin UI fixes, new pdf.js, signing via CryptoPro CAdES Browser Plugin.',
      '**AI in document workflow built on the daiger RAG service.** First step: automatic annotations, with document summaries in the card, viewer and list (ExtJS, Java EE, Hibernate, MSSQL, REST). Next: full **AI search** over document content, with hybrid full-text and vector search, cited answers and a jump to the matched fragment in the PDF (Vue 3, TypeScript, Tailwind), ready for rollout.',
      '**Scan Session** module (Vue 3, Vuetify) in production: page handling and browser access to scanners via a Chrome extension bridged to a desktop app.',
      'Code reviews and mentoring a junior developer.',
    ],
  },
  logistics: {
    role: 'Freight forwarder, international road transport',
    when: '2011 — 2021',
    companies: 'Mirtransport LTD (2014—2021) · Torgovy Rezerv (2011—2014)',
    bullets: [
      'Road freight between Europe and Belarus/Russia, from small consignments to oversized cargo.',
      'Sourcing and managing carriers via **Lardi-Trans, ATI.su, Trans.eu**: rates, terms, delivery control.',
      'Cross-border paperwork between the EAEU and the EU: **CMR, TIR**, transit and customs documents.',
      'End-to-end shipment tracking: deadlines, border crossings, resolving issues en route.',
    ],
  },
  earlier: [
    'Sales manager — Autolightexpress (2010—2011).',
    'Moved into development in 2021: Rolling Scopes School and self-study alongside work, full-time since April 2022.',
  ],
  projectsNote: 'Next.js and headless CMS work outside the main job; code is public on GitHub.',
  projects: [
    {
      title: 'Storyblok → Payload CMS migration',
      links: ['storyblok-payload-migration.vercel.app', 'github.com/Pacman766/storyblok-payload-migration'],
      desc: 'Monorepo with a full content migration between CMSs: API-based migration script, Payload collections with access control, frontend with webhook-driven ISR. Architecture decisions recorded as ADRs.',
      stack: ['Next.js 16', 'React 19', 'TypeScript', 'Payload CMS v3', 'PostgreSQL', 'Turborepo'],
    },
    {
      title: 'Chainline',
      links: ['payload-start-seven.vercel.app', 'github.com/Pacman766/chainline'],
      desc: 'Next.js + Payload CMS app: typed collections with access control, custom Lexical editor blocks, Stripe payments, integration and E2E tests, Dockerized local setup.',
      stack: ['Next.js 15', 'Payload CMS v3', 'PostgreSQL', 'Stripe', 'shadcn/ui', 'Vitest', 'Playwright', 'Docker'],
    },
    {
      title: 'Next.js + Strapi',
      links: ['github.com/Pacman766/nextjs-cms'],
      desc: 'Next.js frontend consuming Strapi 5 content via REST and GraphQL.',
      stack: ['Next.js 16', 'Strapi 5', 'GraphQL', 'Tailwind', 'shadcn/ui'],
    },
  ],
  languages: [
    { name: 'English', level: 'B2 · Upper-Intermediate' },
    { name: 'Russian', level: 'Native' },
  ],
  education: [
    { name: 'Rolling Scopes School (EPAM)', degree: 'JavaScript / Frontend', when: '2021 — 2022' },
    { name: 'Belarusian National Technical University', degree: 'Manager-economist', when: '2005 — 2010' },
  ],
};

export const common: Record<Lang, CvCommon> = { ru, en };

export const variants: Record<string, CvVariant> = {
  'ru-migration': {
    lang: 'ru',
    docTitle: 'Кондратюк Виктор — Frontend (ExtJS, Vue, React)',
    tagline: 'Frontend-разработчик · ExtJS → Vue / React · Java',
    summary:
      'Frontend-разработчик, **почти 5 лет** в банковской СЭД (Нацбанк РБ и коммерческие банки). Основной стек — ExtJS: перенёс десятки экранов из десктопного клиента в веб-портал. Новые модули пишу на Vue 3 и React + TypeScript. Дорабатываю Java EE-бэкенд и SQL. Уверенно ориентируюсь в большой легаси-кодовой базе. Ищу проекты по развитию и переносу интерфейсов на современный стек. Рассматриваю позиции уровня Middle+ и Senior.',
    logisticsFirst: false,
  },
  'ru-logistics': {
    lang: 'ru',
    docTitle: 'Кондратюк Виктор — Frontend + логистика',
    tagline: 'Frontend-разработчик · 10 лет в международной логистике',
    summary:
      'Frontend-разработчик: **почти 5 лет** в банковской СЭД и **10 лет** в международной экспедиции автогрузов. Понимаю перевозку изнутри и говорю с диспетчерами и заказчиками на одном языке. Ищу продукты для логистики: TMS, телематика, биржи грузов, системы экспедиторов. Рассматриваю позиции уровня Middle+ и Senior.',
    logisticsFirst: true,
  },
  'en-migration': {
    lang: 'en',
    docTitle: 'Viktor Kondratsiuk — Frontend (ExtJS, Vue, React)',
    tagline: 'Frontend Engineer · ExtJS → Vue / React · Java',
    summary:
      'Frontend developer with **nearly 5 years** on a banking EDMS (National Bank of Belarus and commercial banks). Core stack is ExtJS: I moved dozens of screens from the desktop client to the web portal. I build new modules in Vue 3 and React + TypeScript and extend the Java EE backend and SQL. At home in a large legacy codebase. Looking for projects that evolve and migrate interfaces to a modern stack. Open to Middle+ and Senior roles.',
    logisticsFirst: false,
  },
  'en-logistics': {
    lang: 'en',
    docTitle: 'Viktor Kondratsiuk — Frontend + logistics',
    tagline: 'Frontend Engineer · 10 years in international logistics',
    summary:
      'Frontend developer with **nearly 5 years** on a banking EDMS and **10 years** as an international road freight forwarder. I know freight from the inside and speak the same language as dispatchers and shippers. Looking for logistics products: TMS, telematics, freight marketplaces, forwarder systems. Open to Middle+ and Senior roles.',
    logisticsFirst: true,
  },
};
