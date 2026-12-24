'use client'
import React from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

// Subtle Lando Norris-inspired drifting topographic contour lines synced to scroll
export default function GlobalCanvas() {
  const { scrollYProgress } = useScroll()
  const ySlow = useTransform(scrollYProgress, [0, 1], ['0%', '-12%'])
  const yDrift = useTransform(scrollYProgress, [0, 1], ['0%', '8%'])

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#F5F5F0]"
      aria-hidden="true"
    >
      {/* Primary wavy topographic grid */}
      <motion.div
        style={{ y: ySlow }}
        className="absolute -inset-y-24 inset-x-0 topo-light opacity-90"
      />

      {/* Secondary large sweeping contour ribbons */}
      <motion.svg
        style={{ y: yDrift }}
        className="absolute -top-20 left-0 w-full h-[140vh] opacity-[0.14]"
        viewBox="0 0 1440 1200"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M-80 180C180 60 360 340 650 220C940 100 1120 340 1520 190"
          stroke="#111112"
          strokeWidth="1.2"
        />
        <path
          d="M-80 420C240 280 480 560 760 440C1040 320 1240 520 1520 390"
          stroke="#111112"
          strokeWidth="1.1"
        />
        <path
          d="M-80 680C220 560 420 820 740 700C1060 580 1220 790 1520 670"
          stroke="#111112"
          strokeWidth="1.1"
        />
        <path
          d="M260 -60C380 200 160 440 320 680C480 920 310 1100 410 1280"
          stroke="#111112"
          strokeWidth="1"
        />
        <path
          d="M1110 -60C980 210 1210 430 1060 690C910 950 1130 1090 1080 1280"
          stroke="#111112"
          strokeWidth="1"
        />
      </motion.svg>
    </div>
  )
}
