import type { CVData } from './types';

const content: CVData = {
  profile: {
    name: 'Viktor Kondratsiuk',
    role: 'Frontend Developer · Middle+ / Senior',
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
      'Frontend Developer with **4.5 years** of experience crafting high-performance frontends with JavaScript, TypeScript, React/Next.js and Vue — currently helping a banking-sector EDMS scale at [Isida-Informatica](#experience).',
    stats: [
      { num: '4.5', label: ['Years building', 'for production'] },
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
        title: 'Senior Web Developer',
        when: 'Jul 2026 — Present',
        org: 'Isida-Informatica, LLC · Minsk, Belarus',
        stack: 'TypeScript · Vue 3 · React · ExtJS · Java EE',
        current: true,
        summary:
          'Own core modules of a banking EDMS from requirements to production: design the solution, agree contracts with the backend and adjacent systems, and drive rollout to clients.',
        bullets: [
          'Leading **AI adoption in the EDMS** on top of the daiger RAG service: from agreeing the contract with the service team to storage, background generation and UI.',
          '**AI search** UI over document content: hybrid search, cited answers, a jump to the matched fragment in the PDF.',
          'Code reviews and mentoring a junior developer.',
        ],
        chips: ['TypeScript', 'Vue 3', 'React', 'ExtJS', 'Tailwind', 'Java EE', 'Hibernate', 'MSSQL', 'REST', 'Vite', 'Vitest', 'Playwright'],
      },
      {
        title: 'Middle Web Developer',
        when: 'Apr 2024 — Jul 2026',
        org: 'Isida-Informatica, LLC · Minsk, Belarus',
        stack: 'TypeScript · ExtJS · Vue 3 · React · Java EE',
        summary:
          'Built core modules of a banking EDMS and integrations with adjacent systems, from the frontend to Java EE feature work.',
        bullets: [
          'Designed and built the **Scan Session** and **Advanced Search** modules, running at **10+ banking clients** with 500—4,000 users each.',
          'Integrations with government and adjacent systems (**SMDO**, **EIS KVP**, electronic document workflow): REST contracts, Java EE feature work.',
          'Moved the legacy frontend to a modern stack: new modules in **Vue 3 and React + TypeScript**, shared code-quality tooling (ESLint, Prettier).',
        ],
        chips: ['TypeScript', 'React', 'Vue 3', 'Vuetify', 'ExtJS', 'Java EE', 'SQL', 'REST', 'Vite', 'ESLint'],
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
    heading: 'Projects',
    items: [
      {
        title: 'AI in document workflow (daiger)',
        when: 'Jul 2026 — Present',
        role: 'Senior Web Developer',
        lead: 'Bringing AI into the EDMS on top of the daiger RAG service. First step: automatic annotations, where a document summary is generated on its own and shown in the card, viewer and document list. Next: full AI search over document content, with hybrid full-text and vector search, cited answers and a jump to the matched fragment in the PDF.',
        resumeLead: 'AI in the EDMS built on the daiger RAG service: automatic document annotations in the card, viewer and list; next step is AI search over content with cited answers and a jump to the fragment in the PDF.',
        did: [
          'Integrated the portal with daiger: annotations are generated in the background when a document is saved.',
          'Annotations in the document card, viewer and list.',
          'Annotations bound to the document on registration from the adjacent electronic document workflow system.',
          'AI search UI: hybrid search, cited answers, highlighting the fragment in the PDF.',
        ],
        stack: ['ExtJS', 'Vue 3', 'TypeScript', 'Tailwind', 'Java EE', 'Hibernate', 'MSSQL', 'REST'],
      },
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
        title: 'SMDO Session',
        when: 'Nov 2025 — Jul 2026',
        role: 'Middle Web Developer',
        lead: 'A new working session for documents from SMDO, the government inter-agency document exchange system. Registrars see incoming documents, preview them with files and digital signatures, and register them in the EDMS: the card is filled in automatically and duplicates are caught before registration.',
        resumeLead: 'A session for documents from the SMDO government system: incoming list, preview with files and digital signatures, registration in the EDMS with auto-filled cards and duplicate checks.',
        did: [
          'Built the session from scratch: structure, loading documents from SMDO, list refresh, multi-select and moving.',
          'Document preview with files and signatures (Java EE backend).',
          'Registration in the EDMS with auto-filled cards and duplicate checks.',
          'Server-side sorting, dedicated handling of joint decisions and contracts.',
        ],
        stack: ['JavaScript', 'ExtJS', 'Java EE', 'REST'],
      },
      {
        title: 'Archive',
        when: 'Jun 2025 — Nov 2025',
        role: 'Middle Web Developer',
        lead: 'The EDMS archive module: tracking records and document copies across their whole lifecycle, from registration in the archive to transfer, withdrawal and write-off. Full-cycle development: ExtJS UI, server logic and access checks in Java EE.',
        resumeLead: 'EDMS archive: tracking records and document copies through registration, transfer, withdrawal, write-off and copy holders. Frontend and server logic.',
        did: [
          'Archive UI: record registry and a record card with navigation between records.',
          'Transfer, withdrawal and write-off of records on the frontend and server, with access checks.',
          'Tracking copy holders and issuing copies, linked to resolutions.',
          'Registry journal, attachments and attaching missing files.',
        ],
        stack: ['JavaScript', 'ExtJS', 'Java EE', 'REST', 'SQL'],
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
      ctaWork: 'See production work',
      ctaContact: 'Get in touch',
    },
    kickers: {
      kickerAbout: '01 — About',
      kickerSkills: '02 — Skills',
      kickerExperience: '03 — Experience',
      kickerProjects: '04 — Production projects',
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
