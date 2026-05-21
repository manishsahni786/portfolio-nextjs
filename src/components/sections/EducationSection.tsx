'use client'

import { motion } from 'framer-motion'
import { GraduationCap, BookOpen } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import ScrollReveal from '@/components/ui/ScrollReveal'
import { education } from '@/data/education'
import { EDUCATION } from '@/constants'

export default function EducationSection() {
  return (
    <section id="education" className="relative z-10 py-20 sm:py-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <SectionHeading
          title="Education"
          subtitle="My academic background and coursework."
        />

        <div className="space-y-6">
          {education.map((edu, i) => (
            <ScrollReveal key={i} delay={i * 0.15}>
              <motion.div
                className="rounded-xl p-6 bg-white/5 backdrop-blur-sm border border-white/10 hover:border-primary/30 transition-all"
                whileHover={{ y: -4 }}
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/10 text-primary shrink-0">
                    <GraduationCap size={22} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-semibold text-lg">{edu.degree}</h3>
                    <p className="text-primary font-medium">{edu.institution}</p>
                    <p className="text-zinc-500 text-sm mt-1">{edu.year}</p>
                    {edu.coursework.length > 0 && (
                      <div className="mt-4">
                        <div className="flex items-center gap-2 text-zinc-400 text-sm mb-2">
                          <BookOpen size={14} />
                          {EDUCATION.courseworkLabel}
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {edu.coursework.map((course) => (
                            <span
                              key={course}
                              className="px-2.5 py-1 text-xs rounded-full bg-white/5 text-zinc-400 border border-white/10"
                            >
                              {course}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
