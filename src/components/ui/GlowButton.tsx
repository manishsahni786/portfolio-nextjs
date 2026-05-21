'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface GlowButtonProps {
  children: ReactNode
  variant?: 'primary' | 'outline'
  href?: string
  onClick?: () => void
  download?: string
  className?: string
  type?: 'button' | 'submit'
  disabled?: boolean
}

export default function GlowButton({
  children,
  variant = 'primary',
  href,
  onClick,
  download,
  className,
  type = 'button',
  disabled,
}: GlowButtonProps) {
  const baseClasses = cn(
    'inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-sm transition-all duration-300 cursor-pointer',
    variant === 'primary' &&
      'bg-primary text-white shadow-glow hover:shadow-glow-lg hover:bg-primary-dark',
    variant === 'outline' &&
      'border border-primary/50 text-primary hover:bg-primary/10 hover:border-primary hover:shadow-glow',
    disabled && 'opacity-50 cursor-not-allowed',
    className
  )

  const motionProps = {
    whileHover: disabled ? {} : { scale: 1.05 },
    whileTap: disabled ? {} : { scale: 0.97 },
  }

  if (href) {
    return (
      <motion.a
        href={href}
        target={download ? undefined : '_blank'}
        rel={download ? undefined : 'noopener noreferrer'}
        download={download}
        className={baseClasses}
        {...motionProps}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseClasses}
      {...motionProps}
    >
      {children}
    </motion.button>
  )
}
