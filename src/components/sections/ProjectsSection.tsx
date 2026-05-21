'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionHeading from '@/components/ui/SectionHeading'
import ProjectCard from '@/components/ui/ProjectCard'
import { projects } from '@/data/projects'
import { PROJECTS } from '@/constants'
import { cn } from '@/lib/utils'

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('all')
  const filteredProjects = activeFilter === 'all' ? projects : projects.filter((p) => p.category === activeFilter)

  return (
    <section id="projects" className="relative z-10 py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading title="Projects" subtitle={PROJECTS.subtitle} />
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {PROJECTS.filters.map((filter) => (
            <button key={filter.key} onClick={() => setActiveFilter(filter.key)}
              className={cn('px-4 py-2 text-sm rounded-lg transition-all duration-300',
                activeFilter === filter.key ? 'bg-primary text-white shadow-glow' : 'bg-white/5 text-zinc-400 border border-white/10 hover:border-primary/30 hover:text-white'
              )}>
              {filter.label}
            </button>
          ))}
        </div>
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <motion.div key={project.name} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.3 }}>
                <ProjectCard project={project} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
