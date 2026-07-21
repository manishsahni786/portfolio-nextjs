import { SITE } from './site'

export const CONTACT = {
  subtitle: "Have a project in mind or just want to say hi? Let's connect.",
  intro:
    "I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Feel free to reach out!",
  links: [
    {
      icon: 'Mail',
      label: 'Email',
      value: SITE.email,
      href: `mailto:${SITE.email}`,
    },
    {
      icon: 'Github',
      label: 'GitHub',
      value: 'manishsahni786',
      href: 'https://github.com/manishsahni786',
    },
    {
      icon: 'Linkedin',
      label: 'LinkedIn',
      value: 'manish-sahni-359070293',
      href: 'https://linkedin.com/in/manish-sahni-359070293',
    },
  ] as const,
} as const

export const CONTACT_FORM = {
  fields: [
    { field: 'name', label: 'Name', type: 'text' },
    { field: 'email', label: 'Email', type: 'email' },
    { field: 'subject', label: 'Subject', type: 'text' },
  ] as const,
  textarea: {
    field: 'message',
    label: 'Your message',
    placeholder: 'Your message',
    rows: 4,
  },
  submit: {
    label: 'Send Message',
    sending: 'Sending...',
    icon: 'Send',
    sendingIcon: 'Loader2',
  },
  success: {
    title: 'Message Sent!',
    description: "Thank you for reaching out. I'll get back to you as soon as possible.",
    icon: '✓',
  },
} as const

export const CONTACT_EMAIL = {
  service: 'gmail',
  templateDir: 'email-templates',
  templateExtension: '.ejs',
  templates: {
    notification: 'notification',
    confirmation: 'confirmation',
  },
  subjectPrefix: '[Portfolio] ',
  confirmationSubject: (name: string) => `Thank you for reaching out, ${name}!`,
  newlineReplacement: '<br>',
} as const

export const CONTACT_VALIDATION = {
  required: (field: string) => `${field} is required`,
  allFieldsRequired: 'All fields are required',
  invalidEmail: 'Invalid email',
  failedToSend: 'Failed to send message',
  emailRegex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  fieldLabels: {
    name: 'Name',
    email: 'Email',
    subject: 'Subject',
    message: 'Message',
  } as const,
} as const
