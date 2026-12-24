'use client'
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useContent } from '@/context/ContentContext'

const fallbackCapabilities = [
  { code: '01', title: 'Brand Positioning', outcome: 'Category Clarity', detail: 'Turning crowded products into unmistakable brands through sharp positioning, narrative systems, and launch playbooks.' },
  { code: '02', title: 'Performance Media', outcome: 'Revenue & ROAS', detail: 'Full-funnel Meta Ads and local demand campaigns focused on real sales, footfall, and measurable return.' },
  { code: '03', title: 'Short-Form Video', outcome: '12M+ Organic Reach', detail: 'High-retention Reels, brand films, and creator storytelling crafted for modern consumer attention.' },
  { code: '04', title: 'Creative Direction', outcome: 'Visual Consistency', detail: 'Cohesive high-energy taste across campaigns, print, packaging, and digital touchpoints.' },
  { code: '05', title: 'Launch Campaigns', outcome: '100+ Creators Activated', detail: 'Turning store openings and product launches into memorable city-wide cultural moments.' },
]

export default function Services() {
  const { content } = useContent()
  const [hoveredIdx, setHoveredIdx] = useState<number>(0)

  const list =
    content.services?.items?.length >= 4
      ? content.services.items.map((item: any, i: number) => ({
          code: `0${i + 1}`,
          title: item.title,
          outcome: fallbackCapabilities[i]?.outcome || 'Measurable Growth',
          detail: item.desc,
        }))
      : fallbackCapabilities

  const active = list[hoveredIdx] || list[0]

  return (
    <section
      id="services"
      className="relative w-full py-24 md:py-36 px-5 sm:px-8 lg:px-14 z-10 text-[#111112] border-t border-[#111112]/12"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-12 border-b border-[#111112]/12 text-[11px] font-bold uppercase tracking-[0.18em] text-[#555550]">
          <span>03 — Capabilities</span>
          <span>Areas of Focus</span>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 divide-y divide-[#111112]/12 border-b border-[#111112]/12">
            {list.map((item: any, i: number) => {
              const isActive = i === hoveredIdx
              return (
                <button
                  key={i}
                  onMouseEnter={() => setHoveredIdx(i)}
                  onFocus={() => setHoveredIdx(i)}
                  onClick={() => setHoveredIdx(i)}
                  className={`w-full text-left py-6 px-4 sm:px-6 flex items-center justify-between gap-4 transition-all duration-200 ${
                    isActive
                      ? 'bg-[#141812] text-[#F5F5F0] rounded-xl'
                      : 'hover:bg-[#EAEAE2]/80'
                  }`}
                >
                  <div className="flex items-baseline gap-5">
                    <span
                      className={`text-xs font-bold tracking-[0.14em] ${
                        isActive ? 'text-[#D2FF00]' : 'text-[#555550]'
                      }`}
                    >
                      {item.code}
                    </span>
                    <span className="font-display font-semibold uppercase text-xl sm:text-2xl lg:text-3xl leading-none tracking-[-0.025em]">
                      {item.title}
                    </span>
                  </div>
                  <ArrowUpRight
                    className={`w-5 h-5 shrink-0 ${
                      isActive ? 'text-[#D2FF00]' : 'text-[#111112]/30'
                    }`}
                  />
                </button>
              )
            })}
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <AnimatePresence mode="wait">
              <motion.div
                key={hoveredIdx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="bg-[#141812] topo-dark text-[#F5F5F0] rounded-2xl p-8 sm:p-10 min-h-[290px] flex flex-col justify-between shadow-xl"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#D2FF00]">
                  Focus — {active.code}
                </p>
                <div className="my-8 space-y-3">
                  <div className="font-display font-bold uppercase text-3xl sm:text-4xl text-[#D2FF00] leading-[1.02] tracking-[-0.03em]">
                    {active.outcome}
                  </div>
                  <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                    {active.detail}
                  </p>
                </div>
                <a
                  href="#contact"
                  className="lando-pill self-start"
                >
                  <span>Discuss a Project</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
