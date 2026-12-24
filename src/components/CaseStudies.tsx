'use client'
import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useContent } from '@/context/ContentContext'

export default function CaseStudies() {
  const { content } = useContent()
  const projects = content.projects?.items || []

  if (projects.length === 0) return null

  return (
    <section className="relative w-full py-24 md:py-32 px-5 sm:px-8 z-10 topo-dark text-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Top Tick-Ruler Bar */}
        <div className="flex items-center justify-between gap-4 pb-8 mb-12 border-b border-white/10">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#D2FF00]">
              {content.projects?.tagline || 'Selected Case Studies'}
            </span>
            <h2 className="font-display uppercase text-5xl sm:text-6xl md:text-7xl leading-[0.9] mt-2">
              {content.projects?.title || 'Featured Work'}
            </h2>
          </div>

          <Link
            href="/projects"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D2FF00] hover:bg-white text-[#111111] text-xs font-extrabold uppercase tracking-[0.14em] shrink-0"
          >
            <span>All Projects</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Dynamic Project Cards — Full-width Spotlight Split for 1 project, Grid for 2+ */}
        {projects.length === 1 ? (
          (() => {
            const project = projects[0]
            const href = `/projects/${project.slug || project.id}`
            const cover = project.coverImage || project.image
            const topResults = (project.results || []).slice(0, 3)

            return (
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <Link
                  href={href}
                  className="group grid lg:grid-cols-12 rounded-[32px] overflow-hidden bg-white/[0.04] border border-white/10 hover:border-[#D2FF00] transition-all duration-300"
                >
                  <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[420px] overflow-hidden bg-black">
                    {cover ? (
                      <img
                        src={cover}
                        alt={project.title}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-[#1D211B]">
                        <span className="font-display text-6xl text-white/25">01</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <span className="absolute top-5 left-5 px-3.5 py-1.5 rounded-full bg-black/75 backdrop-blur-md text-[11px] font-mono uppercase tracking-wider text-white border border-white/15">
                      {project.category || 'Flagship Case Study'}
                    </span>
                  </div>

                  <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between gap-6">
                    <div>
                      <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#D2FF00] mb-2">
                        {project.client}
                      </p>
                      <h3 className="font-display uppercase text-3xl sm:text-4xl lg:text-5xl leading-[0.95] text-white group-hover:text-[#D2FF00] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm sm:text-base text-white/70 leading-relaxed mt-4 line-clamp-4">
                        {project.description}
                      </p>

                      {topResults.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-6">
                          {topResults.map((res: string, rIdx: number) => (
                            <span
                              key={rIdx}
                              className="px-3 py-1 rounded-full bg-[#D2FF00] text-[#111111] text-[11px] font-bold"
                            >
                              {res}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-5 border-t border-white/10">
                      <span className="text-xs font-mono uppercase tracking-widest text-white/65 group-hover:text-white">
                        Open Full Case Study
                      </span>
                      <div className="w-11 h-11 rounded-full bg-[#D2FF00] text-[#111111] flex items-center justify-center group-hover:scale-110 transition-transform">
                        <ArrowUpRight className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            )
          })()
        ) : (
        <div className={`grid gap-6 ${projects.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'}`}>
          {projects.map((project: any, index: number) => {
            const href = `/projects/${project.slug || project.id}`
            const cover = project.coverImage || project.image
            const topResult = project.results?.[0]

            return (
              <motion.div
                key={project.id || index}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
              >
                <Link
                  href={href}
                  className="group block rounded-[28px] overflow-hidden bg-white/[0.04] border border-white/10 hover:border-[#D2FF00] transition-all duration-300 h-full flex flex-col"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-black">
                    {cover ? (
                      <img
                        src={cover}
                        alt={project.title}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-[#1D211B]">
                        <span className="font-display text-4xl text-white/25">0{index + 1}</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-[10px] font-mono uppercase tracking-wider text-white border border-white/15">
                        {project.category || 'Campaign'}
                      </span>
                    </div>
                    {topResult && (
                      <div className="absolute bottom-4 left-4 right-4">
                        <span className="inline-block px-3 py-1 rounded-full bg-[#D2FF00] text-[#111111] text-[11px] font-bold">
                          {topResult}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-white/45 mb-1">
                        {project.client}
                      </p>
                      <h3 className="font-display uppercase text-2xl sm:text-3xl leading-tight text-white group-hover:text-[#D2FF00] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-white/60 mt-2 line-clamp-2">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-white/10">
                      <span className="text-xs font-mono uppercase tracking-wider text-white/55 group-hover:text-white">
                        Open Case Study
                      </span>
                      <div className="w-9 h-9 rounded-full border border-white/20 group-hover:bg-[#D2FF00] group-hover:border-[#D2FF00] group-hover:text-[#111111] flex items-center justify-center transition-all">
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>
        )}

        <div className="mt-10 text-center sm:hidden">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D2FF00] text-[#111111] text-xs font-extrabold uppercase tracking-[0.14em]"
          >
            <span>All Projects</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
