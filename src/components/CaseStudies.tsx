'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useContent } from '@/context/ContentContext'

type TabKey = 'tension' | 'strategy' | 'ecosystem' | 'impact'

export default function CaseStudies() {
  const { content } = useContent()
  const projects = content.projects?.items || []
  const [selectedIdx, setSelectedIdx] = useState(0)
  const [activeTab, setActiveTab] = useState<TabKey>('impact')
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })

  if (projects.length === 0) return null

  const project = projects[selectedIdx] || projects[0]
  const href = `/projects/${project.slug || project.id}`
  const cover = project.coverImage || project.image

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    setTilt({ rx: (0.5 - py) * 7, ry: (px - 0.5) * 9 })
  }

  const tabs: Array<{ key: TabKey; code: string; label: string }> = [
    { key: 'tension', code: '01', label: 'Tension' },
    { key: 'strategy', code: '02', label: 'Objectives' },
    { key: 'ecosystem', code: '03', label: 'Ecosystem' },
    { key: 'impact', code: '04', label: 'Impact' },
  ]

  return (
    <section id="work" className="relative w-full py-24 md:py-36 px-5 sm:px-8 lg:px-14 z-10 topo-dark text-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto">
        {/* Top Executive Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-10 border-b border-white/12 text-[11px] font-mono uppercase tracking-[0.22em] text-white/50">
          <span>02 / Flagship Case Dossier</span>
          <span className="text-[#D2FF00]">Problem → Strategy → Business Result</span>
          <Link href="/projects" className="hover:text-[#D2FF00] transition-colors">
            Full Archive ({projects.length}) ↗
          </Link>
        </div>

        {/* Project Switcher Tabs when multiple projects exist */}
        {projects.length > 1 && (
          <div className="flex flex-wrap gap-2 mb-8">
            {projects.map((p: any, i: number) => (
              <button
                key={p.id || i}
                onClick={() => { setSelectedIdx(i); setActiveTab('impact') }}
                className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider border transition-all ${
                  i === selectedIdx
                    ? 'bg-[#D2FF00] text-[#111111] border-[#D2FF00] font-bold'
                    : 'bg-transparent text-white/65 border-white/15 hover:border-white/40'
                }`}
              >
                0{i + 1} / {p.client || p.title}
              </button>
            ))}
          </div>
        )}

        {/* Headline Block */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-editorial text-2xl sm:text-3xl text-[#D2FF00] mb-1">
              {project.client}
            </p>
            <h2 className="font-display uppercase text-4xl sm:text-6xl xl:text-7xl leading-[0.9] tracking-[-0.02em] max-w-4xl">
              {project.title}
            </h2>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-2 text-xs font-mono uppercase tracking-widest text-white/55">
            {project.industry && <div><span className="block text-white/30">Sector</span>{project.industry}</div>}
            {project.timeline && <div><span className="block text-white/30">Window</span>{project.timeline}</div>}
          </div>
        </div>

        {/* Interactive 3D Perspective Dossier Stage */}
        <div className="scene-3d grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left: 3D Tilting Visual Plate */}
          <div
            onMouseMove={handleStageMove}
            onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
            className="lg:col-span-7 relative"
          >
            <Link
              href={href}
              style={{ transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }}
              className="cube-3d group block relative aspect-[16/10] w-full rounded-[24px] overflow-hidden border border-white/15 bg-black shadow-[0_35px_90px_rgba(0,0,0,0.65)]"
            >
              {cover ? (
                <img
                  src={cover}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale-[35%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#1D211B]">
                  <span className="font-display text-6xl text-white/25">CASE 0{selectedIdx + 1}</span>
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />

              {/* Floating Foreground Depth Layer */}
              <div
                style={{ transform: 'translateZ(30px)' }}
                className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4"
              >
                <div className="space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#D2FF00]">
                    Interactive Case Film &amp; Reels
                  </span>
                  <div className="text-sm sm:text-base font-medium text-white/90 max-w-md line-clamp-2">
                    {project.description}
                  </div>
                </div>
                <span className="w-12 h-12 rounded-full bg-[#D2FF00] text-[#111111] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <ArrowUpRight className="w-5 h-5" />
                </span>
              </div>
            </Link>
          </div>

          {/* Right: 4-Tab CMO Executive Narrative Switcher */}
          <div className="lg:col-span-5 flex flex-col justify-between border-t border-white/15 pt-6 lg:border-t-0 lg:border-l lg:border-white/15 lg:pl-10 lg:pt-0">
            <div>
              {/* Crisp Tab Rail */}
              <div className="grid grid-cols-4 border-b border-white/15 mb-7">
                {tabs.map((tab) => {
                  const active = activeTab === tab.key
                  return (
                    <button
                      key={tab.key}
                      onClick={() => setActiveTab(tab.key)}
                      className={`relative pb-3 text-left transition-colors ${
                        active ? 'text-[#D2FF00]' : 'text-white/45 hover:text-white/80'
                      }`}
                    >
                      <span className="block font-mono text-[10px]">{tab.code}</span>
                      <span className="text-xs font-bold uppercase tracking-wider">{tab.label}</span>
                      {active && (
                        <motion.span
                          layoutId="dossierTabUnderline"
                          className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-[#D2FF00]"
                        />
                      )}
                    </button>
                  )
                })}
              </div>

              {/* Animated Tab Body */}
              <div className="min-h-[210px]">
                <AnimatePresence mode="wait">
                  {activeTab === 'tension' && (
                    <motion.div
                      key="tension"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-4"
                    >
                      <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-white/45">
                        The Business Tension
                      </p>
                      <p className="text-base sm:text-lg text-white/90 leading-relaxed font-light">
                        {project.challenge || project.description}
                      </p>
                    </motion.div>
                  )}

                  {activeTab === 'strategy' && (
                    <motion.div
                      key="strategy"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-3"
                    >
                      <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-white/45 mb-2">
                        Strategic Mandate &amp; Goals
                      </p>
                      <ul className="divide-y divide-white/10">
                        {(project.objectives || []).map((obj: string, idx: number) => (
                          <li key={idx} className="py-2.5 flex items-start gap-3 text-sm text-white/85">
                            <span className="font-mono text-[11px] text-[#D2FF00] mt-0.5">0{idx + 1}</span>
                            <span>{obj}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}

                  {activeTab === 'ecosystem' && (
                    <motion.div
                      key="ecosystem"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-4"
                    >
                      <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-white/45">
                        Integrated Execution Channels
                      </p>
                      <div className="divide-y divide-white/10">
                        {(project.services || []).map((svc: string, idx: number) => (
                          <div key={idx} className="py-2.5 flex items-center justify-between text-sm text-white/85">
                            <span>{svc}</span>
                            <span className="text-[10px] font-mono text-[#D2FF00] uppercase">Active</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'impact' && (
                    <motion.div
                      key="impact"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-3"
                    >
                      <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-white/45 mb-2">
                        Verified Commercial Outcomes
                      </p>
                      <div className="divide-y divide-white/10">
                        {(project.results || []).map((res: string, idx: number) => (
                          <div key={idx} className="py-2.5 flex items-center justify-between gap-3">
                            <span className="text-sm sm:text-base font-semibold text-white">{res}</span>
                            <span className="w-2 h-2 rounded-full bg-[#D2FF00] shrink-0" />
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <Link
              href={href}
              className="mt-8 w-full inline-flex items-center justify-between px-6 py-4 rounded-full bg-[#D2FF00] hover:bg-white text-[#111111] text-xs font-extrabold uppercase tracking-[0.16em] transition-colors"
            >
              <span>Open Full Case Study &amp; Reels</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
