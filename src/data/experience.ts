import { Experience } from '@/types'

export const experiences: Experience[] = [
  {
    company: 'Wits Innovation Lab',
    role: 'Assistant Software Engineer',
    duration: 'Sep 2024 – Feb 2026',
    achievements: [
      'Developed and integrated the EventBooth & Campaign Tool backend, leveraging Oracle Eloqua for marketing automation and designing custom data objects to manage leads effectively.',
      'Engineered the Plan IT V3 project management backend using Node.js and TypeScript, implementing Scalable APIs and Aggregation Pipelines in MongoDB for efficient workflow tracking.',
      'Architected the backend for the CCAI chatbot utilizing Firebase for real-time interaction handling and seamless data synchronization.',
      'Contributed to the ONDC SRV Specifications project by designing UI components and integrating Swagger UI to ensure robust API documentation and standardization.',
      'Collaborated on the Blast Golf POC, a Unity 3D-based game, focusing on C# scripting and cross-functional integration within the gaming environment.',
      'Applied modern backend practices including Microservices architecture, Docker containerization, and Redis caching to optimize system performance and reliability.',
      'Implemented secure authentication flows using Google OAuth 2.0 and Microsoft SSO, ensuring enterprise-grade security across multiple internal tools.',
    ],
    tech: ['Node.js', 'TypeScript', 'MongoDB', 'Redis', 'Docker', 'Oracle Eloqua', 'Firebase', 'OAuth 2.0', 'Microservices', 'Unity'],
  },
]
