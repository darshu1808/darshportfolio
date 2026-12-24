'use client'
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const phases = [
  {
    num: '01',
    title: 'Diagnose',
    subtitle: 'Market Tension & Cultural Audit',
    desc: 'Before producing a single frame, map where demand is leaking, what competitors repeat blindly, and which cultural edge creates immediate preference.',
    deliverables: ['Audience Tension Map', 'Channel & Funnel Audit', 'Opportunity Sizing'],
  },
  {
    num: '02',
    title: 'Position',
    subtitle: 'The Unmistakable Brand POV',
    desc: 'Distill complex business goals into one sharp strategic argument that survives both a boardroom deck and a 3-second mobile scroll.',
    deliverables: ['Core Narrative Thesis', 'Campaign Pillars', 'Messaging Architecture'],
  },
  {
    num: '03',
    title: 'Orchestrate',
    subtitle: 'Reels, Ads, Creators & AI Velocity',
    desc: 'Deploy coordinated storytelling across organic short-form video, paid Meta distribution, influencer activations, and AI-accelerated creative sprints.',
    deliverables: ['Production Direction', 'Creator Launch Wave', 'AI Testing Matrix'],
  },
  {
    num: '04',
    title: 'Compound',
    subtitle: 'Attribution & Scale Loops',
    desc: 'Double down on winning creative hooks, eliminate wasted spend, and turn single campaign spikes into durable, multi-quarter revenue engines.',
    deliverables: ['Executive Revenue Report', 'Retention Scaling', 'Next-Quarter Roadmap'],
  },
]

export default function Workflow() {
  const [active, setActive] = useState(0)
  const phase = phases[active]

  return (
    <section className="relative w-full py-24 md:py-36 px-5 sm:px-8 lg:px-14 z-10 text-[#111111] border-t border-black/15">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-12 border-b border-black/15 text-[11px] font-mono uppercase tracking-[0.22em] text-[#111111]/60">
          <span>05 / Operating Playbook</span>
          <span>How Campaigns Ship at Scale</span>
        </div>

        {/* Interactive Phase Selector Rail */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-b border-black/15 mb-12">
          {phases.map((p, i) => {
            const isSelected = i === active
            return (
              <button
                key={p.num}
                onClick={() => setActive(i)}
                className={`relative text-left py-5 px-2 sm:px-4 transition-colors ${
                  isSelected ? 'text-[#111111]' : 'text-[#111111]/40 hover:text-[#111111]/75'
                }`}
              >
                <span className="font-mono text-xs block mb-1">{p.num}</span>
                <span className="font-display uppercase text-2xl sm:text-3xl tracking-tight">
                  {p.title}
                </span>
                {isSelected && (
                  <motion.div
                    layoutId="phaseActiveBar"
                    className="absolute bottom-[-1px] left-0 right-0 h-[3px] bg-[#141812]"
                  />
                )}
              </button>
            )
          })}
        </div>

        {/* Monumental Active Phase Stage */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="grid lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-4">
              <div className="font-display text-[7rem] sm:text-[9.5rem] leading-[0.8] text-[#141812] select-none">
                {phase.num}
                <span className="inline-block w-4 h-4 rounded-full bg-[#D2FF00] ml-2 align-baseline" />
              </div>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <div>
                <p className="font-editorial text-3xl sm:text-4xl text-[#111111]/85">
                  {phase.subtitle}
                </p>
                <p className="text-base sm:text-lg text-[#111111]/72 leading-relaxed mt-3 max-w-2xl">
                  {phase.desc}
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 pt-2">
                {phase.deliverables.map((d) => (
                  <span
                    key={d}
                    className="px-4 py-2 rounded-full bg-[#141812] text-[#D2FF00] text-xs font-mono uppercase tracking-wider"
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
