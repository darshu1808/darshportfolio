'use client'
import React, { useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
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

// Next-gen "WHAT'S UP on socials" deck with scroll-linked fan-spread choreography
export default function ContentShowcase() {
  const { content } = useContent()
  const [activeOffset, setActiveOffset] = useState(0)
  const [lightboxItem, setLightboxItem] = useState<MediaCard | null>(null)
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  })

  // Spread factor: cards smoothly fan open from tight stack as user scrolls in
  const fanSpread = useTransform(scrollYProgress, [0, 0.85], [0.22, 1])

  // ONLY vertical reels from contentShowcase.verticalReels — NO posts, NO horizontal videos, NO project gallery images
  const cards = useMemo<MediaCard[]>(() => {
    const collected: MediaCard[] = []
    const showcase = (content as any).contentShowcase || {}

    ;(showcase.verticalReels || []).forEach((r: any, i: number) => {
      const url = typeof r === 'string' ? r : r?.url
      if (url && !collected.some((c) => c.url === url)) {
        collected.push({ id: `sc-v-${i}`, url, type: 'video', caption: r?.caption })
      }
    })
    return collected
  }, [content])

  const total = cards.length
  const visibleCount = total >= 5 ? 5 : total >= 3 ? 3 : total

  const fannedCards = useMemo(() => {
    if (total === 0) return []
    const result: Array<{ card: MediaCard; slot: number }> = []
    if (total === 1) return [{ card: cards[0], slot: 0 }]
    if (total === 2) {
      return [
        { card: cards[0], slot: -1 },
        { card: cards[1], slot: 1 },
      ]
    }
    const half = Math.floor(visibleCount / 2)
    for (let s = -half; s <= half; s++) {
      const idx = (activeOffset + s + total * 10) % total
      result.push({ card: cards[idx], slot: s })
    }
    return result
  }, [cards, total, activeOffset, visibleCount])

  const socials = content.contact?.socials || []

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

  const titleTop = (content as any).contentShowcase?.titleTop || "WHAT'S UP"
  const titleBottom = (content as any).contentShowcase?.titleBottom || 'on socials'
  const followText =
    (content as any).contentShowcase?.followText ||
    `Follow ${content.settings?.siteName?.split(' ')[0] || 'Darsh'} on social media`

  return (
    <section
      id="socials"
      ref={sectionRef}
      className="relative w-full pt-24 pb-20 md:pt-32 md:pb-24 px-5 sm:px-8 overflow-hidden z-10 bg-[#F5F5F0] text-[#111112]"
    >
      <div className="lime-bottom-glow absolute inset-x-0 bottom-0 h-[58%] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="font-display font-bold uppercase text-[clamp(2.2rem,4.8vw,4rem)] leading-[0.96] tracking-[-0.03em] text-[#141812]">
            {titleTop}
            <br />
            <span className="font-editorial italic font-normal normal-case text-[1.06em] tracking-tight">
              {titleBottom}
            </span>
          </h2>
        </motion.div>

        {total === 2 ? (
          <div className="mx-auto grid sm:grid-cols-2 gap-6 sm:gap-8 items-center justify-center max-w-2xl px-2 sm:px-6 my-4 sm:my-6">
            {cards.map((card, i) => (
              <motion.div
                key={card.id}
                onClick={() => setLightboxItem(card)}
                initial={false}
                animate={{ rotate: i === 0 ? -2.5 : 2.5, y: i === 0 ? 4 : -4 }}
                whileHover={{ rotate: 0, y: -12, scale: 1.03, zIndex: 20 }}
                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                className={`relative w-full aspect-[9/16] rounded-[22px] sm:rounded-[26px] overflow-hidden cursor-pointer bg-[#141812] shadow-[0_26px_60px_rgba(20,24,18,0.22)] border-2 hover:border-[#D2FF00] ${
                  i === 0 ? 'border-[#D2FF00]' : 'border-white'
                }`}
              >
                {card.type === 'video' ? (
                  <>
                    {getCloudinaryPoster(card.url) && (
                      <img
                        src={getCloudinaryPoster(card.url)}
                        alt={card.caption || 'Vertical reel'}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                      />
                    )}
                    <video
                      src={card.url}
                      poster={getCloudinaryPoster(card.url)}
                      muted
                      loop
                      playsInline
                      preload="none"
                      onMouseEnter={(e) => {
                        e.currentTarget.style.opacity = '1'
                        e.currentTarget.play().catch(() => {})
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.pause()
                        e.currentTarget.style.opacity = '0'
                      }}
                      style={{ opacity: 0 }}
                      className="relative z-10 w-full h-full object-cover transition-opacity duration-200"
                    />
                  </>
                ) : (
                  <img
                    src={card.url}
                    alt={card.caption || 'Social creative'}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                )}
                {card.type === 'video' && (
                  <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
                    <div className="w-14 h-14 rounded-full bg-[#D2FF00] text-[#111112] flex items-center justify-center shadow-xl">
                      <Play className="w-5 h-5 ml-0.5 fill-[#111112]" />
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        ) : total > 0 && (
          <motion.div
            style={{ scaleX: fanSpread }}
            className="relative h-[360px] sm:h-[430px] md:h-[500px] flex items-center justify-center my-4 sm:my-6 origin-center"
          >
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
                      <>
                        {getCloudinaryPoster(card.url) && (
                          <img
                            src={getCloudinaryPoster(card.url)}
                            alt={card.caption || 'Vertical reel'}
                            loading="lazy"
                            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                          />
                        )}
                        <video
                          src={card.url}
                          poster={getCloudinaryPoster(card.url)}
                          muted
                          loop
                          playsInline
                          preload="none"
                          onMouseEnter={(e) => {
                            e.currentTarget.style.opacity = '1'
                            e.currentTarget.play().catch(() => {})
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.pause()
                            e.currentTarget.style.opacity = '0'
                          }}
                          style={{ opacity: 0 }}
                          className="relative z-10 w-full h-full object-cover transition-opacity duration-200"
                        />
                      </>
                    ) : (
                      <img
                        src={card.url}
                        alt={card.caption || 'Social creative'}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    )}

                  {card.type === 'video' && isCenter && (
                    <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
                      <div className="w-14 h-14 rounded-full bg-[#D2FF00] text-[#111112] flex items-center justify-center shadow-xl">
                        <Play className="w-5 h-5 ml-0.5 fill-[#111112]" />
                      </div>
                    </div>
                  )}
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        )}

        {total > 2 && (
          <div className="flex sm:hidden items-center justify-center gap-4 mt-6 mb-4">
            <button
              onClick={() => setActiveOffset((p) => (p - 1 + total) % total)}
              className="w-10 h-10 rounded-lg bg-[#F5F5F0] border border-[#111112]/20 flex items-center justify-center"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => setActiveOffset((p) => (p + 1) % total)}
              className="w-10 h-10 rounded-lg bg-[#F5F5F0] border border-[#111112]/20 flex items-center justify-center"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}

        <div className="text-center mt-10 md:mt-14 space-y-4">
          <p className="font-editorial text-2xl sm:text-3xl md:text-[2.1rem] text-[#141812]">
            {followText}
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
                <Link href={`/projects/${lightboxItem.projectSlug}`} className="lando-pill">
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
