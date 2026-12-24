'use client'
import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    const move = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY })
    const enter = () => setHovered(true)
    const leave = () => setHovered(false)

    window.addEventListener('mousemove', move)

    const attach = () => {
      const els = document.querySelectorAll('button, a, input, textarea')
      els.forEach(el => {
        el.addEventListener('mouseenter', enter)
        el.addEventListener('mouseleave', leave)
      })
      return els
    }

    let els = attach()
    const observer = new MutationObserver(() => {
      els.forEach(el => {
        el.removeEventListener('mouseenter', enter)
        el.removeEventListener('mouseleave', leave)
      })
      els = attach()
    })
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      window.removeEventListener('mousemove', move)
      observer.disconnect()
      els.forEach(el => {
        el.removeEventListener('mouseenter', enter)
        el.removeEventListener('mouseleave', leave)
      })
    }
  }, [])

  return (
    <motion.div
      className="fixed top-0 left-0 w-3 h-3 rounded-full bg-[#1E3F2E] pointer-events-none z-[9999] hidden md:block"
      animate={{
        x: pos.x - 6,
        y: pos.y - 6,
        scale: hovered ? 2.8 : 1,
        opacity: hovered ? 0.25 : 0.75,
      }}
      transition={{ type: 'spring', stiffness: 420, damping: 28, mass: 0.4 }}
    />
  )
}
