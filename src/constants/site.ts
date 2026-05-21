export const SITE = {
  name: 'Manish Sahni',
  shortName: 'Manish',
  url: 'https://portfolio.manishsahni.dev',
  email: 'manishsahni982@gmail.com',
  resume: {
    file: '/resume.pdf',
    filename: 'Manish_Sahni_Resume.pdf',
  },
} as const

export const SEO = {
  title: 'Manish Sahni | Backend Developer & Node.js Engineer',
  description: 'Backend developer specializing in Node.js, TypeScript, NestJS, microservices, and AI/LLM applications. Building scalable systems & AI apps.',
  keywords: [
    'Backend Developer',
    'Node.js',
    'TypeScript',
    'NestJS',
    'AI Engineer',
    'Software Engineer',
    'MongoDB',
    'Redis',
    'Docker',
  ],
  openGraph: {
    title: 'Manish Sahni – Backend Developer',
    description: 'Backend developer specializing in Node.js, TypeScript, NestJS, microservices, and AI/LLM applications.',
    siteName: 'Manish Sahni Portfolio',
    image: '/og-image.png',
    imageWidth: 1200,
    imageHeight: 630,
    locale: 'en_US',
    type: 'website' as const,
  },
  twitter: {
    card: 'summary_large_image' as const,
    title: 'Manish Sahni | Backend Developer',
    description: 'Backend developer specializing in Node.js, TypeScript, NestJS, microservices, and AI/LLM applications.',
  },
  robots: {
    index: true,
    follow: true,
  },
} as const

export const PERSON_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Manish Sahni',
  url: 'https://portfolio.manishsahni.dev',
  email: 'manishsahni982@gmail.com',
  jobTitle: 'Backend Developer / Node.js Engineer',
  knowsAbout: [
    'Node.js',
    'TypeScript',
    'NestJS',
    'Microservices',
    'MongoDB',
    'PostgreSQL',
    'Redis',
    'Docker',
    'AWS',
  ],
} as const
