export const SITE = {
  name: 'Manish Sahni',
  shortName: 'Manish',
  url: 'https://portfolio.manishsahni.dev',
  email: 'manishsahni982@gmail.com',
  resume: {
    file: '/Manish_Sahni_MERN_Resume.pdf',
    filename: 'Manish_Sahni_MERN_Resume.pdf',
  },
} as const

export const SEO = {
  title: 'Manish Sahni | MERN Stack Developer',
  description: 'MERN Stack developer specializing in React.js, Node.js, TypeScript, MongoDB, and scalable full-stack applications.',
  keywords: [
    'MERN Stack Developer',
    'React.js',
    'Node.js',
    'TypeScript',
    'Full Stack Developer',
    'Software Engineer',
    'MongoDB',
    'Express.js',
    'Redux Toolkit',
    'Docker',
  ],
  openGraph: {
    title: 'Manish Sahni – MERN Stack Developer',
    description: 'MERN Stack developer specializing in React.js, Node.js, TypeScript, MongoDB, and scalable full-stack applications.',
    siteName: 'Manish Sahni Portfolio',
    image: '/og-image.png',
    imageWidth: 1200,
    imageHeight: 630,
    locale: 'en_US',
    type: 'website' as const,
  },
  twitter: {
    card: 'summary_large_image' as const,
    title: 'Manish Sahni | MERN Stack Developer',
    description: 'MERN Stack developer specializing in React.js, Node.js, TypeScript, MongoDB, and scalable full-stack applications.',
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
  jobTitle: 'MERN Stack Developer / Full Stack Engineer',
  knowsAbout: [
    'React.js',
    'Node.js',
    'Express.js',
    'TypeScript',
    'MongoDB',
    'PostgreSQL',
    'Redis',
    'Docker',
    'AWS',
  ],
} as const
