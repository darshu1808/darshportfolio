'use client'
import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { useContent } from '@/context/ContentContext'
import GlobalCanvas from '@/components/GlobalCanvas'
import Navigation from '@/components/Navigation'
import CustomCursor from '@/components/CustomCursor'
import Contact from '@/components/Contact'

function getCloudinaryPoster(url: string): string | undefined {
  if (!url || !url.includes('res.cloudinary.com') || !url.includes('/video/upload/')) return undefined
  return url
    .replace('/video/upload/', '/video/upload/so_1.5,f_jpg,q_auto/')
    .replace(/\.(mp4|mov|webm)(\?.*)?$/i, '.jpg')
}

export default function ProjectsPage() {
  const { content } = useContent()
  const projects = content.projects?.items || []

  return (
    <>
      <CustomCursor />
      <GlobalCanvas />
      <Navigation />

      <main className="relative w-full min-h-screen flex flex-col z-10 text-[#111112] pt-24 sm:pt-28 overflow-x-hidden">
        <div className="max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-14 pb-20 md:pb-28 flex-1">
          {/* Top Breadcrumb Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-12 border-b border-[#111112]/12">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#555550] hover:text-[#141812] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#555550]">
              {projects.length} {projects.length === 1 ? 'Case Study' : 'Case Studies'}
            </span>
          </div>

          {/* Editorial Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mb-14 md:mb-20 grid lg:grid-cols-12 gap-8 items-end"
          >
            <div className="lg:col-span-8">
              <p className="font-signature text-3xl sm:text-4xl text-[#141812] leading-none mb-2">
                {content.projects?.tagline || 'Selected Work'}
              </p>
              <h1 className="font-display font-bold uppercase text-[clamp(2.6rem,6.4vw,5.4rem)] leading-[0.92] tracking-[-0.04em] text-[#141812]">
                {content.projects?.title || (
                  <>
                    CAMPAIGNS &amp;{' '}
                    <span className="inline-block bg-[#D2FF00] px-2.5 rounded-md leading-[1.0]">
                      WORK
                    </span>
                  </>
                )}
              </h1>
            </div>
            <p className="lg:col-span-4 text-sm sm:text-base text-[#555550] leading-relaxed">
              {content.projects?.description ||
                'Multi-outlet growth campaigns, short-form storytelling, and brand positioning built for measurable commercial impact.'}
            </p>
          </motion.div>

          {/* Projects Showcase */}
          {projects.length > 0 ? (
            <div
              className={
                projects.length === 1
                  ? 'grid grid-cols-1 gap-10'
                  : 'grid md:grid-cols-2 gap-8 lg:gap-10'
              }
            >
              {projects.map((project: any, i: number) => {
                const isSingle = projects.length === 1
                const cover = project.coverImage || project.image
                const fallbackVideo =
                  project.video ||
                  (typeof project.verticalReels?.[0] === 'string'
                    ? project.verticalReels[0]
                    : project.verticalReels?.[0]?.url) ||
                  (typeof project.horizontalReels?.[0] === 'string'
                    ? project.horizontalReels[0]
                    : project.horizontalReels?.[0]?.url)
                const href = `/projects/${project.slug || project.id}`

                return (
                  <motion.div
                    key={project.id || i}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: i * 0.08 }}
                  >
                    <Link
                      href={href}
                      className={`group block rounded-[28px] overflow-hidden bg-[#141812] topo-dark text-[#F5F5F0] border border-[#141812]/10 hover:border-[#D2FF00] shadow-[0_24px_60px_rgba(20,24,18,0.16)] transition-all duration-300 ${
                        isSingle ? 'grid lg:grid-cols-12' : 'flex flex-col h-full'
                      }`}
                    >
                      {/* Cover Media */}
                      <div
                        className={`relative overflow-hidden bg-[#1D201B] ${
                          isSingle ? 'lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[440px]' : 'aspect-[16/10]'
                        }`}
                      >
                        {cover ? (
                          <img
                            src={cover}
                            alt={project.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                        ) : fallbackVideo ? (
                          <video
                            src={fallbackVideo}
                            poster={getCloudinaryPoster(fallbackVideo)}
                            loop
                            muted
                            playsInline
                            preload="metadata"
                            onMouseEnter={(e) => e.currentTarget.play().catch(() => {})}
                            onMouseLeave={(e) => e.currentTarget.pause()}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center font-display font-bold text-6xl uppercase text-white/20">
                            {project.client?.charAt(0) || project.title?.charAt(0) || 'P'}
                          </div>
                        )}

                        <div className="absolute inset-0 bg-gradient-to-t from-[#141812]/70 via-transparent to-transparent pointer-events-none" />

                        {/* Badges */}
                        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                          <span className="px-3 py-1 rounded-lg bg-[#D2FF00] text-[#111112] text-[10px] font-extrabold uppercase tracking-[0.12em]">
                            {project.category || 'Case Study'}
                          </span>
                          {project.featured && (
                            <span className="px-3 py-1 rounded-lg bg-[#141812]/85 backdrop-blur-sm border border-white/15 text-white text-[10px] font-bold uppercase tracking-[0.12em]">
                              Featured
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Project Copy & KPIs */}
                      <div
                        className={`p-7 sm:p-9 flex flex-col justify-between gap-6 ${
                          isSingle ? 'lg:col-span-5' : 'flex-1'
                        }`}
                      >
                        <div className="space-y-4">
                          <div className="flex items-center justify-between gap-3">
                            <span className="font-signature text-2xl sm:text-3xl text-[#D2FF00] leading-none">
                              {project.client}
                            </span>
                            {project.timeline && (
                              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/50">
                                {project.timeline}
                              </span>
                            )}
                          </div>

                          <h2 className="font-display font-bold uppercase text-2xl sm:text-3xl xl:text-4xl leading-[1.02] tracking-[-0.03em] text-white group-hover:text-[#D2FF00] transition-colors">
                            {project.title}
                          </h2>

                          <p className="text-sm text-white/72 leading-relaxed line-clamp-3">
                            {project.description}
                          </p>

                          {/* Results Pills */}
                          {project.results?.length > 0 && (
                            <div className="flex flex-wrap gap-2 pt-2">
                              {project.results.slice(0, isSingle ? 6 : 4).map((result: string, ri: number) => (
                                <span
                                  key={ri}
                                  className="px-3 py-1.5 rounded-lg bg-[#D2FF00]/12 border border-[#D2FF00]/40 text-[#D2FF00] text-[11px] font-semibold"
                                >
                                  {result}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="flex items-center justify-between pt-5 border-t border-white/12">
                          <span className="text-xs font-extrabold uppercase tracking-[0.12em] text-white group-hover:text-[#D2FF00] transition-colors">
                            Open Case Study
                          </span>
                          <span className="w-11 h-11 rounded-xl bg-[#D2FF00] text-[#111112] flex items-center justify-center group-hover:scale-105 transition-transform">
                            <ArrowUpRight className="w-5 h-5 stroke-[2.5]" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                )
              })}
            </div>
          ) : (
            <div className="text-center py-24 rounded-3xl border border-[#111112]/12 bg-[#EFEFE9]/60">
              <p className="font-display font-bold uppercase text-2xl text-[#141812] mb-2">
                No Projects Yet
              </p>
              <p className="text-sm text-[#555550] mb-6">
                Add your first case study from the admin panel.
              </p>
              <Link href="/admin" className="lando-pill">
                <span>Open Admin Panel</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
              </Link>
            </div>
          )}
        </div>

        <Contact id="contact" />
      </main>
    </>
  )
}
