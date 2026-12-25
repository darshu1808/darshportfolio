'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { useContent } from '@/context/ContentContext'
import { AnimatedCounter, MagneticWrap, MaskedLine } from './MotionPrimitives'

type TabKey = 'tension' | 'strategy' | 'ecosystem' | 'impact'

// Synced 100% live from content.projects.items — swipe/arrow carousel for multiple projects!
export default function CaseStudies() {
  const { content } = useContent()
  const projects = content.projects?.items || []
  const [selectedIdx, setSelectedIdx] = useState(0)
  const [activeTab, setActiveTab] = useState<TabKey>('impact')
  const [touchStartX, setTouchStartX] = useState<number | null>(null)
  const [touchEndX, setTouchEndX] = useState<number | null>(null)

  if (projects.length === 0) return null

  const total = projects.length
  const safeIdx = selectedIdx % total
  const project = projects[safeIdx] || projects[0]
  const href = `/projects/${project.slug || project.id}`
  const cover = project.coverImage || project.image
  const sectionLabel = content.projects?.sectionLabel || '02 — Flagship Growth Proof'
  const trajectory = Array.isArray(project.revenueTrajectory) ? project.revenueTrajectory : []

  const goPrev = () => {
    setSelectedIdx((i) => (i - 1 + total) % total)
    setActiveTab('impact')
  }
  const goNext = () => {
    setSelectedIdx((i) => (i + 1) % total)
    setActiveTab('impact')
  }

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEndX(null)
    setTouchStartX(e.targetTouches[0].clientX)
  }
  const onTouchMove = (e: React.TouchEvent) => setTouchEndX(e.targetTouches[0].clientX)
  const onTouchEnd = () => {
    if (touchStartX === null || touchEndX === null || total <= 1) return
    const dist = touchStartX - touchEndX
    if (dist > 50) goNext()
    else if (dist < -50) goPrev()
  }

  const tabs: Array<{ key: TabKey; label: string }> = [
    { key: 'tension', label: 'Challenge' },
    { key: 'strategy', label: 'Goals' },
    { key: 'ecosystem', label: 'Channels' },
    { key: 'impact', label: 'Results' },
  ]

  return (
    <section
      id="work"
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      className="relative w-full py-24 md:py-36 px-5 sm:px-8 lg:px-14 z-10 bg-[#141812] topo-dark text-[#F5F5F0]"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-10 border-b border-white/12 text-[11px] font-bold uppercase tracking-[0.18em] text-white/55">
          <span>{sectionLabel}</span>
          <div className="flex items-center gap-5">
            {total > 1 && (
              <span className="text-[#D2FF00] tabular-nums">
                {String(safeIdx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
            )}
            <Link href="/projects" className="hover:text-[#D2FF00] transition-colors">
              All Projects ({total}) ↗
            </Link>
          </div>
        </div>

        {/* Multi-Project Swipe / Selector Bar (appears automatically when you add 2+ projects!) */}
        {total > 1 && (
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {projects.map((p: any, i: number) => (
                <button
                  key={p.id || i}
                  onClick={() => {
                    setSelectedIdx(i)
                    setActiveTab('impact')
                  }}
                  className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-[0.08em] border whitespace-nowrap transition-colors ${
                    i === safeIdx
                      ? 'bg-[#D2FF00] text-[#111112] border-[#D2FF00]'
                      : 'text-white/65 border-white/20 hover:border-[#D2FF00] hover:text-[#D2FF00]'
                  }`}
                >
                  {p.client || p.title}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={goPrev}
                aria-label="Previous project"
                className="w-10 h-10 rounded-xl border border-white/20 hover:bg-[#D2FF00] hover:text-[#111112] hover:border-[#D2FF00] text-white flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={goNext}
                aria-label="Next project"
                className="w-10 h-10 rounded-xl border border-white/20 hover:bg-[#D2FF00] hover:text-[#111112] hover:border-[#D2FF00] text-white flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={project.id || safeIdx}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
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

            {/* Editable per-project Revenue Trajectory Visual */}
            {trajectory.length > 0 && (
              <div className="mb-14 rounded-2xl bg-[#1D201B] border border-white/10 p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#D2FF00]">
                    Revenue Trajectory — {project.client || project.title}
                  </span>
                  {project.trajectoryMeta && (
                    <span className="text-[11px] uppercase tracking-[0.14em] text-white/50 font-semibold">
                      {project.trajectoryMeta}
                    </span>
                  )}
                </div>

                <div
                  className={`grid gap-6 ${
                    trajectory.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'
                  }`}
                >
                  {trajectory.map((bar: any, i: number) => (
                    <div key={i} className="space-y-2.5">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/65">
                          0{i + 1} — {bar.stage}
                        </span>
                        <AnimatedCounter
                          value={String(bar.amount || '')}
                          className={`font-display font-bold text-2xl sm:text-3xl leading-none tracking-[-0.03em] ${
                            bar.accent ? 'text-[#D2FF00]' : 'text-white'
                          }`}
                        />
                      </div>
                      <div className="h-3 w-full rounded-full bg-white/10 overflow-hidden">
                        <motion.div
                          initial={{ width: '0%' }}
                          whileInView={{ width: `${Math.min(100, Math.max(5, Number(bar.pct) || 50))}%` }}
                          viewport={{ once: true, amount: 0.4 }}
                          transition={{ duration: 0.85, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                          className={`h-full rounded-full ${
                            bar.accent ? 'bg-[#D2FF00]' : 'bg-white/75'
                          }`}
                        />
                      </div>
                      {bar.sub && <p className="text-xs text-white/50">{bar.sub}</p>}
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
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
