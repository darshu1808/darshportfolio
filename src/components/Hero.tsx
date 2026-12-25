'use client'
import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { useContent } from '@/context/ContentContext'
import { AnimatedCounter, MagneticWrap } from './MotionPrimitives'

export default function Hero() {
  const { content } = useContent()
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  // Dual-depth cinematic scroll choreography
  const topNameX = useTransform(scrollYProgress, [0, 1], ['0%', '-6%'])
  const bottomNameX = useTransform(scrollYProgress, [0, 1], ['0%', '6%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])
  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', '9%'])
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.07])
  const badgeY = useTransform(scrollYProgress, [0, 1], ['0%', '-26%'])
  const stampRotate = useTransform(scrollYProgress, [0, 1], [0, 110])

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

  const stampText = content.hero?.stampText || 'BRAND • GROWTH • STRATEGY • 2026 •'
  const positioning =
    content.hero?.positioning ||
    'Turning cultural storytelling, creator launches & Meta Ads into repeatable revenue.'
  const badge = content.hero?.badge || {
    label: 'Flagship Result',
    metric: '₹4L → ₹22L / MO',
    note: '+450% revenue scale for House of Falafel across 3 outlets',
  }
  const primaryCta = content.hero?.cta?.primary || 'Case Study'
  const secondaryCta = content.hero?.cta?.secondary || 'Reels'
  const portraitSrc = content.about?.profileImage || '/darsh-portrait.png'

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[100dvh] flex flex-col justify-between overflow-hidden z-10 text-[#111112] pt-20 sm:pt-24"
    >
      {/* Center Composition: Giant Kinetic Split Name BEHIND Real Portrait */}
      <div className="relative flex-1 flex flex-col items-center justify-center px-4 sm:px-8 py-6 sm:py-8">
        <motion.div
          style={{ y: textY }}
          aria-hidden="true"
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none z-0 px-2"
        >
          <motion.span
            style={{ x: topNameX }}
            initial={{ opacity: 0, y: 40, letterSpacing: '0.02em' }}
            animate={{ opacity: 1, y: 0, letterSpacing: '-0.04em' }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-bold uppercase text-[clamp(3.6rem,15.5vw,13.2rem)] leading-[0.86] text-[#141812] text-center whitespace-nowrap"
          >
            {firstName}
          </motion.span>
          <motion.span
            style={{ x: bottomNameX, WebkitTextStroke: '2px rgba(20, 24, 18, 0.82)' }}
            initial={{ opacity: 0, y: 48 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-bold uppercase text-[clamp(3.2rem,14vw,12rem)] leading-[0.86] tracking-[-0.04em] text-transparent text-center whitespace-nowrap"
          >
            {lastName}
          </motion.span>
        </motion.div>

        {/* Centered Real Portrait with Scroll-Reactive Rotating Growth Stamp */}
        <div className="relative z-10">
          <motion.div
            style={{ y: portraitY, scale: portraitScale }}
            initial={{ opacity: 0, y: 32, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-[250px] sm:w-[320px] md:w-[360px] lg:w-[395px] aspect-[4/5] rounded-[28px] sm:rounded-[34px] overflow-hidden shadow-[0_34px_85px_rgba(20,24,18,0.24)] border-[3px] border-[#F5F5F0] bg-[#141812] group"
          >
            <img
              src={portraitSrc}
              alt={siteName}
              className="w-full h-full object-cover object-top scale-[1.06] group-hover:scale-[1.11] transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#141812]/72 via-transparent to-transparent pointer-events-none" />

            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
              <div>
                <p className="font-signature text-2xl sm:text-3xl text-[#D2FF00] leading-none">
                  {siteName}
                </p>
                <p className="text-[10px] uppercase tracking-[0.18em] text-white/85 font-semibold mt-1">
                  {content.settings?.location || 'Surat, India'}
                </p>
              </div>
              <Link
                href="/projects"
                aria-label="Open projects"
                className="inline-flex w-9 h-9 rounded-lg bg-[#D2FF00] hover:bg-white text-[#111112] items-center justify-center shrink-0 hover:rotate-12 transition-all"
              >
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
              </Link>
            </div>
          </motion.div>

          {/* Subtle Scroll-Scrubbed Acid-Lime Rotating Stamp Seal */}
          <motion.div
            style={{ rotate: stampRotate }}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            aria-hidden="true"
            className="hidden sm:flex absolute -top-7 -right-7 w-20 h-20 rounded-full bg-[#D2FF00] border-2 border-[#141812] items-center justify-center shadow-[0_12px_28px_rgba(20,24,18,0.18)]"
          >
            <svg viewBox="0 0 100 100" className="w-full h-full p-1">
              <defs>
                <path
                  id="stampCircle"
                  d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                />
              </defs>
              <text className="fill-[#141812] text-[10.5px] font-bold uppercase tracking-[0.18em]">
                <textPath href="#stampCircle">
                  {stampText}
                </textPath>
              </text>
            </svg>
            <span className="absolute w-2.5 h-2.5 rounded-full bg-[#141812]" />
          </motion.div>
        </div>

        {/* Bottom-left Floating Proof Badge (CMO-ready positioning) */}
        <motion.div
          style={{ y: badgeY }}
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, delay: 0.32 }}
          className="hidden md:flex flex-col gap-1 absolute left-6 lg:left-10 bottom-8 z-20 bg-[#F5F5F0]/94 backdrop-blur-md border border-[#111112]/15 rounded-xl px-4 py-3.5 shadow-[0_14px_34px_rgba(20,24,18,0.09)] max-w-[235px]"
        >
          <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#555550]">
            <span className="w-2 h-2 rounded-full bg-[#D2FF00] border border-[#141812] animate-pulse" />
            {badge.label}
          </span>
          <span className="font-display font-bold text-lg uppercase leading-none tracking-[-0.02em] text-[#141812] mt-0.5">
            {badge.metric}
          </span>
          <span className="text-[11px] text-[#555550] leading-snug">
            {badge.note}
          </span>
        </motion.div>

        {/* Bottom-right Positioning Statement + Magnetic CTAs */}
        <motion.div
          style={{ y: badgeY }}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, delay: 0.36 }}
          className="hidden md:flex flex-col items-end gap-3 absolute right-6 lg:right-10 bottom-8 z-20 max-w-[280px] text-right"
        >
          <h1 className="font-display font-bold text-sm sm:text-base uppercase leading-[1.15] tracking-[-0.015em] text-[#141812]">
            {roleText}
          </h1>
          <p className="text-[11px] text-[#555550] leading-snug">
            {positioning}
          </p>
          <div className="flex items-center gap-2 pt-0.5">
            <MagneticWrap>
              <Link href="/projects" className="lando-pill shadow-md">
                <span>{primaryCta}</span>
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </Link>
            </MagneticWrap>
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
        <div className="flex md:hidden flex-col items-center text-center gap-2.5 mt-6 z-20 max-w-xs">
          <h1 className="font-display font-bold text-base uppercase leading-[1.15] tracking-[-0.01em] text-[#141812]">
            {roleText}
          </h1>
          <p className="text-xs text-[#555550]">
            {badge.metric} • {badge.label}
          </p>
          <div className="flex items-center gap-2.5 pt-1">
            <Link href="/projects" className="lando-pill">
              <span>{primaryCta}</span>
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </Link>
            <button
              onClick={() => document.getElementById('socials')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#111112]/30 px-4 py-3 text-xs font-bold uppercase tracking-[0.06em]"
            >
              <span>{secondaryCta}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Crisp Hairline Animated Proof Strip */}
      <div className="relative z-20 w-full border-t border-[#111112]/12 bg-[#F5F5F0]/86 backdrop-blur-sm">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-5 grid grid-cols-2 sm:grid-cols-4 gap-5">
          {(content.hero?.stats || []).slice(0, 4).map((stat: any, i: number) => (
            <div key={i} className="flex items-baseline gap-3">
              <AnimatedCounter
                value={stat.value}
                className="font-display font-bold text-2xl sm:text-3xl text-[#141812] leading-none tracking-[-0.03em]"
              />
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
