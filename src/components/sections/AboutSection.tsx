'use client'
import ScrollReveal from '@/components/ui/ScrollReveal'
import SectionHeading from '@/components/ui/SectionHeading'
import { Code2, Database, Boxes, Cpu } from 'lucide-react'
import { ABOUT } from '@/constants'

const iconMap: Record<string, React.ReactNode> = {
  Code2: <Code2 size={24} />,
  Database: <Database size={24} />,
  Boxes: <Boxes size={24} />,
  Cpu: <Cpu size={24} />,
}

const highlight = (text: string, terms: string[]) => {
  const regex = new RegExp(`(${terms.join('|')})`, 'g')
  return text.split(regex).map((part, i) =>
    terms.includes(part) ? <span key={i} className="text-white font-medium">{part}</span> : part
  )
}

const aboutParagraphs = [
  {
    text: 'Full Stack Developer with experience designing and developing scalable web applications using the MERN Stack (MongoDB, Express.js, React.js, Node.js) and TypeScript. Skilled in building responsive UIs, developing secure REST APIs, and managing databases including MongoDB and PostgreSQL.',
    highlights: ['MERN Stack', 'MongoDB', 'Express.js', 'React.js', 'Node.js', 'TypeScript'],
  },
  {
    text: 'Experienced in building full-stack desktop applications with Electron and React.js, integrating payment gateways (Stripe, Razorpay), and implementing enterprise-grade authentication systems including OAuth 2.0, Microsoft SSO, and Azure AD.',
    highlights: ['Electron', 'React.js', 'Stripe', 'Razorpay'],
  },
  {
    text: 'Passionate about technical problem-solving and creating high-performance full-stack applications with a focus on scalable architecture, modern frontend practices, and developer experience.',
    highlights: [],
  },
]

export default function AboutSection() {
  return (
    <section id="about" className="relative z-10 py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading title="About Me" subtitle={ABOUT.subtitle} />
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <ScrollReveal direction="left">
            <div className="space-y-4 text-zinc-400 leading-relaxed">
              {aboutParagraphs.map((p, i) => (
                <p key={i}>{highlight(p.text, p.highlights)}</p>
              ))}
            </div>
          </ScrollReveal>
          <ScrollReveal direction="right">
            <div className="grid grid-cols-2 gap-4">
              {ABOUT.focusCards.map((item, i) => (
                <div key={i} className="rounded-xl p-5 bg-white/5 border border-white/10 hover:border-primary/30 transition-colors">
                  <div className="text-primary mb-3">{iconMap[item.icon]}</div>
                  <h3 className="text-white font-semibold text-sm mb-1">{item.title}</h3>
                  <p className="text-zinc-500 text-xs">{item.desc}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
