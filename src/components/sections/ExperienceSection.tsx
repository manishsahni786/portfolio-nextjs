'use client'

import SectionHeading from '@/components/ui/SectionHeading'
import ExperienceCard from '@/components/ui/ExperienceCard'
import { experiences } from '@/data/experience'
import { EXPERIENCE } from '@/constants'

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative z-10 py-20 sm:py-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <SectionHeading
          title="Experience"
          subtitle={EXPERIENCE.subtitle}
        />

        <div className="space-y-8">
          {experiences.map((exp, i) => (
            <ExperienceCard key={i} experience={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
