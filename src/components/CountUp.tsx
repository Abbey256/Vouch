import { animate, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

interface CountUpProps {
  to: number
  decimals?: number
  suffix?: string
  duration?: number
  className?: string
}

// Counts from 0 to `to` once the number scrolls into view. Shows the final value at once
// when the visitor prefers reduced motion.
export function CountUp({ to, decimals = 0, suffix = '', duration = 1.2, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  // The bottom margin starts the count slightly before the number is on screen.
  const inView = useInView(ref, { once: true, margin: '0px 0px 15% 0px' })
  const reduceMotion = useReducedMotion()
  // Start at the real value so screenshots, crawlers and no-scroll views never show 0.
  const [value, setValue] = useState(to)

  useEffect(() => {
    if (!inView) return
    if (reduceMotion) {
      setValue(to)
      return
    }
    const controls = animate(0, to, {
      duration,
      ease: 'easeOut',
      onUpdate: (latest) => setValue(latest),
    })
    return () => controls.stop()
  }, [inView, reduceMotion, to, duration])

  return (
    <span ref={ref} className={className}>
      {value.toFixed(decimals)}
      {suffix}
    </span>
  )
}
