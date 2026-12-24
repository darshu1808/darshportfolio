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
    setTilt({ rx: (0.5 - py) * 8, ry: (px - 0.5) * 10 })
  }

  const tabs: Array<{ key: TabKey; code: string; label: string }> = [
    { key: 'tension', code: '01', label: 'Tension' },
    { key: 'strategy', code: '02', label: 'Objectives' },
    { key: 'ecosystem', code: '03', label: 'Ecosystem' },
    { key: 'impact', code: '04', label: 'Impact' },
  ]

  return (
    <section id="work" className="relative w-full py-24 md:py-36 px-5 sm:px-8 lg:px-14 z-10 text-[#F2F0EB]">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-12 border-b border-white/12 text-[11px] font-mono uppercase tracking-[0.22em] text-[#E8E4DC]/50">
          <span>02 / Flagship Case Dossier</span>
          <span className="text-[#FF3B1F]">Tension → Strategy → Impact</span>
          <Link href="/projects" className="hover:text-[#FF3B1F]">
            Full Archive ({projects.length}) ↗
          </Link>
        </div>

        {projects.length > 1 && (
          <div className="flex flex-wrap gap-2 mb-8">
            {projects.map((p: any, i: number) => (
              <button
                key={p.id || i}
                onClick={() => { setSelectedIdx(i); setActiveTab('impact') }}
                className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider border transition-all ${
                  i === selectedIdx
                    ? 'bg-[#FF3B1F] text-white border-[#FF3B1F] font-bold'
                    : 'bg-transparent text-white/60 border-white/15 hover:border-white/40'
                }`}
              >
                0{i + 1} / {p.client || p.title}
              </button>
            ))}
          </div>
        )}

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF3B1F] mb-2">
              {project.client}
            </p>
            <h2 className="font-display font-bold uppercase text-3xl sm:text-5xl xl:text-6xl leading-[0.95] tracking-[-0.03em] max-w-4xl text-chrome">
              {project.title}
            </h2>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-2 text-[11px] font-mono uppercase tracking-widest text-white/50">
            {project.industry && <div><span className="block text-white/30">Sector</span>{project.industry}</div>}
            {project.timeline && <div><span className="block text-white/30">Window</span>{project.timeline}</div>}
          </div>
        </div>

        <div className="scene-3d grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div
            onMouseMove={handleStageMove}
            onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
            className="lg:col-span-7 relative"
          >
            <Link
              href={href}
              style={{ transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }}
              className="cube-3d group block relative aspect-[16/10] w-full rounded-[24px] overflow-hidden border border-white/15 bg-black shadow-[0_35px_90px_rgba(0,0,0,0.75)]"
            >
              {cover ? (
                <img
                  src={cover}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#0D0F14]">
                  <span className="font-display text-6xl text-white/20">CASE 0{selectedIdx + 1}</span>
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />

              <div
                style={{ transform: 'translateZ(30px)' }}
                className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4"
              >
                <div className="space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#FF3B1F]">
                    Case Film &amp; Campaign Reels
                  </span>
                  <div className="text-sm sm:text-base font-medium text-white/90 max-w-md line-clamp-2">
                    {project.description}
                  </div>
                </div>
                <span className="w-12 h-12 rounded-full bg-[#FF3B1F] text-white flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <ArrowUpRight className="w-5 h-5" />
                </span>
              </div>
            </Link>
          </div>

          <div className="lg:col-span-5 ti-glass rounded-[24px] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="grid grid-cols-4 border-b border-white/12 mb-7">
                {tabs.map((tab) => {
                  const active = activeTab === tab.key
                  return (
                    <button
                      key={tab.key}
                      onClick={() => setActiveTab(tab.key)}
                      className={`relative pb-3 text-left transition-colors ${
                        active ? 'text-[#FF3B1F]' : 'text-white/45 hover:text-white/80'
                      }`}
                    >
                      <span className="block font-mono text-[10px]">{tab.code}</span>
                      <span className="text-[11px] font-bold uppercase tracking-wider">{tab.label}</span>
                      {active && (
                        <motion.span
                          layoutId="dossierTabLine"
                          className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-[#FF3B1F]"
                        />
                      )}
                    </button>
                  )
                })}
              </div>

              <div className="min-h-[210px]">
                <AnimatePresence mode="wait">
                  {activeTab === 'tension' && (
                    <motion.div key="tension" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-4">
                      <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-white/40">The Business Tension</p>
                      <p className="text-sm sm:text-base text-[#E8E4DC]/90 leading-relaxed font-light">
                        {project.challenge || project.description}
                      </p>
                    </motion.div>
                  )}

                  {activeTab === 'strategy' && (
                    <motion.div key="strategy" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-3">
                      <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-white/40">Strategic Mandate</p>
                      <ul className="divide-y divide-white/10">
                        {(project.objectives || []).map((obj: string, idx: number) => (
                          <li key={idx} className="py-2.5 flex items-start gap-3 text-sm text-[#E8E4DC]/85">
                            <span className="font-mono text-[11px] text-[#FF3B1F] mt-0.5">0{idx + 1}</span>
                            <span>{obj}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}

                  {activeTab === 'ecosystem' && (
                    <motion.div key="ecosystem" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-3">
                      <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-white/40">Execution Channels</p>
                      <div className="divide-y divide-white/10">
                        {(project.services || []).map((svc: string, idx: number) => (
                          <div key={idx} className="py-2.5 flex items-center justify-between text-sm text-[#E8E4DC]/85">
                            <span>{svc}</span>
                            <span className="text-[10px] font-mono text-[#FF3B1F] uppercase">Live</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'impact' && (
                    <motion.div key="impact" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-3">
                      <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-white/40">Verified Outcomes</p>
                      <div className="divide-y divide-white/10">
                        {(project.results || []).map((res: string, idx: number) => (
                          <div key={idx} className="py-2.5 flex items-center justify-between gap-3">
                            <span className="text-sm font-semibold text-white">{res}</span>
                            <span className="w-2 h-2 rounded-full bg-[#FF3B1F] shrink-0" />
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
              className="mt-7 w-full inline-flex items-center justify-between px-6 py-3.5 rounded-full bg-[#FF3B1F] hover:bg-white text-white hover:text-[#060709] text-xs font-mono font-bold uppercase tracking-[0.16em] transition-colors"
            >
              <span>Open Full Case Study</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
