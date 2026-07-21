export const HERO = {
  greeting: "Hi, I'm",
  name: 'Manish Sahni',
  typingWords: ['MERN Stack Developer', 'Full Stack Developer', 'AI Enthusiast', 'Software Engineer'],
  tagline: 'Building scalable full-stack applications with React, Node.js, and MongoDB.',
  buttons: {
    projects: { label: 'View Projects', icon: 'ArrowDown' as const },
    resume: { label: 'Download Resume', icon: 'FileDown' as const },
    contact: { label: 'Contact Me', icon: 'Mail' as const },
  },
} as const

export const ABOUT = {
  subtitle: 'Passionate about building full-stack applications with the MERN stack and exploring AI/LLM technologies.',
  paragraphs: [
    'Full Stack Developer with experience designing and developing scalable web applications using the MERN Stack (MongoDB, Express.js, React.js, Node.js) and TypeScript. Skilled in building responsive UIs, developing secure REST APIs, and managing databases including MongoDB and PostgreSQL.',
    'Experienced in building full-stack desktop applications with Electron and React.js, integrating payment gateways (Stripe, Razorpay), and implementing enterprise-grade authentication systems including OAuth 2.0, Microsoft SSO, and Azure AD.',
    'Passionate about technical problem-solving and creating high-performance full-stack applications with a focus on scalable architecture, modern frontend practices, and developer experience.',
  ],
  focusCards: [
    { icon: 'Code2', title: 'Frontend', desc: 'React.js, Next.js, Redux Toolkit, Tailwind' },
    { icon: 'Database', title: 'Backend', desc: 'Node.js, Express.js, MongoDB, PostgreSQL' },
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
