'use client'
import React, { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  Film,
  Video,
  Image as ImageIcon,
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

function reelUrl(r: any): string {
  if (typeof r === 'string') return r
  return r?.url || ''
}

// Hover (Desktop) & In-View/Tap (Mobile) Video Card styled in Lando + Mona Sans
function ProjectVideoCard({
  item,
  aspectRatio = 'vertical',
  onExpand,
}: {
  item: { url: string; caption?: string; id?: string }
  aspectRatio?: 'vertical' | 'horizontal'
  onExpand?: (url: string) => void
}) {
  const cardRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const isInView = useInView(cardRef, { amount: 0.5, once: false })
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(true)
  const [isTouchDevice, setIsTouchDevice] = useState(false)

  useEffect(() => {
    setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0)
  }, [])

  useEffect(() => {
    setIsPlaying(false)
    if (videoRef.current) {
      videoRef.current.pause()
      videoRef.current.currentTime = 0
    }
  }, [item.url])

  const handleMouseEnter = () => {
    if (!isTouchDevice && videoRef.current) {
      videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {})
    }
  }

  const handleMouseLeave = () => {
    if (!isTouchDevice && videoRef.current) {
      videoRef.current.pause()
      setIsPlaying(false)
    }
  }

  useEffect(() => {
    if (isTouchDevice && videoRef.current) {
      if (isInView) {
        videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {})
      } else {
        videoRef.current.pause()
        setIsPlaying(false)
      }
    }
  }, [isInView, isTouchDevice])

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!videoRef.current) return
    if (isPlaying) {
      videoRef.current.pause()
      setIsPlaying(false)
    } else {
      videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {})
    }
  }

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (videoRef.current) {
      const nextMuted = !isMuted
      videoRef.current.muted = nextMuted
      setIsMuted(nextMuted)
    }
  }

  return (
    <div
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={togglePlay}
      className={`group relative overflow-hidden rounded-2xl sm:rounded-3xl bg-[#141812] border-2 border-[#141812]/15 hover:border-[#D2FF00] transition-all duration-300 shadow-[0_20px_50px_rgba(20,24,18,0.18)] cursor-pointer ${
        aspectRatio === 'vertical' ? 'aspect-[9/16]' : 'aspect-video'
      }`}
    >
      <video
        ref={videoRef}
        src={item.url}
        poster={getCloudinaryPoster(item.url)}
        loop
        playsInline
        muted={isMuted}
        preload="metadata"
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />

      <div
        className={`absolute inset-0 bg-gradient-to-t from-[#141812]/90 via-black/15 to-black/35 pointer-events-none transition-opacity duration-300 ${
          isPlaying ? 'opacity-25 group-hover:opacity-55' : 'opacity-70'
        }`}
      />

      {!isPlaying && (
        <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
          <div className="w-14 h-14 rounded-full bg-[#D2FF00] text-[#111112] flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
            <Play className="w-6 h-6 ml-0.5 fill-[#111112]" />
          </div>
        </div>
      )}

      {/* Top Left Status Pill */}
      <div className="absolute top-3 left-3 z-30">
        <span className="px-2.5 py-1 rounded-lg bg-[#141812]/80 backdrop-blur-md text-[10px] font-bold uppercase tracking-[0.1em] text-white border border-white/15 flex items-center gap-1.5">
          <span
            className={`w-2 h-2 rounded-full ${
              isPlaying ? 'bg-[#D2FF00] animate-pulse' : 'bg-white/40'
            }`}
          />
          {isPlaying ? 'Playing' : isTouchDevice ? 'Tap' : 'Hover'}
        </span>
      </div>

      {/* Top Right Controls */}
      <div className="absolute top-3 right-3 z-30 flex items-center gap-1.5">
        <button
          onClick={toggleMute}
          className="w-8 h-8 rounded-lg bg-[#141812]/80 backdrop-blur-md border border-white/15 flex items-center justify-center text-white hover:bg-[#D2FF00] hover:text-[#111112] transition-colors"
          title={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
        </button>
        {onExpand && (
          <button
            onClick={(e) => {
              e.stopPropagation()
              onExpand(item.url)
            }}
            className="w-8 h-8 rounded-lg bg-[#141812]/80 backdrop-blur-md border border-white/15 flex items-center justify-center text-white hover:bg-[#D2FF00] hover:text-[#111112] transition-colors"
            title="Expand Fullscreen"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Bottom Bar */}
      <div className="absolute bottom-0 left-0 right-0 p-4 z-30 flex items-end justify-between gap-3 bg-gradient-to-t from-[#141812]/95 via-[#141812]/60 to-transparent">
        <div className="flex-1 min-w-0">
          <p className="text-white text-xs sm:text-sm font-semibold line-clamp-2">
            {item.caption || (isTouchDevice ? 'Tap to toggle playback' : 'Hover to preview')}
          </p>
        </div>
        <button
          onClick={togglePlay}
          className="w-8 h-8 rounded-lg bg-[#D2FF00] text-[#111112] flex items-center justify-center shrink-0 hover:bg-[#C4EE00] transition-colors"
          title={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5 fill-[#111112]" />}
        </button>
      </div>
    </div>
  )
}

// Infinite Loop Slider (3 vertical / 2 horizontal on desktop, 1 centered on mobile)
function PaginatedVideoGrid({
  items,
  pageSize = 3,
  desktopCount,
  aspectRatio = 'vertical',
  onExpand,
}: {
  items: any[]
  pageSize?: number
  desktopCount?: number
  aspectRatio?: 'vertical' | 'horizontal'
  onExpand?: (url: string) => void
}) {
  const [startIndex, setStartIndex] = useState(0)
  const [isMobile, setIsMobile] = useState(false)
  const [touchStartX, setTouchStartX] = useState<number | null>(null)
  const [touchEndX, setTouchEndX] = useState<number | null>(null)

  const count = items ? items.length : 0
  const targetDesktopCount = desktopCount || pageSize || (aspectRatio === 'vertical' ? 3 : 2)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  if (count === 0) return null

  const visibleCount = isMobile ? 1 : Math.min(count, targetDesktopCount)
  const showControls = isMobile ? count > 1 : count > targetDesktopCount

  const handlePrev = () => setStartIndex((prev) => (prev - 1 + count) % count)
  const handleNext = () => setStartIndex((prev) => (prev + 1) % count)

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEndX(null)
    setTouchStartX(e.targetTouches[0].clientX)
  }
  const onTouchMove = (e: React.TouchEvent) => setTouchEndX(e.targetTouches[0].clientX)
  const onTouchEnd = () => {
    if (!touchStartX || !touchEndX) return
    const distance = touchStartX - touchEndX
    if (distance > 40) handleNext()
    else if (distance < -40) handlePrev()
  }

  const visibleItems = []
  for (let i = 0; i < visibleCount; i++) {
    const idx = (startIndex + i) % count
    visibleItems.push({ item: items[idx], originalIndex: idx, displaySlot: i })
  }

  return (
    <div
      className={`relative px-0 ${showControls ? 'md:px-16 lg:px-[4.5rem]' : ''}`}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      {/* Desktop Outer Arrows — cleanly inside the padded gutter, never clipped */}
      {showControls && (
        <>
          <button
            onClick={handlePrev}
            className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-xl bg-[#F5F5F0] hover:bg-[#D2FF00] border border-[#141812]/25 hover:border-[#141812] text-[#141812] items-center justify-center shadow-lg transition-all hover:scale-105"
            aria-label="Previous reel"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={handleNext}
            className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-xl bg-[#F5F5F0] hover:bg-[#D2FF00] border border-[#141812]/25 hover:border-[#141812] text-[#141812] items-center justify-center shadow-lg transition-all hover:scale-105"
            aria-label="Next reel"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </>
      )}

      {/* Mobile Floating Side Arrows */}
      {showControls && isMobile && (
        <>
          <button
            onClick={handlePrev}
            className="flex md:hidden absolute left-1 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-xl bg-[#141812]/90 border border-white/25 text-[#D2FF00] items-center justify-center shadow-xl active:scale-90"
            aria-label="Previous reel"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNext}
            className="flex md:hidden absolute right-1 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-xl bg-[#141812]/90 border border-white/25 text-[#D2FF00] items-center justify-center shadow-xl active:scale-90"
            aria-label="Next reel"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      {/* Video Cards Grid */}
      <div
        className={
          isMobile
            ? aspectRatio === 'vertical'
              ? 'max-w-[330px] mx-auto'
              : 'max-w-md mx-auto'
            : aspectRatio === 'vertical'
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
              : 'grid grid-cols-1 md:grid-cols-2 gap-6'
        }
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {visibleItems.map(({ item, originalIndex, displaySlot }) => {
            const normalized = typeof item === 'string' ? { url: reelUrl(item) } : item
            return (
              <motion.div
                key={`${originalIndex}-${displaySlot}`}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, ease: 'easeInOut' }}
                className="w-full"
              >
                <ProjectVideoCard
                  item={normalized}
                  aspectRatio={aspectRatio}
                  onExpand={onExpand}
                />
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>

      {/* Bottom Loop Indicator Controls */}
      {showControls && (
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrev}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#F5F5F0] hover:bg-[#141812] border border-[#141812]/20 text-[#141812] hover:text-[#D2FF00] text-xs font-bold uppercase tracking-[0.08em]"
              aria-label="Previous"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Prev</span>
            </button>

            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#141812]/5 border border-[#141812]/10">
              {items.map((_, pIdx) => {
                const isActive = pIdx === startIndex
                return (
                  <button
                    key={pIdx}
                    onClick={() => setStartIndex(pIdx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      isActive
                        ? 'w-7 bg-[#141812]'
                        : 'w-2 bg-[#141812]/25 hover:bg-[#141812]/55'
                    }`}
                    aria-label={`Go to item ${pIdx + 1}`}
                  />
                )
              })}
            </div>

            <button
              onClick={handleNext}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#F5F5F0] hover:bg-[#141812] border border-[#141812]/20 text-[#141812] hover:text-[#D2FF00] text-xs font-bold uppercase tracking-[0.08em]"
              aria-label="Next"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#555550]">
            {aspectRatio === 'vertical' ? 'Reel' : 'Film'} {startIndex + 1} / {count} • Loop
          </span>
        </div>
      )}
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
  const [lightboxImage, setLightboxImage] = useState<string | null>(null)
  const [activeVideoModal, setActiveVideoModal] = useState<string | null>(null)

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
  const gallery = currentProject.gallery || []
  const hasMedia =
    (currentProject.verticalReels && currentProject.verticalReels.length > 0) ||
    (currentProject.horizontalReels && currentProject.horizontalReels.length > 0) ||
    currentProject.video ||
    gallery.length > 0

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

          {/* Cover Image */}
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
            {/* Results Strip */}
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

            {/* Narrative + Details Grid */}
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

              {/* Sticky Sidebar Details Card */}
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

        {/* Light Canvas Media, Reels & Creative Showcase */}
        {hasMedia && (
          <section className="max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-14 py-20 md:py-28 space-y-20">
            <div className="text-center max-w-2xl mx-auto">
              <p className="font-signature text-3xl text-[#141812] mb-1">Interactive Gallery</p>
              <h2 className="font-display font-bold uppercase text-3xl sm:text-5xl tracking-[-0.03em] text-[#141812]">
                MEDIA &amp;{' '}
                <span className="inline-block bg-[#D2FF00] px-2.5 rounded-md">CREATIVES</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#555550] mt-3">
                Hover on desktop or scroll/tap on mobile to preview reels and campaign films.
              </p>
            </div>

            {/* 1. Campaign Reels & Shorts */}
            {currentProject.verticalReels && currentProject.verticalReels.length > 0 && (
              <div>
                <div className="flex flex-wrap items-end justify-between gap-4 pb-5 mb-8 border-b border-[#111112]/12">
                  <div>
                    <h3 className="font-display font-bold uppercase text-2xl sm:text-3xl text-[#141812] tracking-[-0.025em] flex items-center gap-2.5">
                      <Film className="w-5 h-5" />
                      <span>Campaign Reels &amp; Shorts</span>
                    </h3>
                    <p className="text-xs text-[#555550] mt-1">
                      Vertical 9:16 video storytelling • Hover or tap to play
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-lg bg-[#D2FF00] text-[#111112] text-[11px] font-extrabold uppercase tracking-[0.1em]">
                    {currentProject.verticalReels.length} Reels
                  </span>
                </div>

                <PaginatedVideoGrid
                  items={currentProject.verticalReels}
                  pageSize={3}
                  aspectRatio="vertical"
                  onExpand={(url) => setActiveVideoModal(url)}
                />
              </div>
            )}

            {/* 2. Brand Commercials & Feature Films */}
            {currentProject.horizontalReels && currentProject.horizontalReels.length > 0 && (
              <div>
                <div className="flex flex-wrap items-end justify-between gap-4 pb-5 mb-8 border-b border-[#111112]/12">
                  <div>
                    <h3 className="font-display font-bold uppercase text-2xl sm:text-3xl text-[#141812] tracking-[-0.025em] flex items-center gap-2.5">
                      <Video className="w-5 h-5" />
                      <span>Brand Commercials &amp; Films</span>
                    </h3>
                    <p className="text-xs text-[#555550] mt-1">
                      Wide-format campaign films • Hover or tap to play
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-lg bg-[#141812] text-[#D2FF00] text-[11px] font-extrabold uppercase tracking-[0.1em]">
                    {currentProject.horizontalReels.length} Films
                  </span>
                </div>

                <PaginatedVideoGrid
                  items={currentProject.horizontalReels}
                  pageSize={2}
                  aspectRatio="horizontal"
                  onExpand={(url) => setActiveVideoModal(url)}
                />
              </div>
            )}

            {/* Legacy Single Video Fallback */}
            {(!currentProject.verticalReels || currentProject.verticalReels.length === 0) &&
              (!currentProject.horizontalReels || currentProject.horizontalReels.length === 0) &&
              currentProject.video && (
                <div className="max-w-3xl mx-auto">
                  <h3 className="font-display font-bold uppercase text-2xl text-[#141812] mb-5 text-center">
                    Featured Campaign Video
                  </h3>
                  <ProjectVideoCard
                    item={{ url: currentProject.video }}
                    aspectRatio="horizontal"
                    onExpand={(url) => setActiveVideoModal(url)}
                  />
                </div>
              )}

            {/* 3. Campaign Creatives & Visual Assets */}
            {gallery.length > 0 && (
              <div>
                <div className="flex flex-wrap items-end justify-between gap-4 pb-5 mb-8 border-b border-[#111112]/12">
                  <div>
                    <h3 className="font-display font-bold uppercase text-2xl sm:text-3xl text-[#141812] tracking-[-0.025em] flex items-center gap-2.5">
                      <ImageIcon className="w-5 h-5" />
                      <span>Campaign Creatives &amp; Posts</span>
                    </h3>
                    <p className="text-xs text-[#555550] mt-1">
                      Promotional posters, social posts, and launch visuals
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-lg bg-[#D2FF00] text-[#111112] text-[11px] font-extrabold uppercase tracking-[0.1em]">
                    {gallery.length} Creatives
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {gallery.map((image: string, i: number) => (
                    <div
                      key={i}
                      onClick={() => setLightboxImage(image)}
                      className="group relative aspect-[4/5] rounded-2xl sm:rounded-3xl overflow-hidden cursor-pointer bg-[#141812] border-2 border-[#141812]/10 hover:border-[#D2FF00] transition-all duration-300 shadow-[0_18px_45px_rgba(20,24,18,0.14)]"
                    >
                      <img
                        src={image}
                        alt={`${currentProject.title} creative ${i + 1}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#141812]/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-5">
                        <span className="text-xs font-bold uppercase tracking-[0.1em] text-white">
                          Asset {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="w-10 h-10 rounded-xl bg-[#D2FF00] text-[#111112] flex items-center justify-center shadow-lg">
                          <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* Prev / Next Project Navigation */}
        {(prevProject || nextProject) && (
          <div className="max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-14 pb-16">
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

        {/* Fullscreen Video Modal */}
        <AnimatePresence>
          {activeVideoModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[95] bg-[#141812]/95 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
              onClick={() => setActiveVideoModal(null)}
            >
              <button
                onClick={() => setActiveVideoModal(null)}
                className="absolute top-5 right-5 w-11 h-11 rounded-xl bg-white/15 hover:bg-[#D2FF00] text-white hover:text-[#111112] flex items-center justify-center z-50"
                aria-label="Close video"
              >
                <X className="w-5 h-5" />
              </button>
              <div
                className="relative max-w-4xl max-h-[85vh] w-full flex items-center justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                <video
                  src={activeVideoModal}
                  controls
                  autoPlay
                  playsInline
                  className="max-w-full max-h-[85vh] rounded-2xl object-contain shadow-2xl"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Fullscreen Image Lightbox */}
        <AnimatePresence>
          {lightboxImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[95] bg-[#141812]/95 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
              onClick={() => setLightboxImage(null)}
            >
              <button
                onClick={() => setLightboxImage(null)}
                className="absolute top-5 right-5 w-11 h-11 rounded-xl bg-white/15 hover:bg-[#D2FF00] text-white hover:text-[#111112] flex items-center justify-center z-50"
                aria-label="Close image"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={lightboxImage}
                alt="Lightbox"
                className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </>
  )
}
