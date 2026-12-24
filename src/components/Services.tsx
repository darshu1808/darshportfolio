'use client'
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useContent } from '@/context/ContentContext'

const fallbackCapabilities = [
  { code: '01', title: 'Brand Positioning', outcome: 'Category Clarity', detail: 'Turning crowded products into unmistakable brands through sharp positioning, narrative systems, and launch playbooks.' },
  { code: '02', title: 'Performance Media', outcome: 'Revenue & ROAS', detail: 'Full-funnel Meta Ads and local demand campaigns focused on real sales, footfall, and measurable return.' },
  { code: '03', title: 'Short-Form Video', outcome: '12M+ Organic Reach', detail: 'High-retention Reels, brand films, and creator storytelling crafted for modern consumer attention.' },
  { code: '04', title: 'Creative Direction', outcome: 'Editorial Consistency', detail: 'Cohesive visual taste across campaigns, print, packaging, and digital touchpoints.' },
  { code: '05', title: 'Launch Campaigns', outcome: '100+ Creators Activated', detail: 'Turning store openings and product launches into memorable city-wide cultural moments.' },
]

export default function Services() {
  const { content } = useContent()
  const [hoveredIdx, setHoveredIdx] = useState<number>(0)

  const list = content.services?.items?.length >= 4
    ? content.services.items.map((item: any, i: number) => ({
        code: `0${i + 1}`,
        title: item.title,
        outcome: fallbackCapabilities[i]?.outcome || 'Measurable Growth',
        detail: item.desc,
      }))
    : fallbackCapabilities

  const active = list[hoveredIdx] || list[0]

  return (
    <section id="services" className="relative w-full py-24 md:py-36 px-5 sm:px-8 lg:px-14 z-10 text-[#1A1816] border-t border-[#1A1816]/12">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-12 border-b border-[#1A1816]/12 text-xs text-[#1A1816]/55">
          <span>Capabilities</span>
          <span>Areas of Focus</span>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 divide-y divide-[#1A1816]/12 border-b border-[#1A1816]/12">
            {list.map((item: any, i: number) => {
              const isActive = i === hoveredIdx
              return (
                <button
                  key={i}
                  onMouseEnter={() => setHoveredIdx(i)}
                  onFocus={() => setHoveredIdx(i)}
                  onClick={() => setHoveredIdx(i)}
                  className={`w-full text-left py-6 px-3 sm:px-5 flex items-center justify-between gap-4 transition-all duration-300 ${
                    isActive ? 'bg-[#1E3F2E] text-[#FAF8F4] rounded-xl' : 'hover:bg-[#EFEBE3]/70'
                  }`}
                >
                  <div className="flex items-baseline gap-5">
                    <span className={`text-xs ${isActive ? 'text-[#E39D86]' : 'text-[#1A1816]/40'}`}>
                      {item.code}
                    </span>
                    <span className="font-display font-medium text-2xl sm:text-3xl xl:text-4xl leading-none">
                      {item.title}
                    </span>
                  </div>
                  <ArrowUpRight className={`w-5 h-5 shrink-0 ${isActive ? 'text-[#FAF8F4]' : 'text-[#1A1816]/30'}`} />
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
                transition={{ duration: 0.3 }}
                className="bg-[#EFEBE3] rounded-2xl p-8 sm:p-10 min-h-[270px] flex flex-col justify-between"
              >
                <p className="text-xs text-[#B84A2D] font-medium">Focus — {active.code}</p>
                <div className="my-8 space-y-3">
                  <div className="font-display italic text-4xl sm:text-5xl text-[#1E3F2E] leading-tight">
                    {active.outcome}
                  </div>
                  <p className="text-sm sm:text-base text-[#1A1816]/75 leading-relaxed">{active.detail}</p>
                </div>
                <a href="#contact" className="inline-flex items-center gap-2 text-sm font-medium text-[#1A1816] hover:text-[#B84A2D] transition-colors">
                  <span>Discuss a Project</span>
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
