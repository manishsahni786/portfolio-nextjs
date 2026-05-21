'use client'

import { motion } from 'framer-motion'
import { Skill } from '@/types'
import ScrollReveal from './ScrollReveal'
import { SKILL_CATEGORY_COLORS, SKILL_BAR_COLORS } from '@/constants'

interface SkillCardProps {
  category: string
  skills: Skill[]
  icon: React.ReactNode
  index: number
}

export default function SkillCard({ category, skills, icon, index }: SkillCardProps) {
  return (
    <ScrollReveal delay={index * 0.1}>
      <motion.div
        className={`rounded-xl p-6 bg-gradient-to-br ${SKILL_CATEGORY_COLORS[category] || 'from-white/5 to-white/5'} border backdrop-blur-sm h-full`}
        whileHover={{ y: -5, boxShadow: '0 0 30px rgba(249,115,22,0.15)' }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex items-center gap-3 mb-5">
          <div className="text-primary">{icon}</div>
          <h3 className="text-white font-semibold text-lg capitalize">{category}</h3>
        </div>
        <div className="space-y-4">
          {skills.map((skill) => (
            <div key={skill.name}>
              <div className="flex justify-between text-sm mb-1.5">
                <span className="text-zinc-300">{skill.name}</span>
                <span className="text-zinc-500">{skill.level}%</span>
              </div>
              <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className={`h-full rounded-full ${SKILL_BAR_COLORS[category] || 'bg-primary'}`}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
                  viewport={{ once: true }}
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </ScrollReveal>
  )
}
