'use client'
import React, { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Play, X, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { useContent } from '@/context/ContentContext'

interface MediaCard {
  id: string
  url: string
  type: 'video' | 'image'
  caption?: string
  projectSlug?: string
}

function getCloudinaryPoster(url: string): string | undefined {
  if (!url || !url.includes('res.cloudinary.com') || !url.includes('/video/upload/')) return undefined
  return url
    .replace('/video/upload/', '/video/upload/so_1.5,f_jpg,q_auto/')
    .replace(/\.(mp4|mov|webm)(\?.*)?$/i, '.jpg')
}

export default function ContentShowcase() {
  const { content } = useContent()
  const [activeOffset, setActiveOffset] = useState(0)
  const [lightboxItem, setLightboxItem] = useState<MediaCard | null>(null)

  const cards = useMemo<MediaCard[]>(() => {
    const collected: MediaCard[] = []
    const showcase = (content as any).contentShowcase || {}

    ;(showcase.verticalReels || []).forEach((r: any, i: number) => {
      const url = typeof r === 'string' ? r : r?.url
      if (url) collected.push({ id: `sc-v-${i}`, url, type: 'video', caption: r?.caption })
    })
    ;(showcase.verticalPosts || []).forEach((p: any, i: number) => {
      const url = typeof p === 'string' ? p : p?.url
      if (url) collected.push({ id: `sc-p-${i}`, url, type: p?.type === 'video' ? 'video' : 'image', caption: p?.caption })
    })
    ;((content as any).projects?.items || []).forEach((proj: any) => {
      const slug = proj.slug || proj.id
      ;(proj.verticalReels || []).forEach((r: any, i: number) => {
        const url = typeof r === 'string' ? r : r?.url
        if (url && !collected.some((c) => c.url === url)) {
          collected.push({ id: `pr-${slug}-v-${i}`, url, type: 'video', caption: r?.caption || proj.title, projectSlug: slug })
        }
      })
      ;(proj.gallery || []).forEach((img: string, i: number) => {
        if (img && !collected.some((c) => c.url === img)) {
          collected.push({ id: `pr-${slug}-g-${i}`, url: img, type: 'image', caption: proj.title, projectSlug: slug })
        }
      })
    })
    return collected
  }, [content])

  const total = cards.length
  const visibleCount = Math.min(5, total)

  const fannedCards = useMemo(() => {
    if (total === 0) return []
    const result: Array<{ card: MediaCard; slot: number }> = []
    const half = Math.floor(visibleCount / 2)
    for (let s = -half; s < visibleCount - half; s++) {
      const idx = (activeOffset + s + total * 10) % total
      result.push({ card: cards[idx], slot: s })
    }
    return result
  }, [cards, total, activeOffset, visibleCount])

  const socials = content.contact?.socials || []

  const getFanStyle = (slot: number) => {
    const map: Record<number, { x: string; y: number; rotate: number; scale: number; z: number }> = {
      [-2]: { x: '-165%', y: 54, rotate: -18, scale: 0.78, z: 10 },
      [-1]: { x: '-88%', y: 18, rotate: -9, scale: 0.9, z: 20 },
      [0]: { x: '0%', y: -12, rotate: 0, scale: 1.04, z: 30 },
      [1]: { x: '88%', y: 18, rotate: 9, scale: 0.9, z: 20 },
      [2]: { x: '165%', y: 54, rotate: 18, scale: 0.78, z: 10 },
    }
    return map[slot] || map[0]
  }

  return (
    <section id="socials" className="relative w-full py-24 md:py-36 px-5 sm:px-8 overflow-hidden z-10 bg-[#EFEBE3] text-[#1A1816]">
      <div className="warm-horizon absolute inset-x-0 bottom-0 h-[55%] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <p className="text-sm text-[#B84A2D] font-medium mb-2">Short-Form Campaigns</p>
          <h2 className="font-display font-medium text-5xl sm:text-6xl md:text-7xl leading-[0.95] text-[#1A1816]">
            Stories &amp; <span className="italic text-[#1E3F2E]">Reels</span>
          </h2>
        </div>

        {total > 0 && (
          <div className="relative h-[360px] sm:h-[430px] md:h-[500px] flex items-center justify-center my-6">
            {total > 1 && (
              <>
                <button
                  onClick={() => setActiveOffset((p) => (p - 1 + total) % total)}
                  aria-label="Previous reel"
                  className="hidden sm:flex absolute left-0 md:left-4 z-40 w-12 h-12 rounded-full bg-[#FAF8F4] hover:bg-[#1E3F2E] border border-[#1A1816]/15 text-[#1A1816] hover:text-[#FAF8F4] items-center justify-center shadow-md transition-all hover:scale-105"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setActiveOffset((p) => (p + 1) % total)}
                  aria-label="Next reel"
                  className="hidden sm:flex absolute right-0 md:right-4 z-40 w-12 h-12 rounded-full bg-[#FAF8F4] hover:bg-[#1E3F2E] border border-[#1A1816]/15 text-[#1A1816] hover:text-[#FAF8F4] items-center justify-center shadow-md transition-all hover:scale-105"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            <div className="relative w-[200px] sm:w-[230px] md:w-[255px] h-[330px] sm:h-[395px] md:h-[445px]">
              {fannedCards.map(({ card, slot }) => {
                const pos = getFanStyle(slot)
                const isCenter = slot === 0
                return (
                  <motion.div
                    key={`${card.id}-${slot}`}
                    onClick={() => {
                      if (isCenter) setLightboxItem(card)
                      else setActiveOffset((p) => (p + slot + total) % total)
                    }}
                    initial={false}
                    animate={{ x: pos.x, y: pos.y, rotate: pos.rotate, scale: pos.scale, zIndex: pos.z }}
                    whileHover={{ y: pos.y - 20, rotate: isCenter ? 0 : pos.rotate * 0.4, scale: pos.scale * 1.05, zIndex: 45 }}
                    transition={{ type: 'spring', stiffness: 240, damping: 24 }}
                    className={`absolute inset-0 rounded-[24px] overflow-hidden cursor-pointer bg-[#1A1816] shadow-[0_28px_60px_rgba(26,24,22,0.22)] border-2 ${
                      isCenter ? 'border-[#1E3F2E]' : 'border-[#FAF8F4]'
                    }`}
                  >
                    {card.type === 'video' ? (
                      <video
                        src={card.url}
                        poster={getCloudinaryPoster(card.url)}
                        muted
                        loop
                        playsInline
                        preload={isCenter ? 'metadata' : 'none'}
                        onMouseEnter={(e) => e.currentTarget.play().catch(() => {})}
                        onMouseLeave={(e) => e.currentTarget.pause()}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <img src={card.url} alt={card.caption || 'Social creative'} loading="lazy" className="w-full h-full object-cover" />
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />

                    {card.type === 'video' && isCenter && (
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="w-14 h-14 rounded-full bg-[#FAF8F4] text-[#1A1816] flex items-center justify-center shadow-xl">
                          <Play className="w-5 h-5 ml-0.5 fill-[#1A1816]" />
                        </div>
                      </div>
                    )}

                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
                      <span className="text-white text-xs font-medium line-clamp-1">
                        {card.caption || 'Campaign Reel'}
                      </span>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        )}

        {total > 1 && (
          <div className="flex sm:hidden items-center justify-center gap-4 mt-4 mb-6">
            <button onClick={() => setActiveOffset((p) => (p - 1 + total) % total)} className="w-10 h-10 rounded-full bg-[#FAF8F4] border border-black/15 flex items-center justify-center" aria-label="Previous">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-xs text-[#1A1816]/65">{(activeOffset % total) + 1} / {total}</span>
            <button onClick={() => setActiveOffset((p) => (p + 1) % total)} className="w-10 h-10 rounded-full bg-[#FAF8F4] border border-black/15 flex items-center justify-center" aria-label="Next">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}

        <div className="text-center mt-10 md:mt-14 space-y-4">
          <p className="font-display italic text-2xl sm:text-3xl text-[#1A1816]">
            Follow {content.settings?.siteName?.split(' ')[0] || 'Darsh'} on social media
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
            {socials.map((s: any, i: number) => (
              <a
                key={i}
                href={s.url || '#'}
                target={s.url?.startsWith('http') ? '_blank' : '_self'}
                rel={s.url?.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1A1816]/75 hover:text-[#1E3F2E] hover:underline underline-offset-4"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-[80] bg-[#1A1816]/95 backdrop-blur-md flex items-center justify-center p-4"
          >
            <button onClick={() => setLightboxItem(null)} aria-label="Close" className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/15 hover:bg-[#FAF8F4] text-white hover:text-[#1A1816] flex items-center justify-center">
              <X className="w-5 h-5" />
            </button>
            <div className="relative max-w-md w-full flex flex-col items-center gap-4" onClick={(e) => e.stopPropagation()}>
              {lightboxItem.type === 'video' ? (
                <video src={lightboxItem.url} controls autoPlay playsInline className="max-h-[78vh] w-auto rounded-2xl shadow-2xl" />
              ) : (
                <img src={lightboxItem.url} alt={lightboxItem.caption || 'Creative'} className="max-h-[78vh] w-auto rounded-2xl shadow-2xl object-contain" />
              )}
              {lightboxItem.projectSlug && (
                <Link href={`/projects/${lightboxItem.projectSlug}`} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FAF8F4] text-[#1A1816] text-xs font-medium">
                  <span>Open Case Study</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
