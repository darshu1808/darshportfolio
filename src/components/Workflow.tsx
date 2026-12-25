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
  const progressPct = ((active + 1) / phases.length) * 100

  return (
    <section className="relative w-full py-24 md:py-32 px-5 sm:px-8 lg:px-14 z-10 bg-[#141812] topo-dark text-[#F5F5F0]">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-12 border-b border-white/12 text-[11px] font-bold uppercase tracking-[0.18em] text-white/55">
          <span>05 — Growth Operating System</span>
          <span>Step {phase.num} of 04</span>
        </div>

        {/* Interactive Phase Tabs with Animated Continuous Lime Rail */}
        <div className="relative grid grid-cols-2 lg:grid-cols-4 border-b border-white/15 mb-12">
          {phases.map((p, i) => {
            const isSelected = i === active
            const isDone = i <= active
            return (
              <button
                key={p.num}
                onClick={() => setActive(i)}
                className={`relative text-left py-5 px-2 sm:px-4 transition-colors ${
                  isSelected
                    ? 'text-[#D2FF00]'
                    : isDone
                      ? 'text-white/80 hover:text-[#D2FF00]'
                      : 'text-white/35 hover:text-white/80'
                }`}
              >
                <span className="text-[11px] font-bold tracking-[0.16em] block mb-1">
                  {p.num}
                </span>
                <span className="font-display font-bold uppercase text-xl sm:text-2xl lg:text-3xl leading-none tracking-[-0.025em]">
                  {p.title}
                </span>
              </button>
            )
          })}
          <motion.div
            animate={{ width: `${progressPct}%` }}
            transition={{ type: 'spring', stiffness: 220, damping: 28 }}
            className="absolute bottom-[-1px] left-0 h-[3px] bg-[#D2FF00]"
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28 }}
            className="grid lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-3 font-display font-bold text-[5.2rem] sm:text-[7.2rem] leading-[0.86] tracking-[-0.04em] text-[#D2FF00] select-none tabular-nums">
              {phase.num}
            </div>
            <div className="lg:col-span-9 space-y-5">
              <div>
                <p className="font-display font-bold uppercase text-2xl sm:text-4xl text-white leading-tight tracking-[-0.03em]">
                  {phase.subtitle}
                </p>
                <p className="text-sm sm:text-base text-white/75 leading-relaxed mt-3 max-w-2xl">
                  {phase.desc}
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {phase.deliverables.map((d) => (
                  <span
                    key={d}
                    className="px-4 py-1.5 rounded-lg bg-[#D2FF00]/12 border border-[#D2FF00]/45 text-[#D2FF00] text-[11px] font-bold uppercase tracking-[0.1em]"
                  >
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
