'use client'
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useContent } from '@/context/ContentContext'

const executiveCapabilities = [
  { code: '01', title: 'Brand Positioning', outcome: 'Category Differentiation', detail: 'Turning crowded offers into unmistakable brands — narrative systems, verbal identity, and launch playbooks.' },
  { code: '02', title: 'Performance Media', outcome: 'Revenue & ROAS Scale', detail: 'Precision Meta Ads & hyper-local demand engines engineered around margin, CAC efficiency, and measurable revenue.' },
  { code: '03', title: 'Short-Form Video', outcome: '12M+ Organic Reach', detail: 'High-retention Reels, brand commercials, and creator-led launch waves built for modern attention spans.' },
  { code: '04', title: 'AI Creative Ops', outcome: '10× Production Speed', detail: 'Agentic workflows, rapid concept testing, and automated insight mining without sacrificing human taste.' },
  { code: '05', title: 'Launch Ecosystems', outcome: '100+ Creators Activated', detail: 'Orchestrating retail expansions and product drops into city-wide cultural moments.' },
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
    <section id="services" className="relative w-full py-24 md:py-36 px-5 sm:px-8 lg:px-14 z-10 text-[#F2F0EB]">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-12 border-b border-white/12 text-[11px] font-mono uppercase tracking-[0.22em] text-[#E8E4DC]/50">
          <span>03 / Mandate &amp; Capabilities</span>
          <span>Hover row to inspect impact</span>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-8 divide-y divide-white/12 border-b border-white/12">
            {list.map((item: any, i: number) => {
              const isActive = i === hoveredIdx
              return (
                <button
                  key={i}
                  onMouseEnter={() => setHoveredIdx(i)}
                  onFocus={() => setHoveredIdx(i)}
                  onClick={() => setHoveredIdx(i)}
                  className={`w-full text-left py-6 sm:py-8 px-2 sm:px-5 flex items-center justify-between gap-4 transition-all duration-300 ${
                    isActive ? 'ti-glass rounded-2xl border-[#FF3B1F]/50 pl-6' : 'hover:pl-5'
                  }`}
                >
                  <div className="flex items-baseline gap-4 sm:gap-7">
                    <span className={`font-mono text-xs ${isActive ? 'text-[#FF3B1F]' : 'text-white/35'}`}>
                      {item.code}
                    </span>
                    <span className={`font-display font-bold uppercase text-2xl sm:text-4xl xl:text-[2.85rem] tracking-tight leading-none ${isActive ? 'text-white' : 'text-[#E8E4DC]/70'}`}>
                      {item.title}
                    </span>
                  </div>
                  <ArrowUpRight className={`w-5 h-5 shrink-0 transition-transform ${isActive ? 'text-[#FF3B1F] translate-x-1 -translate-y-1' : 'text-white/25'}`} />
                </button>
              )
            })}
          </div>

          <div className="lg:col-span-4 lg:sticky lg:top-28 scene-3d">
            <AnimatePresence mode="wait">
              <motion.div
                key={hoveredIdx}
                initial={{ opacity: 0, rotateY: -10, y: 12 }}
                animate={{ opacity: 1, rotateY: 0, y: 0 }}
                exit={{ opacity: 0, rotateY: 10, y: -12 }}
                transition={{ duration: 0.35 }}
                className="ti-glass-strong rounded-[26px] p-8 min-h-[290px] flex flex-col justify-between border-white/15"
              >
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em]">
                  <span className="text-[#FF3B1F]">Mandate {active.code}</span>
                  <span className="text-white/40">Focus</span>
                </div>

                <div className="my-8 space-y-3">
                  <div className="font-display font-bold text-3xl sm:text-4xl text-chrome leading-tight">
                    {active.outcome}
                  </div>
                  <p className="text-sm text-[#E8E4DC]/70 leading-relaxed">
                    {active.detail}
                  </p>
                </div>

                <a href="#contact" className="inline-flex items-center justify-between px-5 py-3 rounded-full bg-white/[0.08] hover:bg-[#FF3B1F] text-white text-xs font-mono uppercase tracking-widest transition-colors">
                  <span>Discuss Mandate</span>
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
