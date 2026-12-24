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

  if (projects.length === 0) return null

  const project = projects[selectedIdx] || projects[0]
  const href = `/projects/${project.slug || project.id}`
  const cover = project.coverImage || project.image

  const tabs: Array<{ key: TabKey; label: string }> = [
    { key: 'tension', label: 'Challenge' },
    { key: 'strategy', label: 'Goals' },
    { key: 'ecosystem', label: 'Channels' },
    { key: 'impact', label: 'Results' },
  ]

  return (
    <section id="work" className="relative w-full py-24 md:py-36 px-5 sm:px-8 lg:px-14 z-10 bg-[#1A1816] text-[#FAF8F4]">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-12 border-b border-white/15 text-xs text-[#FAF8F4]/55">
          <span>Selected Case Study</span>
          <Link href="/projects" className="hover:text-[#FAF8F4] transition-colors">
            View All Projects ({projects.length}) ↗
          </Link>
        </div>

        {projects.length > 1 && (
          <div className="flex flex-wrap gap-2 mb-8">
            {projects.map((p: any, i: number) => (
              <button
                key={p.id || i}
                onClick={() => { setSelectedIdx(i); setActiveTab('impact') }}
                className={`px-4 py-2 rounded-full text-xs border transition-colors ${
                  i === selectedIdx
                    ? 'bg-[#FAF8F4] text-[#1A1816] border-[#FAF8F4] font-medium'
                    : 'text-white/65 border-white/20 hover:border-white/50'
                }`}
              >
                {p.client || p.title}
              </button>
            ))}
          </div>
        )}

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-display italic text-2xl sm:text-3xl text-[#E39D86] mb-1">
              {project.client}
            </p>
            <h2 className="font-display font-medium text-4xl sm:text-5xl xl:text-6xl leading-[1.02] max-w-4xl">
              {project.title}
            </h2>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-2 text-xs text-[#FAF8F4]/60">
            {project.industry && <div><span className="block text-[#FAF8F4]/35 mb-0.5">Industry</span>{project.industry}</div>}
            {project.timeline && <div><span className="block text-[#FAF8F4]/35 mb-0.5">Timeline</span>{project.timeline}</div>}
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7">
            <Link href={href} className="group block relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-black">
              {cover ? (
                <img
                  src={cover}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#26231F] font-display text-4xl text-white/30">
                  {project.client}
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
                <p className="text-sm text-[#FAF8F4]/90 max-w-md line-clamp-2">{project.description}</p>
                <span className="w-11 h-11 rounded-full bg-[#FAF8F4] text-[#1A1816] flex items-center justify-center shrink-0 group-hover:bg-[#B84A2D] group-hover:text-white transition-colors">
                  <ArrowUpRight className="w-5 h-5" />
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
                      className={`relative pb-3 text-sm whitespace-nowrap transition-colors ${
                        active ? 'text-[#FAF8F4] font-medium' : 'text-[#FAF8F4]/45 hover:text-[#FAF8F4]/80'
                      }`}
                    >
                      {tab.label}
                      {active && (
                        <motion.span
                          layoutId="caseTabUnderline"
                          className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-[#E39D86]"
                        />
                      )}
                    </button>
                  )
                })}
              </div>

              <div className="min-h-[210px]">
                <AnimatePresence mode="wait">
                  {activeTab === 'tension' && (
                    <motion.p key="tension" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="text-base text-[#FAF8F4]/85 leading-relaxed">
                      {project.challenge || project.description}
                    </motion.p>
                  )}
                  {activeTab === 'strategy' && (
                    <motion.ul key="strategy" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="divide-y divide-white/10">
                      {(project.objectives || []).map((obj: string, idx: number) => (
                        <li key={idx} className="py-3 text-sm text-[#FAF8F4]/85">{obj}</li>
                      ))}
                    </motion.ul>
                  )}
                  {activeTab === 'ecosystem' && (
                    <motion.ul key="ecosystem" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="divide-y divide-white/10">
                      {(project.services || []).map((svc: string, idx: number) => (
                        <li key={idx} className="py-3 text-sm text-[#FAF8F4]/85">{svc}</li>
                      ))}
                    </motion.ul>
                  )}
                  {activeTab === 'impact' && (
                    <motion.ul key="impact" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="divide-y divide-white/10">
                      {(project.results || []).map((res: string, idx: number) => (
                        <li key={idx} className="py-3 flex items-center justify-between gap-3">
                          <span className="text-sm sm:text-base font-medium text-[#FAF8F4]">{res}</span>
                          <span className="w-1.5 h-1.5 rounded-full bg-[#E39D86] shrink-0" />
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <Link
              href={href}
              className="mt-8 w-full inline-flex items-center justify-between px-6 py-3.5 rounded-full bg-[#FAF8F4] hover:bg-[#B84A2D] text-[#1A1816] hover:text-white text-sm font-medium transition-colors"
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
