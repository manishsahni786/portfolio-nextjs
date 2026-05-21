'use client'

import { motion, useMotionValue, useTransform } from 'framer-motion'
import { Project } from '@/types'
import { ExternalLink, Github } from 'lucide-react'
import { PROJECT_CATEGORY_COLORS } from '@/constants'

interface ProjectCardProps {
  project: Project
  index: number
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useTransform(y, [-100, 100], [5, -5])
  const rotateY = useTransform(x, [-100, 100], [-5, 5])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    x.set(e.clientX - rect.left - rect.width / 2)
    y.set(e.clientY - rect.top - rect.height / 2)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true, margin: '-50px' }}
      style={{ perspective: 1000 }}
    >
      <motion.div
        style={{ rotateX, rotateY }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative rounded-xl p-6 bg-white/5 backdrop-blur-sm border border-white/10 hover:border-primary/40 transition-colors h-full flex flex-col"
        whileHover={{ y: -8 }}
      >
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-white font-semibold text-lg">{project.name}</h3>
          {project.featured && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-primary/20 text-primary border border-primary/30">
              Featured
            </span>
          )}
        </div>
        <p className="text-zinc-400 text-sm mb-4 line-clamp-3">{project.description}</p>
        <ul className="space-y-1.5 mb-4 flex-1">
          {project.features.slice(0, 3).map((f, i) => (
            <li key={i} className="text-zinc-500 text-xs flex gap-1.5">
              <span className="text-primary mt-0.5">▸</span>
              {f}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech.map((t) => {
            const cat = Object.keys(PROJECT_CATEGORY_COLORS).find((k) =>
              project.category === k
            ) || 'backend'
            return (
              <span
                key={t}
                className={`px-2 py-0.5 text-xs rounded-full border ${PROJECT_CATEGORY_COLORS[cat] || PROJECT_CATEGORY_COLORS.backend}`}
              >
                {t}
              </span>
            )
          })}
        </div>
        <div className="flex gap-3 mt-auto">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-zinc-400 hover:text-primary transition-colors text-sm"
          >
            <Github size={16} />
            GitHub
          </a>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-zinc-400 hover:text-primary transition-colors text-sm"
            >
              <ExternalLink size={16} />
              Live Demo
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}
