'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useScrollProgress } from '@/hooks/useScrollProgress'
import { NAV_LINKS, LOGO } from '@/constants'
import { cn } from '@/lib/utils'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const activeSection = useActiveSection()
  const { scrolled, progress } = useScrollProgress()

  const scrollTo = (id: string) => {
    setMobileOpen(false)
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50">
        <div className="h-0.5 bg-white/5">
          <motion.div className="h-full bg-gradient-to-r from-primary to-primary-dark" style={{ scaleX: progress, transformOrigin: 'left' }} />
        </div>
      </div>
      <motion.nav initial={{ y: -100 }} animate={{ y: 0 }}
        className={cn('fixed top-0.5 left-0 right-0 z-50 transition-all duration-300',
          scrolled ? 'bg-black/80 backdrop-blur-lg border-b border-white/5' : 'bg-transparent'
        )}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <button onClick={() => scrollTo('#home')} className="text-white font-bold text-xl tracking-tight">
              <span className="text-primary">{LOGO.prefix}</span>{LOGO.tag}<span className="text-primary">{LOGO.suffix}</span>
            </button>
            <div className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <button key={link.href} onClick={() => scrollTo(link.href)}
                  className={cn('relative px-3 py-2 text-sm rounded-lg transition-colors',
                    activeSection === link.href.slice(1) ? 'text-white' : 'text-zinc-400 hover:text-white'
                  )}>
                  {link.label}
                  {activeSection === link.href.slice(1) && (
                    <motion.div layoutId="nav-active" className="absolute inset-0 bg-white/5 rounded-lg border border-white/10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }} />
                  )}
                </button>
              ))}
            </div>
            <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 text-zinc-400 hover:text-white transition-colors" aria-label="Toggle menu">
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0, x: '100%' }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }} className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl md:hidden">
            <div className="flex flex-col items-center justify-center h-full gap-6">
              {NAV_LINKS.map((link, i) => (
                <motion.button key={link.href} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }} onClick={() => scrollTo(link.href)}
                  className={cn('text-2xl font-medium transition-colors',
                    activeSection === link.href.slice(1) ? 'text-primary' : 'text-zinc-400 hover:text-white'
                  )}>
                  {link.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}