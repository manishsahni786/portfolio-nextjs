'use client'

import { useState, useEffect } from 'react'

interface TypingEffectProps {
  words: string[]
  speed?: number
  deleteSpeed?: number
}

export default function TypingEffect({ words, speed = 80, deleteSpeed = 50 }: TypingEffectProps) {
  const [text, setText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentWord = words[wordIndex]

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setText(currentWord.slice(0, text.length + 1))
          if (text.length === currentWord.length) {
            setTimeout(() => setIsDeleting(true), 1500)
          }
        } else {
          setText(currentWord.slice(0, text.length - 1))
          if (text.length === 0) {
            setIsDeleting(false)
            setWordIndex((prev) => (prev + 1) % words.length)
          }
        }
      },
      isDeleting ? deleteSpeed : speed
    )

    return () => clearTimeout(timeout)
  }, [text, wordIndex, isDeleting, words, speed, deleteSpeed])

  return (
    <span>
      {text}
      <span className="inline-block w-[3px] h-[1em] bg-primary ml-1 animate-pulse align-middle" />
    </span>
  )
}
