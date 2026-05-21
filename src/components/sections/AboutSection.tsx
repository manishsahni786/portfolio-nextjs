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
    text: 'Highly motivated Software Engineer with experience in backend development using Node.js, TypeScript, and Go. Skilled in designing scalable APIs, integrating marketing automation tools, and managing databases including MongoDB and PostgreSQL.',
    highlights: ['Node.js', 'TypeScript', 'Go'],
  },
  {
    text: 'Experienced in building robust systems with Microservices architecture, Docker, and Redis, alongside a unique background in Unity 3D game development.',
    highlights: ['Microservices'],
  },
  {
    text: 'Passionate about technical problem-solving and creating high-performance full-stack applications with a focus on scalable backend architecture, AI/LLM integration, and developer experience.',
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
