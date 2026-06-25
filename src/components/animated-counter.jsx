'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { cn } from '@/lib/utils'

function parseCounterValue(value) {
  const trimmed = String(value).trim()
  const match = trimmed.match(/^([0-9]+(?:\.[0-9]+)?)(.*)$/)

  if (!match) {
    return {
      endValue: Number(trimmed) || 0,
      suffix: ''
    }
  }

  const [, numberPart, remainder] = match
  return {
    endValue: Number(numberPart),
    suffix: remainder || ''
  }
}

export function AnimatedCounter({ value, className }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.35 })
  const { endValue, suffix } = useMemo(() => parseCounterValue(value), [value])
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) {
      return
    }

    let frameId
    const duration = 1200
    const startTime = performance.now()

    const animate = (time) => {
      const progress = Math.min((time - startTime) / duration, 1)
      const current = Math.round(endValue * progress)
      setCount(current)

      if (progress < 1) {
        frameId = requestAnimationFrame(animate)
      }
    }

    frameId = requestAnimationFrame(animate)

    return () => {
      if (frameId) {
        cancelAnimationFrame(frameId)
      }
    }
  }, [endValue, inView])

  return (
    <p ref={ref} className={cn('text-4xl font-semibold text-white', className)}>
      {count}
      {suffix}
    </p>
  )
}
