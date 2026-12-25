'use client'
import React, { useEffect, useRef, useState } from 'react'
import { motion, useInView, useMotionValue, useScroll, useSpring } from 'framer-motion'

// Ultra-thin acid-lime scroll progress rail at very top edge
export function ScrollProgressRail() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  })

  return (
    <motion.div
      style={{ scaleX, transformOrigin: '0% 50%' }}
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] bg-[#D2FF00] z-[75] pointer-events-none shadow-[0_0_12px_rgba(210,255,0,0.65)]"
    />
  )
}

// Clip-path masked line reveal — observes outer stationary container so it ALWAYS triggers cleanly
export function MaskedLine({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.05 })

  return (
    <span ref={ref} className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={{ y: '105%', opacity: 0.01 }}
        animate={isInView ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0.01 }}
        transition={{
          duration: 0.68,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.span>
    </span>
  )
}

// Scroll-triggered smooth numeric count-up preserving prefixes/suffixes (e.g., "₹32L+", "450%", "10M+")
export function AnimatedCounter({
  value,
  duration = 1.15,
  className = '',
}: {
  value: string
  duration?: number
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.4 })
  const [display, setDisplay] = useState(value)

  useEffect(() => {
    if (!isInView) return
    const match = String(value).match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/)
    if (!match) {
      setDisplay(value)
      return
    }
    const [, prefix, numStr, suffix] = match
    const target = parseFloat(numStr)
    const isDecimal = numStr.includes('.')
    const startTime = performance.now()
    let rafId = 0

    const tick = (now: number) => {
      const elapsed = (now - startTime) / (duration * 1000)
      const progress = Math.min(1, Math.max(0, elapsed))
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = target * eased
      const formatted = isDecimal ? current.toFixed(1) : Math.round(current).toString()
      setDisplay(`${prefix}${formatted}${suffix}`)
      if (progress < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        setDisplay(value)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [isInView, value, duration])

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {display}
    </span>
  )
}

// Subtle spring magnetic wrapper for primary CTAs
export function MagneticWrap({
  children,
  strength = 0.22,
  className = '',
}: {
  children: React.ReactNode
  strength?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 320, damping: 22, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 320, damping: 22, mass: 0.4 })

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const dx = e.clientX - (rect.left + rect.width / 2)
    const dy = e.clientY - (rect.top + rect.height / 2)
    x.set(dx * strength)
    y.set(dy * strength)
  }

  const handleLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  )
}
