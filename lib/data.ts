export const personalInfo = {
  name: 'Faizan Muhammad',
  title: 'Software Engineer',
  subtitle: 'Frontend Developer',
  tagline:
    'Crafting performant, accessible web experiences with React & Next.js',
  email: 'faizan.mohammad.jutt@gmail.com',
  phone: '+923044665504',
  location: 'Lahore, Pakistan',
  linkedin: 'https://www.linkedin.com/in/faizan-muhammad-se',
  github: 'https://github.com/FaizanMuhammadSE',
  objective:
    'Passionate software engineer with 4+ years of experience building web applications and translating business requirements into clean, maintainable software solutions. Skilled at writing clear, concise code that is easy to maintain and troubleshoot.',
};

export const skills = {
  Frontend: [
    'React.js',
    'Next.js',
    'TypeScript',
    'JavaScript',
    'HTML5',
    'CSS3',
  ],
  'State & Data': ['Redux', 'SWR', 'Context API'],
  Testing: ['Cypress', 'Vitest', 'React Testing Library'],
  Tools: [
    'Git',
    'Azure DevOps',
    'Postman',
    'VS Code',
    'Jira',
    'Confluence',
    'Storybook',
  ],
  Other: [
    'SQL',
    'Express.js',
    'Microfrontends',
    'Feature Flagging',
    'Authorization',
  ],
};

export const experience = [
  {
    company: 'Confiz Limited',
    role: 'Software Engineer',
    period: 'July 2022 – Present',
    location: 'Lahore, Pakistan',
    type: 'Full-time',
    bullets: [
      "Built frontend features using Next.js, TypeScript, CSS, and MUI for a Fortune 500 client's health and drug data management platform.",
      'Designed and developed extensive reusable component libraries, published via Azure Artifacts for cross-team consumption.',
      'Architected and implemented Microfrontend solutions, enabling independent deployment and scaling of frontend modules.',
      'Implemented Authentication & Authorization flows and Feature Flagging systems for controlled rollouts.',
      'Set up and maintained Azure DevOps CI/CD pipelines for automated builds, testing, and deployments.',
      'Implemented reusable fetcher hooks with SWR, pagination, and caching strategies — significantly boosting response times.',
      'Led performance optimizations across the codebase and achieved 80%+ test coverage on all developed features.',
    ],
  },
];

export const projects = [
  {
    name: 'GPH Carbon',
    client: 'Walmart',
    description:
      "UI development for Walmart's Carbon application — a cloud-based re-envisioning of the GPH pharmacy management system.",
    bullets: [
      'Implemented UI modules for search, infinite scroll, detail pages, and add/edit drug data, associations, and packaging.',
      'Developed reusable React.js & Next.js components with comprehensive Cypress unit tests.',
      'Fixed critical bugs and provided ongoing post-production support.',
    ],
    tech: ['React.js', 'Next.js', 'TypeScript', 'Cypress', 'MUI'],
  },
  {
    name: 'Gen AI Capabilities',
    client: 'Confiz',
    description:
      "A SharePoint-based web platform built with SPX React, showcasing the company's AI offerings and highlighting key achievements in the AI space.",
    bullets: [
      'Built an interactive SharePoint site using SPX React to communicate AI capabilities to stakeholders.',
      'Presented AI products, services, and milestones in a clean, accessible interface.',
      'Collaborated with content and design teams to ensure accurate and engaging presentation.',
    ],
    tech: ['SPX React', 'SharePoint', 'TypeScript', 'CSS'],
  },
  {
    name: 'Coinfiz',
    client: 'Confiz',
    description:
      'A dual-mode platform (Admin + User) with Admin authentication and SSO for users — delivered under tight deadlines.',
    bullets: [
      'Achieved 85% unit test coverage using Vitest and React Testing Library.',
      'Delivered the full React user app in one week due to iOS app delays.',
      'Collaborated closely with the team to ship high-quality features under tight deadlines.',
    ],
    tech: ['React.js', 'TypeScript', 'Vitest', 'RTL', 'SSO'],
  },
  {
    name: 'Enterprise Supply Chain',
    client: 'Confiz',
    description:
      'Contributed from initial POC through full NextGen migration of an enterprise-level supply chain platform, rebuilt with a modern Microfrontend architecture.',
    bullets: [
      'Drove the migration from legacy system to a scalable NextGen Microfrontend architecture using React.js.',
      'Built and maintained a custom reusable component library shared across micro-apps.',
      'Implemented state management with Redux Toolkit and Redux Toolkit Query for efficient data fetching.',
      'Set up and maintained Azure Pipelines for CI/CD across multiple frontend modules.',
    ],
    tech: [
      'React.js',
      'Microfrontends',
      'Redux Toolkit',
      'RTK Query',
      'MUI',
      'Azure Pipelines',
    ],
  },
];

