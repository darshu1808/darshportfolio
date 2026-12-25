'use client'
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useContent } from '@/context/ContentContext'
import { MagneticWrap } from './MotionPrimitives'

const servicePlaybooks: Record<
  string,
  { outcome: string; stage: string; deliverables: string[] }
> = {
  'Social Media Management': {
    outcome: 'Brand Authority',
    stage: 'Launch & Retain',
    deliverables: ['Content Calendars', 'Community Growth', 'Monthly Reporting'],
  },
  'Content Strategy': {
    outcome: '12M+ Reach Potential',
    stage: 'Awareness & Scale',
    deliverables: ['Narrative Pillars', 'Reel Hooks', 'Campaign Scripting'],
  },
  'Meta Ads': {
    outcome: 'Revenue & ROAS',
    stage: 'Growth & Scale',
    deliverables: ['Full-Funnel Setup', 'Creative Testing', 'Hyper-Local Targeting'],
  },
  'Creative Direction': {
    outcome: 'Visual Consistency',
    stage: 'Rebrand & Launch',
    deliverables: ['Shoot Direction', 'Visual Identity', 'Ad Art Direction'],
  },
  'AI Automation': {
    outcome: '3× Faster Execution',
    stage: 'Operations Scale',
    deliverables: ['Content Workflows', 'Insight Mining', 'Automated Funnels'],
  },
  'Growth Strategy': {
    outcome: '+450% Scale Playbook',
    stage: 'Multi-Outlet Scale',
    deliverables: ['Market Audit', 'Creator Launches', 'Revenue Roadmaps'],
  },
}

const fallbackCapabilities = Object.entries(servicePlaybooks).map(([title, meta], i) => ({
  code: `0${i + 1}`,
  title,
  outcome: meta.outcome,
  stage: meta.stage,
  deliverables: meta.deliverables,
  detail: 'Structured brand & growth execution tied directly to commercial revenue and cultural recall.',
}))

export default function Services() {
  const { content } = useContent()
  const [hoveredIdx, setHoveredIdx] = useState<number>(0)

  const sectionLabel = content.services?.sectionLabel || '03 — Campaign Playbook'
  const sectionRight = content.services?.sectionRight || 'Deliverables & KPIs'

  const list =
    content.services?.items?.length > 0
      ? content.services.items.map((item: any, i: number) => {
          const meta = servicePlaybooks[item.title] || fallbackCapabilities[i % fallbackCapabilities.length]
          return {
            code: String(i + 1).padStart(2, '0'),
            title: item.title,
            outcome: item.outcome || meta.outcome,
            stage: item.stage || meta.stage,
            deliverables:
              Array.isArray(item.deliverables) && item.deliverables.length > 0
                ? item.deliverables
                : meta.deliverables,
            detail: item.desc,
          }
        })
      : fallbackCapabilities

  const active = list[hoveredIdx] || list[0]

  return (
    <section
      id="services"
      className="relative w-full py-24 md:py-36 px-5 sm:px-8 lg:px-14 z-10 text-[#111112] border-t border-[#111112]/12"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-12 border-b border-[#111112]/12 text-[11px] font-bold uppercase tracking-[0.18em] text-[#555550]">
          <span>{sectionLabel}</span>
          <span>{sectionRight}</span>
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
                      ? 'bg-[#141812] text-[#F5F5F0] rounded-xl translate-x-1'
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
                    className={`w-5 h-5 shrink-0 transition-transform ${
                      isActive ? 'text-[#D2FF00] rotate-12' : 'text-[#111112]/30'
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
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="bg-[#141812] topo-dark text-[#F5F5F0] rounded-2xl p-8 sm:p-10 min-h-[340px] flex flex-col justify-between shadow-2xl border border-white/10"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#D2FF00]">
                    Playbook — {active.code}
                  </p>
                  <span className="px-2.5 py-1 rounded-md bg-white/10 text-[10px] font-bold uppercase tracking-[0.12em] text-white/80">
                    {active.stage}
                  </span>
                </div>

                <div className="my-7 space-y-4">
                  <div className="font-display font-bold uppercase text-3xl sm:text-4xl text-[#D2FF00] leading-[1.02] tracking-[-0.03em]">
                    {active.outcome}
                  </div>
                  <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                    {active.detail}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {(active.deliverables || []).map((d: string) => (
                      <span
                        key={d}
                        className="px-3 py-1.5 rounded-lg bg-[#D2FF00]/12 border border-[#D2FF00]/35 text-[#D2FF00] text-[10px] font-bold uppercase tracking-[0.1em]"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>

                <MagneticWrap>
                  <a href="#contact" className="lando-pill self-start">
                    <span>Discuss Scope</span>
                    <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                  </a>
                </MagneticWrap>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
