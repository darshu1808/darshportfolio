'use client'
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const phases = [
  { num: '01', title: 'Diagnose', subtitle: 'Market Tension & Cultural Audit', desc: 'Map where demand leaks, what competitors repeat blindly, and which cultural edge creates immediate brand preference.', deliverables: ['Audience Tension Map', 'Funnel Audit', 'Opportunity Sizing'] },
  { num: '02', title: 'Position', subtitle: 'The Unmistakable Brand POV', desc: 'Distill complex goals into one sharp strategic argument that holds up in a boardroom and in a 3-second mobile scroll.', deliverables: ['Core Narrative Thesis', 'Campaign Pillars', 'Messaging System'] },
  { num: '03', title: 'Orchestrate', subtitle: 'Reels, Ads, Creators & AI Velocity', desc: 'Deploy coordinated storytelling across short-form video, paid Meta distribution, creator waves, and AI-accelerated creative sprints.', deliverables: ['Production Direction', 'Creator Launch Wave', 'AI Testing Matrix'] },
  { num: '04', title: 'Compound', subtitle: 'Attribution & Scale Loops', desc: 'Double down on winning creative hooks, cut wasted spend, and turn single spikes into durable multi-quarter revenue engines.', deliverables: ['Revenue Reporting', 'Retention Scaling', 'Growth Roadmap'] },
]

export default function Workflow() {
  const [active, setActive] = useState(0)
  const phase = phases[active]

  return (
    <section className="relative w-full py-24 md:py-36 px-5 sm:px-8 lg:px-14 z-10 text-[#F2F0EB]">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-12 border-b border-white/12 text-[11px] font-mono uppercase tracking-[0.22em] text-[#E8E4DC]/50">
          <span>05 / Operating Playbook</span>
          <span>How Campaigns Ship at Scale</span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 border-b border-white/12 mb-12">
          {phases.map((p, i) => {
            const isSelected = i === active
            return (
              <button
                key={p.num}
                onClick={() => setActive(i)}
                className={`relative text-left py-5 px-2 sm:px-4 transition-colors ${isSelected ? 'text-white' : 'text-white/35 hover:text-white/75'}`}
              >
                <span className={`font-mono text-xs block mb-1 ${isSelected ? 'text-[#FF3B1F]' : ''}`}>{p.num}</span>
                <span className="font-display font-bold uppercase text-2xl sm:text-3xl tracking-tight">{p.title}</span>
                {isSelected && <motion.div layoutId="phaseBar" className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-[#FF3B1F]" />}
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="grid lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-4">
              <div className="font-display font-extrabold text-[6.5rem] sm:text-[9rem] leading-[0.8] text-chrome select-none">
                {phase.num}<span className="text-[#FF3B1F]">.</span>
              </div>
            </div>
            <div className="lg:col-span-8 space-y-6">
              <div>
                <p className="font-display font-semibold text-2xl sm:text-3xl text-white">{phase.subtitle}</p>
                <p className="text-sm sm:text-base text-[#E8E4DC]/70 leading-relaxed mt-3 max-w-2xl">{phase.desc}</p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {phase.deliverables.map((d) => (
                  <span key={d} className="px-4 py-2 rounded-full ti-glass border-white/15 text-[#E8E4DC] text-xs font-mono uppercase tracking-wider">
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
