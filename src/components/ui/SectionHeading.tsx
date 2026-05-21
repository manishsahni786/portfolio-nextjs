'use client'

import ScrollReveal from './ScrollReveal'

interface SectionHeadingProps {
  title: string
  subtitle?: string
}

export default function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <ScrollReveal>
      <div className="mb-12 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
          {title}
        </h2>
        {subtitle && (
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            {subtitle}
          </p>
        )}
        <div className="mt-4 mx-auto w-20 h-1 bg-gradient-to-r from-primary to-primary-dark rounded-full" />
      </div>
    </ScrollReveal>
  )
}
