'use client'

import { motion } from 'framer-motion'
import { Experience } from '@/types'
import { Building2, Calendar } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

interface ExperienceCardProps {
  experience: Experience
  index: number
}

export default function ExperienceCard({ experience, index }: ExperienceCardProps) {
  return (
    <ScrollReveal delay={index * 0.15} direction={index % 2 === 0 ? 'left' : 'right'}>
      <div className="relative pl-8 sm:pl-0">
        <div className="hidden sm:block absolute left-1/2 top-0 w-px h-full bg-white/10 -translate-x-1/2" />
        <motion.div
          className="relative rounded-xl p-6 bg-white/5 backdrop-blur-sm border border-white/10 hover:border-primary/30 transition-colors group"
          whileHover={{ y: -4, boxShadow: '0 0 30px rgba(249,115,22,0.1)' }}
        >
          <div className="flex items-start gap-2 mb-3 flex-wrap">
            <div className="p-2 rounded-lg bg-primary/10 text-primary">
              <Building2 size={18} />
            </div>
            <div className="flex-1">
              <h3 className="text-white font-semibold text-lg">{experience.role}</h3>
              <p className="text-primary font-medium">{experience.company}</p>
            </div>
            <div className="flex items-center gap-1.5 text-zinc-400 text-sm">
              <Calendar size={14} />
              {experience.duration}
            </div>
          </div>
          <ul className="space-y-2 mt-4">
            {experience.achievements.map((achievement, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                viewport={{ once: true }}
                className="text-zinc-400 text-sm leading-relaxed flex gap-2"
              >
                <span className="text-primary mt-1.5 shrink-0 w-1.5 h-1.5 rounded-full bg-primary" />
                {achievement}
              </motion.li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2 mt-4">
            {experience.tech.map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/20"
              >
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </ScrollReveal>
  )
}
