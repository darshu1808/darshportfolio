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

// Exact Lando Norris "WHAT'S UP ON SOCIALS" fanned deck with rising #D2FF00 glow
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
      if (url) {
        collected.push({
          id: `sc-p-${i}`,
          url,
          type: p?.type === 'video' ? 'video' : 'image',
          caption: p?.caption,
        })
      }
    })
    ;((content as any).projects?.items || []).forEach((proj: any) => {
      const slug = proj.slug || proj.id
      ;(proj.verticalReels || []).forEach((r: any, i: number) => {
        const url = typeof r === 'string' ? r : r?.url
        if (url && !collected.some((c) => c.url === url)) {
          collected.push({
            id: `pr-${slug}-v-${i}`,
            url,
            type: 'video',
            caption: r?.caption || proj.title,
            projectSlug: slug,
          })
        }
      })
      ;(proj.gallery || []).forEach((img: string, i: number) => {
        if (img && !collected.some((c) => c.url === img)) {
          collected.push({
            id: `pr-${slug}-g-${i}`,
            url: img,
            type: 'image',
            caption: proj.title,
            projectSlug: slug,
          })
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

  // Exact fan geometry matching Lando Norris screenshot 3
  const getFanStyle = (slot: number) => {
    const map: Record<number, { x: string; y: number; rotate: number; scale: number; z: number }> = {
      [-2]: { x: '-162%', y: 58, rotate: -15, scale: 0.78, z: 10 },
      [-1]: { x: '-84%', y: 12, rotate: -7, scale: 0.92, z: 22 },
      [0]: { x: '0%', y: -6, rotate: 0, scale: 1.03, z: 32 },
      [1]: { x: '84%', y: 16, rotate: 8, scale: 0.93, z: 24 },
      [2]: { x: '162%', y: 52, rotate: 16, scale: 0.79, z: 12 },
    }
    return map[slot] || map[0]
  }

  const firstName = content.settings?.siteName?.split(' ')[0] || 'Darsh'

  return (
    <section
      id="socials"
      className="relative w-full pt-24 pb-20 md:pt-32 md:pb-24 px-5 sm:px-8 overflow-hidden z-10 bg-[#F5F5F0] text-[#111112]"
    >
      {/* Signature rising soft neon lime horizon glow */}
      <div className="lime-bottom-glow absolute inset-x-0 bottom-0 h-[58%] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Centered Headline matching "WHAT'S UP / ON SOCIALS" */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="font-display font-bold uppercase text-[clamp(2.2rem,4.8vw,4rem)] leading-[0.96] tracking-[-0.03em] text-[#141812]">
            WHAT&apos;S UP
            <br />
            <span className="font-editorial italic font-normal normal-case text-[1.06em] tracking-tight">
              on socials
            </span>
          </h2>
        </motion.div>

        {/* Fanned 5-Card 9:16 Deck */}
        {total > 0 && (
          <div className="relative h-[360px] sm:h-[430px] md:h-[500px] flex items-center justify-center my-4 sm:my-6">
            {total > 1 && (
              <>
                <button
                  onClick={() => setActiveOffset((p) => (p - 1 + total) % total)}
                  aria-label="Previous reel"
                  className="hidden sm:flex absolute left-0 md:left-4 z-40 w-12 h-12 rounded-xl bg-[#F5F5F0] hover:bg-[#141812] border border-[#111112]/20 text-[#111112] hover:text-[#D2FF00] items-center justify-center shadow-lg transition-all hover:scale-105"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setActiveOffset((p) => (p + 1) % total)}
                  aria-label="Next reel"
                  className="hidden sm:flex absolute right-0 md:right-4 z-40 w-12 h-12 rounded-xl bg-[#F5F5F0] hover:bg-[#141812] border border-[#111112]/20 text-[#111112] hover:text-[#D2FF00] items-center justify-center shadow-lg transition-all hover:scale-105"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            <div className="relative w-[195px] sm:w-[228px] md:w-[258px] h-[325px] sm:h-[390px] md:h-[448px]">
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
                    animate={{
                      x: pos.x,
                      y: pos.y,
                      rotate: pos.rotate,
                      scale: pos.scale,
                      zIndex: pos.z,
                    }}
                    whileHover={{
                      y: pos.y - 22,
                      rotate: isCenter ? 0 : pos.rotate * 0.35,
                      scale: pos.scale * 1.06,
                      zIndex: 45,
                    }}
                    transition={{ type: 'spring', stiffness: 250, damping: 24 }}
                    className={`absolute inset-0 rounded-[22px] sm:rounded-[26px] overflow-hidden cursor-pointer bg-[#141812] shadow-[0_28px_60px_rgba(20,24,18,0.26)] border-2 ${
                      isCenter ? 'border-[#D2FF00]' : 'border-white'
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

                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />

                    {card.type === 'video' && isCenter && (
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="w-14 h-14 rounded-full bg-[#D2FF00] text-[#111112] flex items-center justify-center shadow-xl">
                          <Play className="w-5 h-5 ml-0.5 fill-[#111112]" />
                        </div>
                      </div>
                    )}

                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
                      <span className="text-white text-xs font-semibold line-clamp-1">
                        {card.caption || 'Campaign Reel'}
                      </span>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        )}

        {/* Mobile Controls */}
        {total > 1 && (
          <div className="flex sm:hidden items-center justify-center gap-4 mt-6 mb-4">
            <button
              onClick={() => setActiveOffset((p) => (p - 1 + total) % total)}
              className="w-10 h-10 rounded-lg bg-[#F5F5F0] border border-[#111112]/20 flex items-center justify-center"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-xs font-bold tracking-[0.1em] text-[#141812]">
              {(activeOffset % total) + 1} / {total}
            </span>
            <button
              onClick={() => setActiveOffset((p) => (p + 1) % total)}
              className="w-10 h-10 rounded-lg bg-[#F5F5F0] border border-[#111112]/20 flex items-center justify-center"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Serif tagline + Minimal uppercase horizontal links (exact Lando footer lead-in) */}
        <div className="text-center mt-10 md:mt-14 space-y-4">
          <p className="font-editorial text-2xl sm:text-3xl md:text-[2.1rem] text-[#141812]">
            Follow {firstName} on social media
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
            {socials.map((s: any, i: number) => (
              <a
                key={i}
                href={s.url || '#'}
                target={s.url?.startsWith('http') ? '_blank' : '_self'}
                rel={s.url?.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#141812] hover:underline underline-offset-4"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-[90] bg-[#141812]/95 backdrop-blur-md flex items-center justify-center p-4"
          >
            <button
              onClick={() => setLightboxItem(null)}
              aria-label="Close"
              className="absolute top-5 right-5 w-11 h-11 rounded-xl bg-white/15 hover:bg-[#D2FF00] text-white hover:text-[#111112] flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
            <div
              className="relative max-w-md w-full flex flex-col items-center gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              {lightboxItem.type === 'video' ? (
                <video
                  src={lightboxItem.url}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[78vh] w-auto rounded-2xl shadow-2xl"
                />
              ) : (
                <img
                  src={lightboxItem.url}
                  alt={lightboxItem.caption || 'Creative'}
                  className="max-h-[78vh] w-auto rounded-2xl shadow-2xl object-contain"
                />
              )}
              {lightboxItem.projectSlug && (
                <Link
                  href={`/projects/${lightboxItem.projectSlug}`}
                  className="lando-pill"
                >
                  <span>Open Case Study</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
