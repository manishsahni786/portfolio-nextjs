export const HERO = {
  greeting: "Hi, I'm",
  name: 'Manish Sahni',
  typingWords: ['Backend Developer', 'Node.js Engineer', 'AI Enthusiast', 'Software Engineer'],
  tagline: 'Building scalable systems, microservices, and AI-powered applications.',
  buttons: {
    projects: { label: 'View Projects', icon: 'ArrowDown' as const },
    resume: { label: 'Download Resume', icon: 'FileDown' as const },
    contact: { label: 'Contact Me', icon: 'Mail' as const },
  },
} as const

export const ABOUT = {
  subtitle: 'Passionate about building robust backend systems and exploring AI/LLM technologies.',
  paragraphs: [
    'Highly motivated Software Engineer with experience in backend development using Node.js, TypeScript, and Go. Skilled in designing scalable APIs, integrating marketing automation tools, and managing databases including MongoDB and PostgreSQL.',
    'Experienced in building robust systems with Microservices architecture, Docker, and Redis, alongside a unique background in Unity 3D game development.',
    'Passionate about technical problem-solving and creating high-performance full-stack applications with a focus on scalable backend architecture, AI/LLM integration, and developer experience.',
  ],
  focusCards: [
    { icon: 'Code2', title: 'Backend', desc: 'Node.js, NestJS, Express, Go' },
    { icon: 'Database', title: 'Databases', desc: 'MongoDB, PostgreSQL, Redis, Firebase' },
    { icon: 'Boxes', title: 'DevOps', desc: 'Docker, AWS, CI/CD' },
    { icon: 'Cpu', title: 'AI/LLM', desc: 'OpenAI, RAG, LLM Integration' },
  ],
} as const

export const SKILLS = {
  subtitle: 'Technologies I work with on a daily basis to build production-ready applications.',
  categories: [
    { key: 'backend', label: 'Backend' },
    { key: 'database', label: 'Databases' },
    { key: 'frontend', label: 'Frontend' },
    { key: 'devops', label: 'DevOps & Tools' },
    { key: 'ai', label: 'AI / LLM' },
  ] as const,
} as const

export const PROJECTS = {
  subtitle: 'A selection of projects that showcase my technical skills and problem-solving abilities.',
  filters: [
    { key: 'all', label: 'All' },
    { key: 'backend', label: 'Backend' },
    { key: 'ai', label: 'AI' },
    { key: 'fullstack', label: 'Full-Stack' },
  ] as const,
} as const

export const EXPERIENCE = {
  subtitle: 'My professional journey building scalable systems.',
} as const

export const EDUCATION = {
  subtitle: 'My academic background and coursework.',
  courseworkLabel: 'Relevant Coursework',
} as const

export const FOOTER = {
  builtWith: 'Built with Next.js, TypeScript & Framer Motion',
  copyright: (year: number) => `© ${year} Manish Sahni. All rights reserved.`,
} as const

export const LOGO = {
  prefix: '<',
  suffix: ' />',
  tag: 'Manish',
} as const
