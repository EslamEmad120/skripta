'use client'

import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const TYPING_SPEED = 65
const DELETING_SPEED = 40
const PAUSE_DELAY = 1200

export function TypewriterText({ texts = [], tag: Tag = 'div', className }) {
  const [displayText, setDisplayText] = useState('')
  const [phase, setPhase] = useState('typing')
  const [textIndex, setTextIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)

  const currentText = useMemo(() => texts[textIndex] || '', [textIndex, texts])

  useEffect(() => {
    if (!currentText) {
      return
    }

    let timeoutId

    if (phase === 'typing') {
      if (charIndex <= currentText.length) {
        setDisplayText(currentText.slice(0, charIndex))
        timeoutId = window.setTimeout(() => {
          setCharIndex((prev) => prev + 1)
        }, TYPING_SPEED)
      } else {
        timeoutId = window.setTimeout(() => {
          setPhase('deleting')
        }, PAUSE_DELAY)
      }
    }

    if (phase === 'deleting') {
      if (charIndex >= 0) {
        setDisplayText(currentText.slice(0, charIndex))
        timeoutId = window.setTimeout(() => {
          if (charIndex === 0) {
            setTextIndex((prev) => (prev + 1) % texts.length)
            setPhase('typing')
          } else {
            setCharIndex((prev) => prev - 1)
          }
        }, DELETING_SPEED)
      }
    }

    return () => {
      window.clearTimeout(timeoutId)
    }
  }, [charIndex, currentText, phase, texts.length])

  useEffect(() => {
    if (phase === 'typing' && charIndex === 0 && displayText === '') {
      setCharIndex(1)
    }
  }, [displayText, phase, charIndex])

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: 'easeOut' }}
      className={cn('inline-flex items-center gap-2', className)}
    >
      <Tag className="whitespace-pre-wrap">{displayText}</Tag>
      <span className="inline-block h-[1.15em] w-1 rounded-full bg-white/90 animate-blink" />
    </motion.div>
  )
}
