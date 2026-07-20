'use client'

import { useEffect, useState, useRef } from 'react'
import { useInView } from 'framer-motion'

interface CounterProps {
  end: number
  suffix?: string
  prefix?: string
  duration?: number
  isText?: boolean
  textValue?: string
}

export default function Counter({ end, suffix = '', prefix = '', duration = 2000, isText = false, textValue = '' }: CounterProps) {
  const [count, setCount] = useState(0)
  const [hasAnimated, setHasAnimated] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  useEffect(() => {
    if (isText) return
    if (!isInView || hasAnimated) return

    setHasAnimated(true)
    const startTime = Date.now()
    const updateCounter = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      // Ease out cubic for smoother animation
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = Math.floor(eased * end)
      setCount(current)
      if (progress < 1) {
        requestAnimationFrame(updateCounter)
      }
    }
    requestAnimationFrame(updateCounter)
  }, [end, duration, isInView, hasAnimated, isText])

  if (isText) {
    return <span ref={ref}>{textValue}</span>
  }

  return <span ref={ref}>{prefix}{count}{suffix}</span>
}