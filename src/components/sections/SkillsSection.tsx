'use client'
import SectionHeading from '@/components/ui/SectionHeading'
import SkillCard from '@/components/ui/SkillCard'
import { skills } from '@/data/skills'
import { Server, Database, Monitor, Container, Brain } from 'lucide-react'
import { SKILLS } from '@/constants'

const categoryIcons: Record<string, React.ReactNode> = {
  backend: <Server size={22} />,
  database: <Database size={22} />,
  frontend: <Monitor size={22} />,
  devops: <Container size={22} />,
  ai: <Brain size={22} />,
}

export default function SkillsSection() {
  return (
    <section id="skills" className="relative z-10 py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading title="Skills & Technologies" subtitle={SKILLS.subtitle} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILLS.categories.map((cat, i) => {
            const categorySkills = skills.filter((s) => s.category === cat.key)
            return <SkillCard key={cat.key} category={cat.key} skills={categorySkills} icon={categoryIcons[cat.key]} index={i} />
          })}
        </div>
      </div>
    </section>
  )
}
