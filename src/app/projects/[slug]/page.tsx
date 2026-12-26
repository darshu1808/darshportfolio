'use client'
import React, { useState, useEffect, useMemo } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
  Play,
  Calendar,
  Wrench,
  Briefcase,
  Building2,
} from 'lucide-react'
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

interface DeckItem {
  id: string
  url: string
  type: 'video' | 'image'
  caption?: string
}

// Pure "WHAT'S UP on socials" fanned deck — zero hover text, zero dots, zero clutter
function SocialFanDeck({
  titleTop,
  titleBottom,
  items,
  variant = 'vertical',
  onOpen,
  glow = true,
}: {
  titleTop: string
  titleBottom: string
  items: DeckItem[]
  variant?: 'vertical' | 'horizontal' | 'portrait'
  onOpen: (item: DeckItem) => void
  glow?: boolean
}) {
  const [activeOffset, setActiveOffset] = useState(0)
  const [touchStartX, setTouchStartX] = useState<number | null>(null)
  const [touchEndX, setTouchEndX] = useState<number | null>(null)

  const total = items.length
  // Universal rule for ALL media types (vertical reels, horizontal films, creatives):
  // 1 -> single centered, 2 -> balanced side-by-side pair, 3-4 -> 1L/1C/1R, 5+ -> 2L/1C/2R
  const visibleCount = total >= 5 ? 5 : total >= 3 ? 3 : total

  const fannedCards = useMemo(() => {
    if (total === 0) return []
    if (total === 1) return [{ item: items[0], slot: 0 }]
    if (total === 2) {
      return [
        { item: items[0], slot: -1 },
        { item: items[1], slot: 1 },
      ]
    }
    const result: Array<{ item: DeckItem; slot: number }> = []
    const half = Math.floor(visibleCount / 2)
    for (let s = -half; s <= half; s++) {
      const idx = (activeOffset + s + total * 10) % total
      result.push({ item: items[idx], slot: s })
    }
    return result
  }, [items, total, activeOffset, visibleCount])

  if (total === 0) return null

  const getFanStyle = (slot: number) => {
    if (variant === 'horizontal') {
      const map: Record<number, { x: string; y: number; rotate: number; scale: number; z: number }> = {
        [-2]: { x: '-96%', y: 44, rotate: -10, scale: 0.68, z: 10 },
        [-1]: { x: '-54%', y: 16, rotate: -5, scale: 0.84, z: 22 },
        [0]: { x: '0%', y: -6, rotate: 0, scale: 1.02, z: 32 },
        [1]: { x: '54%', y: 16, rotate: 5, scale: 0.84, z: 22 },
        [2]: { x: '96%', y: 44, rotate: 10, scale: 0.68, z: 10 },
      }
      return map[slot] || map[0]
    }
    const map: Record<number, { x: string; y: number; rotate: number; scale: number; z: number }> = {
      [-2]: { x: '-148%', y: 52, rotate: -14, scale: 0.78, z: 10 },
      [-1]: { x: '-78%', y: 14, rotate: -7, scale: 0.91, z: 22 },
      [0]: { x: '0%', y: -6, rotate: 0, scale: 1.03, z: 32 },
      [1]: { x: '78%', y: 14, rotate: 7, scale: 0.91, z: 22 },
      [2]: { x: '148%', y: 52, rotate: 14, scale: 0.78, z: 10 },
    }
    return map[slot] || map[0]
  }

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEndX(null)
    setTouchStartX(e.targetTouches[0].clientX)
  }
  const onTouchMove = (e: React.TouchEvent) => setTouchEndX(e.targetTouches[0].clientX)
  const onTouchEnd = () => {
    if (touchStartX === null || touchEndX === null || total <= 2) return
    const dist = touchStartX - touchEndX
    if (dist > 40) setActiveOffset((p) => (p + 1) % total)
    else if (dist < -40) setActiveOffset((p) => (p - 1 + total) % total)
  }

  const frameSize =
    variant === 'horizontal'
      ? 'w-[270px] sm:w-[410px] md:w-[500px] h-[156px] sm:h-[234px] md:h-[284px]'
      : variant === 'portrait'
        ? 'w-[215px] sm:w-[250px] md:w-[278px] h-[270px] sm:h-[314px] md:h-[348px]'
        : 'w-[195px] sm:w-[228px] md:w-[254px] h-[325px] sm:h-[390px] md:h-[442px]'

  const stageHeight =
    variant === 'horizontal'
      ? 'h-[230px] sm:h-[315px] md:h-[370px]'
      : variant === 'portrait'
        ? 'h-[330px] sm:h-[390px] md:h-[430px]'
        : 'h-[365px] sm:h-[440px] md:h-[510px]'

  return (
    <div
      className="relative w-full py-20 md:py-28 px-5 sm:px-8 overflow-hidden"
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      {glow && (
        <div className="lime-bottom-glow absolute inset-x-0 bottom-0 h-[55%] pointer-events-none" />
      )}

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Clean "WHAT'S UP / on socials" Headline Style — Zero extra text */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="font-display font-bold uppercase text-[clamp(2.1rem,4.6vw,3.8rem)] leading-[0.95] tracking-[-0.03em] text-[#141812]">
            {titleTop}
            <br />
            <span className="font-editorial italic font-normal normal-case text-[1.08em] tracking-tight">
              {titleBottom}
            </span>
          </h2>
        </motion.div>

        {/* Special 100% Symmetric Layout when total === 2 (zero empty left hole, zero arrow collision) */}
        {total === 2 ? (
          <div
            className={`mx-auto grid sm:grid-cols-2 gap-6 sm:gap-8 items-center justify-center px-2 sm:px-6 ${
              variant === 'horizontal' ? 'max-w-5xl' : 'max-w-2xl'
            }`}
          >
            {items.map((item, i) => {
              const tilt = i === 0 ? -2.5 : 2.5
              return (
                <motion.div
                  key={item.id}
                  onClick={() => onOpen(item)}
                  initial={false}
                  animate={{ rotate: tilt, y: i === 0 ? 4 : -4 }}
                  whileHover={{ rotate: 0, y: -12, scale: 1.03, zIndex: 20 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                  className={`relative w-full rounded-[22px] sm:rounded-[26px] overflow-hidden cursor-pointer bg-[#141812] shadow-[0_26px_60px_rgba(20,24,18,0.22)] border-2 hover:border-[#D2FF00] ${
                    i === 0 ? 'border-[#D2FF00]' : 'border-white'
                  } ${
                    variant === 'horizontal'
                      ? 'aspect-video'
                      : variant === 'portrait'
                        ? 'aspect-[4/5]'
                        : 'aspect-[9/16]'
                  }`}
                >
                  {item.type === 'video' ? (
                    <video
                      src={item.url}
                      poster={getCloudinaryPoster(item.url)}
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      onMouseEnter={(e) => e.currentTarget.play().catch(() => {})}
                      onMouseLeave={(e) => e.currentTarget.pause()}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <img
                      src={item.url}
                      alt={item.caption || ''}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  )}
                  {item.type === 'video' && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-14 h-14 rounded-full bg-[#D2FF00] text-[#111112] flex items-center justify-center shadow-xl">
                        <Play className="w-5 h-5 ml-0.5 fill-[#111112]" />
                      </div>
                    </div>
                  )}
                </motion.div>
              )
            })}
          </div>
        ) : (
          /* Symmetric Odd-Count Fanned Card Stage (1, 3, or 5 visible cards) */
          <div className={`relative ${stageHeight} flex items-center justify-center px-10 sm:px-16`}>
            {total > 1 && (
              <>
                <button
                  onClick={() => setActiveOffset((p) => (p - 1 + total) % total)}
                  aria-label="Previous"
                  className="flex absolute left-0 sm:left-2 z-40 w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#F5F5F0] hover:bg-[#141812] border border-[#111112]/20 text-[#111112] hover:text-[#D2FF00] items-center justify-center shadow-lg transition-all hover:scale-105"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setActiveOffset((p) => (p + 1) % total)}
                  aria-label="Next"
                  className="flex absolute right-0 sm:right-2 z-40 w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#F5F5F0] hover:bg-[#141812] border border-[#111112]/20 text-[#111112] hover:text-[#D2FF00] items-center justify-center shadow-lg transition-all hover:scale-105"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            <div className={`relative ${frameSize}`}>
              {fannedCards.map(({ item, slot }) => {
                const pos = getFanStyle(slot)
                const isCenter = slot === 0
                return (
                  <motion.div
                    key={`${item.id}-${slot}`}
                    onClick={() => {
                      if (isCenter) onOpen(item)
                      else setActiveOffset((p) => (p + slot + total) % total)
                    }}
                    initial={false}
                    animate={{
                      x: pos.x,
                      y: pos.y,
                      rotate: pos.rotate,
                      scale: pos.scale,
                      zIndex: pos.z,
                    }}
                    whileHover={{
                      y: pos.y - 20,
                      rotate: isCenter ? 0 : pos.rotate * 0.35,
                      scale: pos.scale * 1.05,
                      zIndex: 45,
                    }}
                    transition={{ type: 'spring', stiffness: 250, damping: 24 }}
                    className={`absolute inset-0 rounded-[22px] sm:rounded-[26px] overflow-hidden cursor-pointer bg-[#141812] shadow-[0_26px_60px_rgba(20,24,18,0.24)] border-2 ${
                      isCenter ? 'border-[#D2FF00]' : 'border-white'
                    }`}
                  >
                    {item.type === 'video' ? (
                      <video
                        src={item.url}
                        poster={getCloudinaryPoster(item.url)}
                        muted
                        loop
                        playsInline
                        preload={isCenter ? 'metadata' : 'none'}
                        onMouseEnter={(e) => e.currentTarget.play().catch(() => {})}
                        onMouseLeave={(e) => e.currentTarget.pause()}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <img
                        src={item.url}
                        alt={item.caption || ''}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    )}

                    {item.type === 'video' && isCenter && (
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="w-14 h-14 rounded-full bg-[#D2FF00] text-[#111112] flex items-center justify-center shadow-xl">
                          <Play className="w-5 h-5 ml-0.5 fill-[#111112]" />
                        </div>
                      </div>
                    )}
                  </motion.div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default function ProjectDetailsPage() {
  const params = useParams()
  const slug = params?.slug as string
  const { content } = useContent()
  const [currentProject, setCurrentProject] = useState<any>(null)
  const [prevProject, setPrevProject] = useState<any>(null)
  const [nextProject, setNextProject] = useState<any>(null)
  const [lightboxItem, setLightboxItem] = useState<DeckItem | null>(null)

  useEffect(() => {
    if (slug && content.projects?.items) {
      const project = content.projects.items.find((p: any) => p.slug === slug || p.id === slug)
      setCurrentProject(project)
      if (project) {
        const projects = content.projects.items
        const currentIndex = projects.findIndex((p: any) => p.slug === slug || p.id === slug)
        setPrevProject(currentIndex > 0 ? projects[currentIndex - 1] : null)
        setNextProject(currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null)
      }
    }
  }, [slug, content.projects?.items])

  const verticalItems = useMemo<DeckItem[]>(() => {
    return (currentProject?.verticalReels || [])
      .map((r: any, i: number) => {
        const url = typeof r === 'string' ? r : r?.url
        return url ? { id: `v-${i}`, url, type: 'video' as const, caption: r?.caption } : null
      })
      .filter(Boolean) as DeckItem[]
  }, [currentProject])

  const horizontalItems = useMemo<DeckItem[]>(() => {
    const arr = (currentProject?.horizontalReels || [])
      .map((r: any, i: number) => {
        const url = typeof r === 'string' ? r : r?.url
        return url ? { id: `h-${i}`, url, type: 'video' as const, caption: r?.caption } : null
      })
      .filter(Boolean) as DeckItem[]
    if (arr.length === 0 && verticalItems.length === 0 && currentProject?.video) {
      return [{ id: 'legacy-v', url: currentProject.video, type: 'video' }]
    }
    return arr
  }, [currentProject, verticalItems.length])

  const creativeItems = useMemo<DeckItem[]>(() => {
    return (currentProject?.gallery || [])
      .filter(Boolean)
      .map((img: string, i: number) => ({
        id: `c-${i}`,
        url: img,
        type: 'image' as const,
      }))
  }, [currentProject])

  if (!currentProject) {
    return (
      <>
        <CustomCursor />
        <GlobalCanvas />
        <Navigation />
        <main className="relative min-h-screen flex items-center justify-center z-10 px-6">
          <div className="text-center max-w-md">
            <p className="font-signature text-3xl text-[#141812] mb-2">Case Study</p>
            <h1 className="font-display font-bold uppercase text-4xl sm:text-5xl text-[#141812] tracking-[-0.03em] mb-4">
              Project Not Found
            </h1>
            <p className="text-sm text-[#555550] mb-8">
              The project you&apos;re looking for doesn&apos;t exist or was moved.
            </p>
            <Link href="/projects" className="lando-pill">
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Projects</span>
            </Link>
          </div>
        </main>
      </>
    )
  }

  const projectImage = currentProject.coverImage || currentProject.image

  return (
    <>
      <CustomCursor />
      <GlobalCanvas />
      <Navigation />

      <main className="relative w-full min-h-screen flex flex-col z-10 text-[#111112] pt-24 sm:pt-28 overflow-x-hidden">
        {/* Top Hero Header & Cover */}
        <section className="max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-14 pb-16">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 border-b border-[#111112]/12">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#555550] hover:text-[#141812] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All Projects</span>
            </Link>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-lg bg-[#D2FF00] text-[#111112] text-[10px] font-extrabold uppercase tracking-[0.12em]">
                {currentProject.category || 'Case Study'}
              </span>
              {currentProject.featured && (
                <span className="px-3 py-1 rounded-lg bg-[#141812] text-[#D2FF00] text-[10px] font-bold uppercase tracking-[0.12em]">
                  Featured
                </span>
              )}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mb-10"
          >
            <p className="font-signature text-3xl sm:text-4xl text-[#141812] leading-none mb-2">
              {currentProject.client}
            </p>
            <h1 className="font-display font-bold uppercase text-[clamp(2.2rem,5.4vw,4.5rem)] leading-[0.95] tracking-[-0.035em] text-[#141812] max-w-5xl">
              {currentProject.title}
            </h1>
            {currentProject.description && (
              <p className="mt-5 text-base sm:text-lg text-[#555550] max-w-2xl leading-relaxed">
                {currentProject.description}
              </p>
            )}
          </motion.div>

          {projectImage && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="relative aspect-[16/9] max-h-[640px] w-full rounded-[28px] overflow-hidden bg-[#141812] shadow-[0_28px_70px_rgba(20,24,18,0.2)] border border-[#141812]/10"
            >
              <img
                src={projectImage}
                alt={currentProject.title}
                className="w-full h-full object-cover"
              />
            </motion.div>
          )}
        </section>

        {/* Dark Charcoal-Olive Strategy & Results Band */}
        <section className="w-full bg-[#141812] topo-dark text-[#F5F5F0] py-20 md:py-28 px-5 sm:px-8 lg:px-14">
          <div className="max-w-[1440px] mx-auto space-y-16">
            {currentProject.results?.length > 0 && (
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#D2FF00] mb-6">
                  Results Achieved
                </p>
                <div className="flex flex-wrap gap-3">
                  {currentProject.results.map((result: string, i: number) => (
                    <span
                      key={i}
                      className="px-4 py-2.5 rounded-xl bg-[#D2FF00] text-[#111112] text-xs sm:text-sm font-bold tracking-[-0.01em]"
                    >
                      {result}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-8 space-y-10 divide-y divide-white/12">
                {currentProject.fullDescription && (
                  <div className="pt-2">
                    <h2 className="font-display font-bold uppercase text-2xl sm:text-3xl text-white tracking-[-0.025em] mb-4">
                      Project Overview
                    </h2>
                    <p className="text-sm sm:text-base text-white/78 leading-relaxed whitespace-pre-line">
                      {currentProject.fullDescription}
                    </p>
                  </div>
                )}

                {currentProject.challenge && (
                  <div className="pt-10">
                    <h2 className="font-display font-bold uppercase text-2xl sm:text-3xl text-white tracking-[-0.025em] mb-4">
                      Business Challenge
                    </h2>
                    <p className="text-sm sm:text-base text-white/78 leading-relaxed whitespace-pre-line">
                      {currentProject.challenge}
                    </p>
                  </div>
                )}

                {currentProject.objectives?.length > 0 && (
                  <div className="pt-10">
                    <h2 className="font-display font-bold uppercase text-2xl sm:text-3xl text-white tracking-[-0.025em] mb-5">
                      Goals &amp; Objectives
                    </h2>
                    <ul className="space-y-3.5">
                      {currentProject.objectives.map((objective: string, i: number) => (
                        <li
                          key={i}
                          className="flex items-start gap-3.5 text-sm sm:text-base text-white/82"
                        >
                          <span className="w-2 h-2 rounded-full bg-[#D2FF00] mt-2 shrink-0" />
                          <span>{objective}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {currentProject.services?.length > 0 && (
                  <div className="pt-10">
                    <h2 className="font-display font-bold uppercase text-2xl sm:text-3xl text-white tracking-[-0.025em] mb-5">
                      Services Provided
                    </h2>
                    <div className="flex flex-wrap gap-2.5">
                      {currentProject.services.map((service: string, i: number) => (
                        <span
                          key={i}
                          className="px-4 py-2 rounded-lg bg-white/8 border border-white/15 text-white text-xs font-semibold uppercase tracking-[0.06em]"
                        >
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="lg:col-span-4 lg:sticky lg:top-28">
                <div className="rounded-2xl bg-[#1D201B] border border-white/12 p-7 space-y-6">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#D2FF00]">
                    Project Details
                  </p>
                  <div className="space-y-5 divide-y divide-white/10">
                    {currentProject.industry && (
                      <div className="flex items-start gap-3 pt-1">
                        <Building2 className="w-4 h-4 text-[#D2FF00] mt-1 shrink-0" />
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.16em] text-white/45">
                            Industry
                          </p>
                          <p className="text-sm font-semibold text-white mt-0.5">
                            {currentProject.industry}
                          </p>
                        </div>
                      </div>
                    )}
                    {currentProject.timeline && (
                      <div className="flex items-start gap-3 pt-5">
                        <Calendar className="w-4 h-4 text-[#D2FF00] mt-1 shrink-0" />
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.16em] text-white/45">
                            Timeline
                          </p>
                          <p className="text-sm font-semibold text-white mt-0.5">
                            {currentProject.timeline}
                          </p>
                        </div>
                      </div>
                    )}
                    {currentProject.category && (
                      <div className="flex items-start gap-3 pt-5">
                        <Briefcase className="w-4 h-4 text-[#D2FF00] mt-1 shrink-0" />
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.16em] text-white/45">
                            Category
                          </p>
                          <p className="text-sm font-semibold text-white mt-0.5">
                            {currentProject.category}
                          </p>
                        </div>
                      </div>
                    )}
                    {currentProject.tools?.length > 0 && (
                      <div className="flex items-start gap-3 pt-5">
                        <Wrench className="w-4 h-4 text-[#D2FF00] mt-1 shrink-0" />
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.16em] text-white/45 mb-2">
                            Tools Used
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {currentProject.tools.map((tool: string, i: number) => (
                              <span
                                key={i}
                                className="px-2.5 py-1 rounded-md bg-white/10 text-white/85 text-xs"
                              >
                                {tool}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  <a href="#contact" className="lando-pill w-full justify-center">
                    <span>Start Similar Project</span>
                    <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* All 3 Media Sections Styled Identically to "WHAT'S UP on socials" */}
        <section className="w-full bg-[#F5F5F0]">
          {verticalItems.length > 0 && (
            <SocialFanDeck
              titleTop="CAMPAIGN"
              titleBottom="reels & shorts"
              items={verticalItems}
              variant="vertical"
              onOpen={(item) => setLightboxItem(item)}
              glow={true}
            />
          )}

          {horizontalItems.length > 0 && (
            <div className="border-t border-[#111112]/10">
              <SocialFanDeck
                titleTop="BRAND"
                titleBottom="commercials & films"
                items={horizontalItems}
                variant="horizontal"
                onOpen={(item) => setLightboxItem(item)}
                glow={true}
              />
            </div>
          )}

          {creativeItems.length > 0 && (
            <div className="border-t border-[#111112]/10">
              <SocialFanDeck
                titleTop="CAMPAIGN"
                titleBottom="creatives & posts"
                items={creativeItems}
                variant="portrait"
                onOpen={(item) => setLightboxItem(item)}
                glow={true}
              />
            </div>
          )}
        </section>

        {/* Prev / Next Project Navigation */}
        {(prevProject || nextProject) && (
          <div className="max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-14 pb-16 bg-[#F5F5F0]">
            <div className="flex justify-between items-center pt-8 border-t border-[#111112]/12 gap-4">
              {prevProject ? (
                <Link
                  href={`/projects/${prevProject.slug || prevProject.id}`}
                  className="group flex items-center gap-4 text-[#141812]"
                >
                  <div className="w-12 h-12 rounded-xl border border-[#141812]/20 group-hover:bg-[#D2FF00] group-hover:border-[#141812] flex items-center justify-center transition-colors">
                    <ChevronLeft className="w-5 h-5" />
                  </div>
                  <div className="hidden md:block">
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#555550]">
                      Previous
                    </p>
                    <p className="font-display font-bold uppercase text-lg leading-tight">
                      {prevProject.title}
                    </p>
                  </div>
                </Link>
              ) : (
                <div />
              )}
              {nextProject ? (
                <Link
                  href={`/projects/${nextProject.slug || nextProject.id}`}
                  className="group flex items-center gap-4 text-[#141812] text-right"
                >
                  <div className="hidden md:block">
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#555550]">
                      Next
                    </p>
                    <p className="font-display font-bold uppercase text-lg leading-tight">
                      {nextProject.title}
                    </p>
                  </div>
                  <div className="w-12 h-12 rounded-xl border border-[#141812]/20 group-hover:bg-[#D2FF00] group-hover:border-[#141812] flex items-center justify-center transition-colors">
                    <ChevronRight className="w-5 h-5" />
                  </div>
                </Link>
              ) : (
                <div />
              )}
            </div>
          </div>
        )}

        {/* Matching Notched Neon Lime Footer */}
        <Contact id="contact" />

        {/* Unified Fullscreen Lightbox (Video + Image) */}
        <AnimatePresence>
          {lightboxItem && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[95] bg-[#141812]/95 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
              onClick={() => setLightboxItem(null)}
            >
              <button
                onClick={() => setLightboxItem(null)}
                className="absolute top-5 right-5 w-11 h-11 rounded-xl bg-white/15 hover:bg-[#D2FF00] text-white hover:text-[#111112] flex items-center justify-center z-50"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
              <div
                className="relative max-w-4xl max-h-[85vh] w-full flex items-center justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                {lightboxItem.type === 'video' ? (
                  <video
                    src={lightboxItem.url}
                    controls
                    autoPlay
                    playsInline
                    className="max-w-full max-h-[85vh] rounded-2xl object-contain shadow-2xl"
                  />
                ) : (
                  <img
                    src={lightboxItem.url}
                    alt=""
                    className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl"
                  />
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </>
  )
}