export const education = {
  institution: 'Punjab University College of Information Technology',
  degree: 'Bachelor of Science, Software Engineering',
  period: 'September 2018 – June 2022',
  gpa: '3.51 / 4.0',
};

export const certifications = [
  {
    name: 'React – The Complete Guide 2024 (incl. React Router & Redux)',
    issuer: 'Udemy',
  },
  {
    name: 'Next.js 14 & React – The Complete Guide',
    issuer: 'Udemy',
  },
  {
    name: 'Problem Solving',
    issuer: 'HackerRank',
  },
];

export const awards = [
  {
    title: 'High Flyer Award',
    org: 'Confiz Limited',
    description:
      'Recognized as a high performer for outstanding impact and delivery.',
  },
  {
    title: 'Value Champion Award',
    org: 'Confiz Limited',
    description:
      'Awarded for exceptional contributions to the team and client projects.',
  },
];

export const stats = [
  { label: 'Years Experience', value: '4+' },
  { label: 'Projects Delivered', value: '10+' },
  { label: 'Test Coverage', value: '90%+' },
  { label: 'Fortune 500 Client', value: '1' },
];

export const blogs = [
  {
    title: 'System Design Journey — Chapter 4: Latency vs. Throughput',
    description:
      'Demystifying one of the most common misconceptions in performance optimization: Latency (time to process a request) vs. Throughput (requests processed over time).',
    date: 'July 2026',
    readTime: '2 min read',
    url: 'https://medium.com/@jutt41697/system-design-journey-chapter-4-latency-vs-throughput-40ca652f9bf3',
    tags: [
      'System Design',
      'Performance Tuning',
      'Latency',
      'Throughput',
      'Software Architecture',
    ],
  },
  {
    title:
      'System Design Journey — Chapter 3: The Four Pillars of a Good System',
    description:
      'Building a successful system isn’t just about making it work — it’s about making it work well. Exploring the trade-offs between the four fundamental pillars: Scalability, Availability, Reliability, and Maintainability.',
    date: 'July 2026',
    readTime: '2 min read',
    url: 'https://medium.com/@jutt41697/system-design-journey-chapter-3-the-four-pillars-of-a-good-system-37f0826b71a9',
    tags: [
      'System Design',
      'Scalability',
      'Reliability',
      'Availability',
      'Maintainability',
    ],
  },
  {
    title:
      'System Design Journey — Chapter 2: Functional vs. Non-Functional Requirements',
    description:
      'Don’t jump to the solution before understanding the problem. Understanding the crucial distinction between what a system should do (functional) versus how well it should perform (non-functional) before writing any code.',
    date: 'July 2026',
    readTime: '1 min read',
    url: 'https://medium.com/@jutt41697/system-design-journey-chapter-2-functional-vs-non-functional-requirements-36582233ee92',
    tags: [
      'System Design',
      'Software Architecture',
      'System Requirements',
      'Distributed Systems',
    ],
  },
  {
    title:
      'From Software Engineer to System Designer — Complete Learning Roadmap',
    description:
      'A comprehensive, step-by-step roadmap to transition your career from writing software into designing highly scalable, reliable, and fault-tolerant distributed systems.',
    date: 'July 2026',
    readTime: '8 min read',
    url: 'https://medium.com/p/19e608b7fa00?postPublishedType=initial',
    tags: [
      'System Design',
      'Software Engineering',
      'Career Growth',
      'Distributed Systems',
    ],
  },
];
