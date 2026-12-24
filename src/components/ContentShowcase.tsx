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

// Automatically generate instant crisp poster frame for Cloudinary video URLs (offset 1.5s avoids black fade-in frames)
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

  // Gather vertical reels & images from BOTH contentShowcase and projects so the fanned deck is always rich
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

    // Ensure at least 5 visual slots for graceful fan aesthetics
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

  const socials = content.contact?.socials || [
    { label: 'Instagram', url: '#' },
    { label: 'LinkedIn', url: '#' },
    { label: 'Email', url: `mailto:${content.settings?.email || 'darsh@example.com'}` },
    { label: 'WhatsApp', url: '#' },
  ]

  // Fan geometry directly inspired by Lando Norris "WHAT'S UP ON SOCIALS" screenshot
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
    <section
      id="socials"
      className="relative w-full py-24 md:py-32 px-5 sm:px-8 overflow-hidden bg-[#F3F4F0] text-[#111111]"
    >
      {/* Signature Acid-Lime Bottom Horizon Glow (Lando Norris Screenshot) */}
      <div className="lime-bottom-glow absolute inset-x-0 bottom-0 h-[55%] pointer-events-none" />

      {/* Delicate wavy lines */}
      <div className="absolute inset-0 topo-light opacity-60 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Mixed Condensed + Serif Italic Headline */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="font-display uppercase text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] leading-[0.88] tracking-[-0.02em] text-[#111111]">
            WHAT&apos;S UP
            <span className="block font-sans font-extrabold tracking-[-0.04em] text-4xl sm:text-5xl md:text-6xl lg:text-7xl mt-1">
              ON SOCIALS
            </span>
          </h2>
        </motion.div>

        {/* Fanned 9:16 Card Deck */}
        {total > 0 ? (
          <div className="relative h-[360px] sm:h-[430px] md:h-[500px] flex items-center justify-center my-6">
            {/* Desktop side loop controls */}
            {total > 1 && (
              <>
                <button
                  onClick={() => setActiveOffset((p) => (p - 1 + total) % total)}
                  aria-label="Previous reel"
                  className="hidden sm:flex absolute left-0 md:left-4 z-40 w-12 h-12 rounded-full bg-white/85 hover:bg-[#D2FF00] border border-black/15 text-[#111111] items-center justify-center shadow-lg transition-all hover:scale-110"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={() => setActiveOffset((p) => (p + 1) % total)}
                  aria-label="Next reel"
                  className="hidden sm:flex absolute right-0 md:right-4 z-40 w-12 h-12 rounded-full bg-white/85 hover:bg-[#D2FF00] border border-black/15 text-[#111111] items-center justify-center shadow-lg transition-all hover:scale-110"
                >
                  <ChevronRight className="w-6 h-6" />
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
                      if (isCenter) {
                        setLightboxItem(card)
                      } else {
                        setActiveOffset((p) => (p + slot + total) % total)
                      }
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
                      y: pos.y - 22,
                      rotate: isCenter ? 0 : pos.rotate * 0.4,
                      scale: pos.scale * 1.06,
                      zIndex: 45,
                    }}
                    transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                    className={`absolute inset-0 rounded-[28px] overflow-hidden cursor-pointer bg-[#141812] shadow-[0_26px_60px_rgba(0,0,0,0.28)] border-2 ${
                      isCenter ? 'border-[#D2FF00]' : 'border-white/70'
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
                      <img
                        src={card.url}
                        alt={card.caption || 'Social creative'}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/15 pointer-events-none" />

                    {card.type === 'video' && isCenter && (
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="w-14 h-14 rounded-full bg-[#D2FF00] text-[#111111] flex items-center justify-center shadow-xl">
                          <Play className="w-6 h-6 ml-0.5 fill-[#111111]" />
                        </div>
                      </div>
                    )}

                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
                      <span className="text-white text-xs font-semibold line-clamp-1">
                        {card.caption || 'Campaign Reel'}
                      </span>
                      {isCenter && (
                        <span className="px-2 py-0.5 rounded-full bg-[#D2FF00] text-[#111111] text-[10px] font-bold uppercase shrink-0">
                          {card.type === 'video' ? 'Play' : 'View'}
                        </span>
                      )}
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        ) : (
          <div className="py-12 text-center text-sm text-black/50">
            Upload vertical reels or campaign posts in Admin Panel to populate this fanned stack.
          </div>
        )}

        {/* Mobile loop controls */}
        {total > 1 && (
          <div className="flex sm:hidden items-center justify-center gap-4 mt-4 mb-6">
            <button
              onClick={() => setActiveOffset((p) => (p - 1 + total) % total)}
              className="w-10 h-10 rounded-full bg-white border border-black/15 flex items-center justify-center"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-xs font-mono text-black/70">
              {(activeOffset % total) + 1} / {total}
            </span>
            <button
              onClick={() => setActiveOffset((p) => (p + 1) % total)}
              className="w-10 h-10 rounded-full bg-white border border-black/15 flex items-center justify-center"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Editorial Serif Subline + Minimal Horizontal Social Links (Lando Screenshot) */}
        <div className="text-center mt-8 md:mt-12 space-y-4">
          <p className="font-editorial text-2xl sm:text-3xl md:text-4xl text-[#111111]">
            Follow {content.settings?.siteName?.split(' ')[0] || 'Darsh'} on social media
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
            {socials.map((s: any, i: number) => (
              <a
                key={i}
                href={s.url || '#'}
                target={s.url?.startsWith('http') ? '_blank' : '_self'}
                rel={s.url?.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#111111]/80 hover:text-[#111111] hover:underline underline-offset-4"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Selected Reel / Post */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-[80] bg-black/92 backdrop-blur-md flex items-center justify-center p-4"
          >
            <button
              onClick={() => setLightboxItem(null)}
              aria-label="Close"
              className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/15 hover:bg-[#D2FF00] text-white hover:text-[#111111] flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="relative max-w-md w-full flex flex-col items-center gap-4" onClick={(e) => e.stopPropagation()}>
              {lightboxItem.type === 'video' ? (
                <video
                  src={lightboxItem.url}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[78vh] w-auto rounded-3xl shadow-2xl border border-white/15"
                />
              ) : (
                <img
                  src={lightboxItem.url}
                  alt={lightboxItem.caption || 'Creative'}
                  className="max-h-[78vh] w-auto rounded-3xl shadow-2xl border border-white/15 object-contain"
                />
              )}
              {lightboxItem.projectSlug && (
                <Link
                  href={`/projects/${lightboxItem.projectSlug}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D2FF00] text-[#111111] text-xs font-bold uppercase tracking-wider"
                >
                  <span>Open Full Case Study</span>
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
