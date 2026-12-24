'use client'
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useContent } from '@/context/ContentContext'

const executiveCapabilities = [
  {
    code: '01',
    title: 'Brand Positioning & Architecture',
    outcome: 'Category Differentiation',
    detail: 'Turning commoditized products into unmistakable cultural brands — narrative frameworks, verbal identity, and executive launch playbooks.',
  },
  {
    code: '02',
    title: 'Full-Funnel Performance Media',
    outcome: 'Revenue & ROAS Scale',
    detail: 'Precision Meta Ads & hyper-local demand engines engineered around contribution margin, CAC efficiency, and measurable footfall or online sales.',
  },
  {
    code: '03',
    title: 'Short-Form Video & Culture Systems',
    outcome: '12M+ Organic Reach',
    detail: 'High-retention Reels, brand commercials, and creator-led launch ecosystems designed for how modern audiences actually discover and buy.',
  },
  {
    code: '04',
    title: 'AI-Native Creative Operations',
    outcome: '10× Production Velocity',
    detail: 'Agentic workflows, rapid creative testing, and automated insight mining that compress campaign turnaround without sacrificing human taste.',
  },
  {
    code: '05',
    title: 'Influencer & Launch Orchestration',
    outcome: '100+ Creators Activated',
    detail: 'Turning outlet openings, product drops, and regional expansions into city-wide cultural moments that sell out before discount pricing.',
  },
]

export default function Services() {
  const { content } = useContent()
  const [hoveredIdx, setHoveredIdx] = useState<number>(0)

  const list = content.services?.items?.length >= 4
    ? content.services.items.map((item: any, i: number) => ({
        code: `0${i + 1}`,
        title: item.title,
        outcome: executiveCapabilities[i]?.outcome || 'Commercial Impact',
        detail: item.desc,
      }))
    : executiveCapabilities

  const active = list[hoveredIdx] || list[0]

  return (
    <section id="services" className="relative w-full py-24 md:py-36 px-5 sm:px-8 lg:px-14 z-10 text-[#111111] border-t border-black/15">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-12 border-b border-black/15 text-[11px] font-mono uppercase tracking-[0.22em] text-[#111111]/60">
          <span>03 / Mandate &amp; Capabilities</span>
          <span>Hover to inspect executive outcome</span>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Full-Width Hairline Interactive Index (Zero Card Clutter!) */}
          <div className="lg:col-span-8 divide-y divide-black/15 border-b border-black/15">
            {list.map((item: any, i: number) => {
              const isActive = i === hoveredIdx
              return (
                <button
                  key={i}
                  onMouseEnter={() => setHoveredIdx(i)}
                  onFocus={() => setHoveredIdx(i)}
                  onClick={() => setHoveredIdx(i)}
                  className={`w-full text-left py-6 sm:py-8 px-2 sm:px-4 flex items-center justify-between gap-4 transition-all duration-300 ${
                    isActive ? 'bg-[#141812] text-white rounded-2xl px-5 sm:px-7' : 'hover:pl-5'
                  }`}
                >
                  <div className="flex items-baseline gap-4 sm:gap-7">
                    <span
                      className={`font-mono text-xs ${
                        isActive ? 'text-[#D2FF00]' : 'text-[#111111]/45'
                      }`}
                    >
                      {item.code}
                    </span>
                    <span className="font-display uppercase text-2xl sm:text-4xl xl:text-5xl tracking-tight leading-none">
                      {item.title}
                    </span>
                  </div>
                  <ArrowUpRight
                    className={`w-5 h-5 sm:w-6 sm:h-6 shrink-0 transition-transform ${
                      isActive ? 'text-[#D2FF00] translate-x-1 -translate-y-1' : 'text-[#111111]/35'
                    }`}
                  />
                </button>
              )
            })}
          </div>

          {/* Right: Sticky Sculptural Outcome Preview */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 scene-3d">
            <AnimatePresence mode="wait">
              <motion.div
                key={hoveredIdx}
                initial={{ opacity: 0, rotateY: -10, y: 12 }}
                animate={{ opacity: 1, rotateY: 0, y: 0 }}
                exit={{ opacity: 0, rotateY: 10, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="topo-dark text-white rounded-[28px] p-8 min-h-[300px] flex flex-col justify-between shadow-2xl border border-white/10"
              >
                <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.2em]">
                  <span className="text-[#D2FF00]">Mandate {active.code}</span>
                  <span className="text-white/45">Outcome Focus</span>
                </div>

                <div className="my-8 space-y-3">
                  <div className="font-editorial text-4xl sm:text-5xl text-[#D2FF00] leading-tight">
                    {active.outcome}
                  </div>
                  <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                    {active.detail}
                  </p>
                </div>

                <a
                  href="#contact"
                  className="inline-flex items-center justify-between px-5 py-3 rounded-full bg-white/10 hover:bg-[#D2FF00] hover:text-[#111111] text-xs font-bold uppercase tracking-widest transition-colors"
                >
                  <span>Discuss This Mandate</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
