'use client'
import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { useContent } from '@/context/ContentContext'

export default function Hero() {
  const { content } = useContent()
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  // Lando-style scroll parallax: giant name drifts faster than portrait
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', '10%'])
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.06])
  const badgeY = useTransform(scrollYProgress, [0, 1], ['0%', '-28%'])

  const siteName = content.settings?.siteName || 'Darsh Pandav'
  const parts = siteName.trim().split(/\s+/)
  const firstName = (parts[0] || 'DARSH').toUpperCase()
  const lastName = (parts.slice(1).join(' ') || 'PANDAV').toUpperCase()

  const hasTitle = Boolean(
    content.hero?.title?.line1 || content.hero?.title?.line2 || content.hero?.title?.line3
  )
  const roleLine1 = hasTitle ? content.hero?.title?.line1 || '' : 'BRAND MANAGER &'
  const roleLine2 = hasTitle ? content.hero?.title?.line2 || '' : 'GROWTH STRATEGIST'
  const roleLine3 = hasTitle ? content.hero?.title?.line3 || '' : ''
  const roleText = [roleLine1, roleLine2, roleLine3].filter(Boolean).join(' ')

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[100dvh] flex flex-col justify-between overflow-hidden z-10 text-[#111112] pt-20 sm:pt-24"
    >
      {/* Center Composition: Massive stacked condensed name BEHIND portrait */}
      <div className="relative flex-1 flex flex-col items-center justify-center px-4 sm:px-8 py-6 sm:py-8">
        {/* Background Giant Name Typography */}
        <motion.div
          style={{ y: textY }}
          aria-hidden="true"
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none z-0 px-2"
        >
          <motion.span
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-bold uppercase text-[clamp(3.6rem,15.5vw,13.2rem)] leading-[0.86] tracking-[-0.04em] text-[#141812] text-center whitespace-nowrap"
          >
            {firstName}
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 46 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-bold uppercase text-[clamp(3.2rem,14vw,12rem)] leading-[0.86] tracking-[-0.04em] text-transparent text-center whitespace-nowrap"
            style={{ WebkitTextStroke: '2px rgba(20, 24, 18, 0.85)' }}
          >
            {lastName}
          </motion.span>
        </motion.div>

        {/* Centered Real Portrait overlapping name */}
        <motion.div
          style={{ y: portraitY, scale: portraitScale }}
          initial={{ opacity: 0, y: 28, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 w-[250px] sm:w-[320px] md:w-[360px] lg:w-[400px] aspect-[4/5] rounded-[28px] sm:rounded-[34px] overflow-hidden shadow-[0_32px_80px_rgba(20,24,18,0.22)] border-[3px] border-[#F5F5F0] bg-[#141812] group"
        >
          <img
            src="/darsh-portrait.png"
            alt={siteName}
            className="w-full h-full object-cover object-top scale-[1.06] group-hover:scale-[1.1] transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141812]/65 via-transparent to-transparent pointer-events-none" />

          {/* Subtle Neon Lime Signature Strip on Portrait Bottom */}
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
            <div>
              <p className="font-signature text-2xl sm:text-3xl text-[#D2FF00] leading-none">
                {siteName}
              </p>
              <p className="text-[10px] uppercase tracking-[0.18em] text-white/80 font-semibold mt-1">
                {content.settings?.location || 'Surat, India'}
              </p>
            </div>
            <span className="inline-flex w-9 h-9 rounded-lg bg-[#D2FF00] text-[#111112] items-center justify-center shrink-0">
              <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
            </span>
          </div>
        </motion.div>

        {/* Bottom-left Floating Status Badge (mirrors Lando's "NEXT RACE" card) */}
        <motion.div
          style={{ y: badgeY }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="hidden md:flex flex-col gap-1 absolute left-6 lg:left-10 bottom-8 z-20 bg-[#F5F5F0]/92 backdrop-blur-md border border-[#111112]/15 rounded-xl px-4 py-3 shadow-[0_12px_30px_rgba(20,24,18,0.08)] max-w-[210px]"
        >
          <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#555550]">
            <span className="w-2 h-2 rounded-full bg-[#D2FF00] border border-[#141812]" />
            Latest Result
          </span>
          <span className="font-display font-bold text-lg uppercase leading-none tracking-[-0.02em] text-[#141812] mt-0.5">
            HOF • +450%
          </span>
          <span className="text-[11px] text-[#555550] leading-tight">
            Monthly sales growth across 3 outlets
          </span>
        </motion.div>

        {/* Bottom-right Compact Role + CTA */}
        <motion.div
          style={{ y: badgeY }}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.38 }}
          className="hidden md:flex flex-col items-end gap-3 absolute right-6 lg:right-10 bottom-8 z-20 max-w-[250px] text-right"
        >
          <h1 className="font-display font-bold text-sm sm:text-base uppercase leading-[1.15] tracking-[-0.01em] text-[#141812]">
            {roleText}
          </h1>
          <div className="flex items-center gap-2">
            <Link href="/projects" className="lando-pill">
              <span>View Work</span>
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </Link>
            <button
              onClick={() => document.getElementById('socials')?.scrollIntoView({ behavior: 'smooth' })}
              aria-label="Scroll to socials"
              className="w-10 h-10 rounded-lg border border-[#111112]/25 hover:bg-[#141812] hover:text-[#D2FF00] flex items-center justify-center"
            >
              <ArrowDownRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

        {/* Mobile Role + CTA */}
        <div className="flex md:hidden flex-col items-center text-center gap-3 mt-6 z-20">
          <h1 className="font-display font-bold text-base uppercase leading-[1.15] tracking-[-0.01em] text-[#141812]">
            {roleText}
          </h1>
          <div className="flex items-center gap-2.5">
            <Link href="/projects" className="lando-pill">
              <span>View Work</span>
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </Link>
            <button
              onClick={() => document.getElementById('socials')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#111112]/30 px-4 py-3 text-xs font-bold uppercase tracking-[0.06em]"
            >
              <span>Reels</span>
            </button>
          </div>
        </div>
      </div>

      {/* Crisp Hairline KPI Bar */}
      <div className="relative z-20 w-full border-t border-[#111112]/12 bg-[#F5F5F0]/80 backdrop-blur-sm">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-5 grid grid-cols-2 sm:grid-cols-4 gap-5">
          {(content.hero?.stats || []).slice(0, 4).map((stat: any, i: number) => (
            <div key={i} className="flex items-baseline gap-3">
              <span className="font-display font-bold text-2xl sm:text-3xl text-[#141812] leading-none tracking-[-0.03em]">
                {stat.value}
              </span>
              <span className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#555550] leading-tight">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
