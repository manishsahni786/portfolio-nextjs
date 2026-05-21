'use client'
import dynamic from 'next/dynamic'
import TypingEffect from '@/components/ui/TypingEffect'
import GlowButton from '@/components/ui/GlowButton'
import ScrollReveal from '@/components/ui/ScrollReveal'
import { ArrowDown, FileDown, Mail } from 'lucide-react'
import { HERO, SITE } from '@/constants'

const AnimatedBackground = dynamic(() => import('@/components/ui/AnimatedBackground'), { ssr: false })

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <AnimatedBackground />
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <ScrollReveal><p className="text-primary font-mono text-sm sm:text-base mb-4">{HERO.greeting}</p></ScrollReveal>
        <ScrollReveal delay={0.1}><h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight">{HERO.name}</h1></ScrollReveal>
        <ScrollReveal delay={0.2}>
          <div className="text-xl sm:text-2xl md:text-3xl text-zinc-400 mb-3 h-10">
            <TypingEffect words={[...HERO.typingWords]} />
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.3}>
          <p className="text-zinc-500 text-base sm:text-lg max-w-xl mx-auto mb-8">{HERO.tagline}</p>
        </ScrollReveal>
        <ScrollReveal delay={0.4}>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <GlowButton onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}>
              {HERO.buttons.projects.label} <ArrowDown size={16} />
            </GlowButton>
            <GlowButton variant="outline" href={SITE.resume.file} download={SITE.resume.filename}>
              {HERO.buttons.resume.label} <FileDown size={16} />
            </GlowButton>
            <GlowButton variant="outline" onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}>
              {HERO.buttons.contact.label} <Mail size={16} />
            </GlowButton>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
