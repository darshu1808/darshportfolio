'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useContent } from '@/context/ContentContext'
import { AnimatedCounter, MagneticWrap, MaskedLine } from './MotionPrimitives'

type TabKey = 'tension' | 'strategy' | 'ecosystem' | 'impact'

const revenueBars = [
  { stage: 'Baseline', amount: '₹4L', sub: 'Starting monthly revenue', pct: 16, accent: false },
  { stage: 'Scaled Run-Rate', amount: '₹22L', sub: '+450% across 3 outlets', pct: 69, accent: false },
  { stage: 'Flagship Launch', amount: '₹32L+', sub: 'Single-month peak (150 seats)', pct: 100, accent: true },
]

export default function CaseStudies() {
  const { content } = useContent()
  const projects = content.projects?.items || []
  const [selectedIdx, setSelectedIdx] = useState(0)
  const [activeTab, setActiveTab] = useState<TabKey>('impact')

  if (projects.length === 0) return null

  const project = projects[selectedIdx] || projects[0]
  const href = `/projects/${project.slug || project.id}`
  const cover = project.coverImage || project.image
  const isHOF = /falafel|hof/i.test(`${project.client || ''} ${project.title || ''}`)

  const tabs: Array<{ key: TabKey; label: string }> = [
    { key: 'tension', label: 'Challenge' },
    { key: 'strategy', label: 'Goals' },
    { key: 'ecosystem', label: 'Channels' },
    { key: 'impact', label: 'Results' },
  ]

  return (
    <section
      id="work"
      className="relative w-full py-24 md:py-36 px-5 sm:px-8 lg:px-14 z-10 bg-[#141812] topo-dark text-[#F5F5F0]"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-12 border-b border-white/12 text-[11px] font-bold uppercase tracking-[0.18em] text-white/55">
          <span>02 — Flagship Growth Proof</span>
          <Link href="/projects" className="hover:text-[#D2FF00] transition-colors">
            All Projects ({projects.length}) ↗
          </Link>
        </div>

        {projects.length > 1 && (
          <div className="flex flex-wrap gap-2 mb-8">
            {projects.map((p: any, i: number) => (
              <button
                key={p.id || i}
                onClick={() => {
                  setSelectedIdx(i)
                  setActiveTab('impact')
                }}
                className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-[0.08em] border transition-colors ${
                  i === selectedIdx
                    ? 'bg-[#D2FF00] text-[#111112] border-[#D2FF00]'
                    : 'text-white/65 border-white/20 hover:border-[#D2FF00] hover:text-[#D2FF00]'
                }`}
              >
                {p.client || p.title}
              </button>
            ))}
          </div>
        )}

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-signature text-3xl sm:text-4xl text-[#D2FF00] leading-none mb-2">
              {project.client}
            </p>
            <h2 className="font-display font-bold uppercase text-3xl sm:text-5xl xl:text-6xl leading-[0.96] tracking-[-0.03em] max-w-4xl text-white">
              <MaskedLine>{project.title}</MaskedLine>
            </h2>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-2 text-xs text-white/65">
            {project.industry && (
              <div>
                <span className="block uppercase tracking-[0.16em] text-[10px] text-[#D2FF00]/80 mb-0.5">
                  Industry
                </span>
                {project.industry}
              </div>
            )}
            {project.timeline && (
              <div>
                <span className="block uppercase tracking-[0.16em] text-[10px] text-[#D2FF00]/80 mb-0.5">
                  Timeline
                </span>
                {project.timeline}
              </div>
            )}
          </div>
        </div>

        {/* CMO-Grade Revenue Transformation Visual (shown for real HOF data) */}
        {isHOF && (
          <div className="mb-14 rounded-2xl bg-[#1D201B] border border-white/10 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#D2FF00]">
                Revenue Trajectory — House of Falafel
              </span>
              <span className="text-[11px] uppercase tracking-[0.14em] text-white/50 font-semibold">
                40 → 150 Seats • 3 Surat Outlets • 100+ Creators
              </span>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {revenueBars.map((bar, i) => (
                <div key={bar.stage} className="space-y-2.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/65">
                      0{i + 1} — {bar.stage}
                    </span>
                    <AnimatedCounter
                      value={bar.amount}
                      className={`font-display font-bold text-2xl sm:text-3xl leading-none tracking-[-0.03em] ${
                        bar.accent ? 'text-[#D2FF00]' : 'text-white'
                      }`}
                    />
                  </div>
                  <div className="h-3 w-full rounded-full bg-white/10 overflow-hidden">
                    <motion.div
                      initial={{ width: '0%' }}
                      whileInView={{ width: `${bar.pct}%` }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.9, delay: i * 0.14, ease: [0.22, 1, 0.36, 1] }}
                      className={`h-full rounded-full ${
                        bar.accent ? 'bg-[#D2FF00]' : 'bg-white/75'
                      }`}
                    />
                  </div>
                  <p className="text-xs text-white/50">{bar.sub}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7">
            <Link
              href={href}
              className="group block relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#1D201B] border border-white/10 hover:border-[#D2FF00]/60 transition-colors"
            >
              {cover ? (
                <img
                  src={cover}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center font-display font-bold text-4xl uppercase text-white/25 tracking-[-0.02em]">
                  {project.client}
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#141812]/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
                <p className="text-sm text-white/90 max-w-md line-clamp-2">{project.description}</p>
                <span className="w-12 h-12 rounded-xl bg-[#D2FF00] text-[#111112] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <ArrowUpRight className="w-5 h-5 stroke-[2.5]" />
                </span>
              </div>
            </Link>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center gap-6 border-b border-white/15 mb-7 overflow-x-auto">
                {tabs.map((tab) => {
                  const active = activeTab === tab.key
                  return (
                    <button
                      key={tab.key}
                      onClick={() => setActiveTab(tab.key)}
                      className={`relative pb-3 text-xs font-bold uppercase tracking-[0.14em] whitespace-nowrap transition-colors ${
                        active ? 'text-[#D2FF00]' : 'text-white/45 hover:text-white/85'
                      }`}
                    >
                      {tab.label}
                      {active && (
                        <motion.span
                          layoutId="landoCaseTabUnderline"
                          className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-[#D2FF00]"
                        />
                      )}
                    </button>
                  )
                })}
              </div>

              <div className="min-h-[210px]">
                <AnimatePresence mode="wait">
                  {activeTab === 'tension' && (
                    <motion.p
                      key="tension"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="text-base text-white/85 leading-relaxed"
                    >
                      {project.challenge || project.description}
                    </motion.p>
                  )}
                  {activeTab === 'strategy' && (
                    <motion.ul
                      key="strategy"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="divide-y divide-white/10"
                    >
                      {(project.objectives || []).map((obj: string, idx: number) => (
                        <li key={idx} className="py-3 text-sm text-white/85">
                          {obj}
                        </li>
                      ))}
                    </motion.ul>
                  )}
                  {activeTab === 'ecosystem' && (
                    <motion.ul
                      key="ecosystem"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="divide-y divide-white/10"
                    >
                      {(project.services || []).map((svc: string, idx: number) => (
                        <li key={idx} className="py-3 text-sm text-white/85">
                          {svc}
                        </li>
                      ))}
                    </motion.ul>
                  )}
                  {activeTab === 'impact' && (
                    <motion.ul
                      key="impact"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="divide-y divide-white/10"
                    >
                      {(project.results || []).map((res: string, idx: number) => (
                        <li key={idx} className="py-3 flex items-center justify-between gap-3">
                          <span className="text-sm sm:text-base font-semibold text-white">
                            {res}
                          </span>
                          <span className="w-2 h-2 rounded-full bg-[#D2FF00] shrink-0" />
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <MagneticWrap className="w-full mt-8">
              <Link
                href={href}
                className="w-full inline-flex items-center justify-between px-6 py-4 rounded-xl bg-[#D2FF00] hover:bg-[#C4EE00] text-[#111112] text-xs font-extrabold uppercase tracking-[0.1em] transition-colors"
              >
                <span>Open Full Case Study</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
              </Link>
            </MagneticWrap>
          </div>
        </div>
      </div>
    </section>
  )
}
