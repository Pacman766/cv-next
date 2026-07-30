import type { CVData } from './types';

const content: CVData = {
  profile: {
    name: 'Viktor Kondratsiuk',
    role: 'Frontend Developer',
    location: 'Minsk, Belarus',
    email: '3334976@gmail.com',
    phone: '+375 29 766 04 37',
    telegram: 'viktor_kondratsiuk',
    linkedin: 'viktor-kondratsiuk',
    github: 'Pacman766',
    photo: '/uploads/VIK.jpg',
    available: true,
    availabilityNote: 'Open to remote, hybrid or on-site — worldwide',
    cvFile: '/resume',
  },
  hero: {
    titleLines: [
      "Hi, I'm Viktor.",
      'I build _scalable_',
      'web applications.',
    ],
    subtitle:
      'Frontend Developer with **4+ years** of experience crafting high-performance frontends with JavaScript, TypeScript, React/Next.js and Vue — currently helping a banking-sector EDMS scale at [Isida-Informatica](#experience).',
    stats: [
      { num: '4+', label: ['Years building', 'for production'] },
      { num: 'EDMS', label: ['Banking-sector', 'at scale'] },
      { num: 'B2', label: ['English —', 'fluent in writing'] },
      { num: 'Remote', label: ['Worldwide,', 'or relocation'] },
    ],
  },
  about: {
    heading: 'A frontend developer who cares about the seams.',
    lead: 'I build scalable, high-performance web applications using JavaScript (ES6+), TypeScript, React, Next.js, Vue and Java. I expertly manage internal front-end logic — from component architecture and state management to API integration. Believing that product reliability lies in the details, I deeply optimize the performance of every solution.',
    points: [
      '**Component-driven.** Reusable UI patterns, modular architecture, design-system thinking.',
      '**State & data.** Redux Toolkit, RTK Query, Context API, TanStack Query, Apollo.',
      '**Performance.** Lazy loading, memoization, code-splitting, render profiling.',
      '**Quality.** ESLint, Prettier, Vitest, Playwright, Cypress — clean, maintainable code.',
      '**Full-cycle.** Java EE backends, REST API design, CI/CD with TeamCity, Git.',
    ],
  },
  skills: {
    heading: 'The toolbox.',
    subtitle: 'Grouped by where they actually live in my day-to-day.',
    groups: [
      {
        title: 'Languages',
        items: ['JavaScript (ES6, ES8)', 'TypeScript', 'Java EE (MVC, JPA, REST API)'],
      },
      {
        title: 'Frontend frameworks',
        items: [
          'React — Hooks, Context, Router v6, Suspense, Error Boundaries',
          'Next.js',
          'Vue 2 / 3, Vuex, Pinia',
          'ExtJS (Sencha)',
        ],
      },
      {
        title: 'State & data',
        items: [
          'Redux, Redux Toolkit, RTK Query',
          'React Query / TanStack Query',
          'GraphQL (Apollo)',
          'REST · Axios · JWT',
        ],
      },
      {
        title: 'Styling & UI',
        items: [
          'HTML5, CSS, SCSS/SASS, CSS Modules',
          'Tailwind, Styled Components',
          'Material UI, Ant Design, Vuetify · Figma',
        ],
      },
      {
        title: 'Build & quality',
        items: [
          'Vite, Webpack',
          'ESLint, Prettier',
          'Vitest, Playwright, Cypress',
          'Git · TeamCity (CI/CD)',
        ],
      },
      {
        title: 'Backend & CMS',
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
    heading: "Where I've been shipping.",
    roles: [
      {
        title: 'Middle Web Developer',
        when: 'Apr 2024 — Present',
        org: 'Isida-Informatica, LLC · Minsk, Belarus',
        stack: 'JS · ExtJS · React/Next.js · Java',
        current: true,
        summary:
          'Lead development and optimization of core EDMS modules for the banking sector — scalability, security, and high performance.',
        bullets: [
          'Built the Scan Session and Advanced Search modules, shipped to **10+ banking clients** running 500—4,000 end users per deployment.',
          'Refactored **~6,000 lines** of legacy frontend to modern ES6+ and a modular architecture; introduced React, Next.js, TypeScript and reusable UI patterns.',
          'Established state-management patterns (Redux Toolkit, RTK Query, Context API) and code-quality tooling (ESLint, Prettier); mentor a junior developer through code review and pairing.',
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
        when: 'Apr 2022 — Apr 2024',
        org: 'Isida-Informatica, LLC · Minsk, Belarus',
        stack: 'JS · ExtJS · Vue.js · Java',
        summary:
          'Built full-stack features for a large-scale electronic document management system used in banking.',
        bullets: [
          'Developed and maintained backend functionality in Java — document workflows and integrations.',
          'Conducted code reviews and resolved production bugs across frontend and backend layers.',
        ],
        chips: ['ExtJS', 'Vue.js', 'Vuetify', 'Java', 'REST', 'SQL', 'SVN', 'Webpack', 'Vitest'],
      },
    ],
  },
  projects: {
    heading: "Three modules I'm proud of.",
    items: [
      {
        title: 'Scan Session',
        when: 'Jan 2025 — Mar 2025',
        role: 'Middle Web Developer',
        lead: 'A Chrome-like document scanning module with zoom, rotation, fit-to-height/width, and page deletion. Synchronized scrolling and selection between sidebar and main viewer via Intersection Observer. A Chrome extension paired with a companion desktop app bridged the web session to the scanner hardware — a browser can\'t access devices directly, so commands flowed through the extension into the desktop app and scanned pages streamed back into the session in real time.',
        resumeLead: 'A document-scanning module with zoom, rotation, fit-to-page and page deletion, plus scroll and selection synced between sidebar and viewer. Since a browser cannot reach scanner hardware directly, a Chrome extension paired with a companion desktop app bridged the session to the device and streamed scanned pages back in real time.',
        did: [
          'Designed the full scanning workflow with persistent state via React Hooks & Context API.',
          'Built advanced manipulation (zoom, rotate, delete, fit) with optimized re-renders via `React.memo` and `useCallback`.',
          'Modular UI with React Bootstrap, Tailwind, Styled Components.',
          'RTK Query for caching and real-time backend sync.',
          'Refactored core logic to TypeScript; configured Vite, ESLint, Prettier.',
          'Designed REST endpoints alongside backend; defined Java EE data models.',
        ],
        stack: ['React', 'TypeScript', 'RTK Query', 'Tailwind', 'Styled Components', 'Axios', 'Vite', 'Java EE'],
      },
      {
        title: 'Advanced Search Session — EDMS',
        when: 'Apr 2024 — May 2024',
        role: 'Middle Web Developer',
        lead: 'A comprehensive search inside the EDMS that lets users build fully customized queries on flexible criteria. Each field is generated dynamically based on document class, user role, access permissions, and search-form context (resolution issuance, mailing, archiving, etc.). Users construct SQL-like queries with _contains / starts with / does not include / and / or / except_, save and load templates, merge results, and navigate search history.',
        resumeLead: 'A query builder inside the EDMS where every field is generated dynamically from document class, user role, access rights and form context. Users compose SQL-like queries with _contains / starts with / and / or / except_, save and reuse templates, merge results and revisit search history.',
        did: [
          'Refactored and optimized the existing search engine for speed, scalability, and maintainability.',
          'Dynamic field generation based on document class, role, and access rights.',
          'Query builder with logical operators and advanced combinations.',
          'Custom template save/load and result-merging UX.',
          'Search-history navigation that lets users revisit and modify past queries.',
          'Cross-module data exchange via REST API.',
        ],
        stack: ['JavaScript', 'ExtJS', 'REST API', 'SQL', 'Java EE'],
      },
      {
        title: 'Document Linking Module',
        when: 'Apr 2023 — May 2023',
        role: 'Junior Web Developer',
        lead: 'A dynamic linking module with access control, context-aware UI rendering, and robust link management — clipboard integration for quick copy-paste, permission enforcement for secure operations, and tools for moving/deleting links to streamline document workflows.',
        resumeLead: 'A document-linking module with permission-aware rendering and clipboard integration for quick copy-paste of links. The UI adapts to session type, with tools for moving and deleting links.',
        did: [
          'Clipboard integration for seamless copy-paste of document links with short descriptions and quick-access buttons.',
          'Permission validation before all copy, paste, and rendering actions.',
          'Context-aware UI that adapts to session type — registration, main, creation.',
          'Link movement and deletion within sessions for better organization.',
        ],
        stack: ['JavaScript', 'Vue.js', 'Java', 'REST API'],
      },
    ],
    sideHeading: 'Side projects, built on my own time.',
    sideItems: [
      {
        title: 'Storyblok to Payload Migration',
        when: '2026',
        role: 'Personal project',
        lead: 'A Turborepo monorepo demonstrating a full headless-CMS migration from Storyblok to Payload CMS v3. A Node script maps Storyblok content models and entries onto typed Payload collections, while a Next.js 16 frontend keeps the Storyblok Visual Editor and webhook-driven ISR. Architectural decisions are recorded as ADRs.',
        resumeLead: 'A Turborepo monorepo demonstrating a full headless-CMS migration from Storyblok to Payload CMS v3. A Node script maps Storyblok models onto typed Payload collections, while a Next.js 16 frontend keeps the Visual Editor and webhook-driven ISR; trade-offs are recorded as ADRs.',
        did: [
          'Built a migration script mapping Storyblok models to typed Payload collections — Lexical rich text, media, and relations.',
          'Structured as a Turborepo monorepo (web / cms / migration) with npm workspaces.',
          'Next.js 16 App Router frontend with Storyblok Visual Editor and webhook-based ISR revalidation.',
          'Documented key trade-offs as ADRs.',
        ],
        stack: ['Next.js 16', 'TypeScript', 'Payload CMS v3', 'Storyblok', 'PostgreSQL', 'Turborepo', 'Node.js'],
        repo: 'https://github.com/Pacman766/storyblok-payload-migration',
        demo: 'https://storyblok-payload-migration.vercel.app',
      },
      {
        title: 'Chainline',
        when: '2026',
        role: 'Personal project',
        lead: 'An end-to-end Next.js 15 + Payload CMS v3 application exploring production headless-commerce patterns: typed collections with access control, a Lexical editor with custom blocks, a Stripe payment flow, and a full automated test suite — all dockerized for local development.',
        resumeLead: 'A Next.js 15 + Payload CMS v3 app built on production headless-commerce patterns: typed collections with access control, a Lexical editor with custom blocks, a Stripe payment flow, automated tests and Docker.',
        did: [
          'Custom Payload collections with typed access-control rules and a Lexical editor with custom block types.',
          'Stripe payment flow with Vercel Blob storage and Resend transactional email.',
          'Full coverage: Vitest integration tests + Playwright E2E.',
          'Dockerized local environment via docker-compose.',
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
      degree: 'JavaScript / Frontend Development',
    },
    {
      name: 'Udemy',
      when: '2020 — 2022',
      degree: 'JavaScript, React, Redux · Java',
    },
    {
      name: 'Belarusian National Technical University',
      when: '2005 — 2010',
      degree: 'Manager-economist',
    },
  ],
  earlierCareer: {
    heading: 'Earlier career',
    when: '2010 — 2021',
    lines: [
      'Logistics Specialist — Mirtransport LTD (2014—2021) · Torgovy Rezerv LTD (2011—2014)',
      'Manager of Sales — Autolightexpress (2010—2011)',
    ],
    note: 'Moved into development in 2021 — Rolling Scopes School and self-study alongside a full-time job, then full-time engineering from April 2022.',
  },
  languages: [
    { name: 'English', level: 'B2 · Upper-Intermediate', pct: 75 },
    { name: 'Russian', level: 'Native', pct: 100 },
  ],
  contact: {
    heading: "Let's build something.",
    subtitle: 'The fastest way to reach me is email or Telegram. I usually reply within a day.',
  },
  ui: {
    nav: {
      downloadCV: 'Download CV',
      navAbout: 'About',
      navSkills: 'Skills',
      navExperience: 'Experience',
      navProjects: 'Projects',
      navContact: 'Contact',
    },
    hero: {
      ctaWork: 'See selected work',
      ctaContact: 'Get in touch',
    },
    kickers: {
      kickerAbout: '01 — About',
      kickerSkills: '02 — Skills',
      kickerExperience: '03 — Experience',
      kickerProjects: '04 — Selected projects',
      kickerEducation: '05 — Education',
      kickerLanguages: '06 — Languages',
      kickerContact: '07 — Contact',
    },
    sections: {
      educationTitle: 'Education.',
      languagesTitle: 'Languages.',
    },
    contactCTA: {
      emailBtn: 'Email me',
      downloadBtn: 'Download CV (PDF)',
    },
    resume: {
      toolbarHint:
        'Resume preview · A4 · Choose **"Save as PDF"** as destination, then turn off **"Headers and footers"** in More settings',
      backBtn: 'Back to site',
      printBtn: 'Print / Save as PDF',
      printBtnShort: 'Save as PDF',
    },
    footer: {
      footerCredit: 'Crafted with care · Last updated {date}',
    },
  },
};

export default content;
