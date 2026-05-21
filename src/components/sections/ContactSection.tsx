'use client'
import { useState, FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Send, Mail, Github, Linkedin, Loader2 } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import ScrollReveal from '@/components/ui/ScrollReveal'
import GlowButton from '@/components/ui/GlowButton'
import { CONTACT, CONTACT_FORM, CONTACT_VALIDATION } from '@/constants'
import { cn } from '@/lib/utils'

const contactIcons: Record<string, React.ReactNode> = {
  Mail: <Mail size={18} />,
  Github: <Github size={18} />,
  Linkedin: <Linkedin size={18} />,
}

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const newErrors: Record<string, string> = {}
    const labels = CONTACT_VALIDATION.fieldLabels
    if (!formData.name.trim()) newErrors.name = CONTACT_VALIDATION.required(labels.name)
    if (!formData.email.trim()) newErrors.email = CONTACT_VALIDATION.required(labels.email)
    else if (!CONTACT_VALIDATION.emailRegex.test(formData.email)) newErrors.email = CONTACT_VALIDATION.invalidEmail
    if (!formData.subject.trim()) newErrors.subject = CONTACT_VALIDATION.required(labels.subject)
    if (!formData.message.trim()) newErrors.message = CONTACT_VALIDATION.required(labels.message)
    return newErrors
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const newErrors = validate()
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    setSubmitting(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      if (!res.ok) throw new Error('Failed to send')
      setSubmitted(true)
    } catch {
      setErrors({ form: 'Something went wrong. Please try again later.' })
    } finally {
      setSubmitting(false)
    }
  }

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }))
  }

  return (
    <section id="contact" className="relative z-10 py-20 sm:py-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <SectionHeading title="Get In Touch" subtitle={CONTACT.subtitle} />

        <div className="grid md:grid-cols-2 gap-8">
          <ScrollReveal direction="left">
            <div className="space-y-6">
              <p className="text-zinc-400 leading-relaxed">{CONTACT.intro}</p>
              <div className="space-y-4">
                {CONTACT.links.map((link, i) => (
                  <a key={i} href={link.href} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/10 hover:border-primary/30 transition-colors group">
                    <div className="text-primary group-hover:scale-110 transition-transform">{contactIcons[link.icon]}</div>
                    <div>
                      <p className="text-xs text-zinc-500">{link.label}</p>
                      <p className="text-sm text-zinc-300 group-hover:text-white transition-colors">{link.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            {submitted ? (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                className="rounded-xl p-8 bg-white/5 border border-primary/30 text-center">
                <div className="text-primary text-4xl mb-4">{CONTACT_FORM.success.icon}</div>
                <h3 className="text-white font-semibold text-lg mb-2">{CONTACT_FORM.success.title}</h3>
                <p className="text-zinc-400 text-sm">{CONTACT_FORM.success.description}</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {CONTACT_FORM.fields.map(({ field, label, type }) => (
                  <div key={field}>
                    <input type={type} placeholder={label}
                      value={formData[field as keyof typeof formData]}
                      onChange={(e) => handleChange(field, e.target.value)}
                      className={cn('w-full px-4 py-3 rounded-lg bg-white/5 border text-white text-sm placeholder-zinc-500 outline-none transition-all',
                        errors[field] ? 'border-red-500/50 focus:border-red-500 focus:shadow-[0_0_15px_rgba(239,68,68,0.15)]'
                        : 'border-white/10 focus:border-primary focus:shadow-[0_0_15px_rgba(249,115,22,0.15)]'
                      )} />
                    {errors[field] && <p className="text-red-400 text-xs mt-1">{errors[field]}</p>}
                  </div>
                ))}
                <div>
                  <textarea placeholder={CONTACT_FORM.textarea.placeholder} rows={CONTACT_FORM.textarea.rows}
                    value={formData.message} onChange={(e) => handleChange('message', e.target.value)}
                    className={cn('w-full px-4 py-3 rounded-lg bg-white/5 border text-white text-sm placeholder-zinc-500 outline-none resize-none transition-all',
                      errors.message ? 'border-red-500/50 focus:border-red-500 focus:shadow-[0_0_15px_rgba(239,68,68,0.15)]'
                      : 'border-white/10 focus:border-primary focus:shadow-[0_0_15px_rgba(249,115,22,0.15)]'
                    )} />
                  {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
                </div>
                {errors.form && (
                  <p className="text-red-400 text-xs text-center">{errors.form}</p>
                )}
                <GlowButton type="submit" disabled={submitting} className="w-full justify-center">
                  {submitting ? (
                    <><Loader2 size={16} className="animate-spin" /> {CONTACT_FORM.submit.sending}</>
                  ) : (
                    <>{CONTACT_FORM.submit.label} <Send size={16} /></>
                  )}
                </GlowButton>
              </form>
            )}
          </ScrollReveal>
        </div>
        </div>
      </section>
  )
}
