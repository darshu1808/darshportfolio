'use client'
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const phases = [
  { num: '01', title: 'Diagnose', subtitle: 'Market & Cultural Audit', desc: 'Map where demand is leaking, what competitors repeat, and where your brand has an authentic cultural edge.', deliverables: ['Audience Research', 'Channel Audit', 'Opportunity Brief'] },
  { num: '02', title: 'Position', subtitle: 'A Clear Point of View', desc: 'Distill complex goals into one unmistakable argument that reads clearly in a boardroom and stops a thumb scroll.', deliverables: ['Narrative Thesis', 'Campaign Pillars', 'Messaging Framework'] },
  { num: '03', title: 'Execute', subtitle: 'Reels, Ads & Creators', desc: 'Bring the story alive across short-form video, paid Meta distribution, creator launches, and fast creative iteration.', deliverables: ['Video Direction', 'Creator Activations', 'Ad Creative Testing'] },
  { num: '04', title: 'Scale', subtitle: 'Measurement & Compounding', desc: 'Double down on what drives actual revenue, cut waste, and turn launch momentum into steady multi-quarter growth.', deliverables: ['Revenue Reporting', 'Retention Loops', 'Quarterly Roadmap'] },
]

export default function Workflow() {
  const [active, setActive] = useState(0)
  const phase = phases[active]

  return (
    <section className="relative w-full py-24 md:py-32 px-5 sm:px-8 lg:px-14 z-10 bg-[#EFEBE3] text-[#1A1816]">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-12 border-b border-[#1A1816]/12 text-xs text-[#1A1816]/55">
          <span>Process</span>
          <span>How Campaigns Come Together</span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 border-b border-[#1A1816]/15 mb-12">
          {phases.map((p, i) => {
            const isSelected = i === active
            return (
              <button
                key={p.num}
                onClick={() => setActive(i)}
                className={`relative text-left py-5 px-2 sm:px-4 transition-colors ${isSelected ? 'text-[#1A1816]' : 'text-[#1A1816]/40 hover:text-[#1A1816]/75'}`}
              >
                <span className={`text-xs block mb-1 ${isSelected ? 'text-[#B84A2D] font-medium' : ''}`}>{p.num}</span>
                <span className="font-display font-medium text-2xl sm:text-3xl">{p.title}</span>
                {isSelected && <motion.div layoutId="phaseEditorialBar" className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-[#1E3F2E]" />}
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-3 font-display italic text-[6rem] sm:text-[8rem] leading-[0.85] text-[#1E3F2E] select-none">
              {phase.num}
            </div>
            <div className="lg:col-span-9 space-y-5">
              <div>
                <p className="font-display text-3xl sm:text-4xl text-[#1A1816]">{phase.subtitle}</p>
                <p className="text-sm sm:text-base text-[#1A1816]/72 leading-relaxed mt-3 max-w-2xl">{phase.desc}</p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {phase.deliverables.map((d) => (
                  <span key={d} className="px-4 py-1.5 rounded-full bg-[#FAF8F4] border border-[#1A1816]/15 text-[#1A1816] text-xs font-medium">
                    {d}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
