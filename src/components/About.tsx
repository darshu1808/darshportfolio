'use client'
import React, { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import Link from 'next/link'
import { useContent } from '@/context/ContentContext'
import { AnimatedCounter, MagneticWrap, MaskedLine } from './MotionPrimitives'

// Executive Brand Manager Manifesto + Before/After Revenue Proof + Unobstructed Parallax Collage
export default function About() {
  const { content } = useContent()
  const [copied, setCopied] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const mainPhotoY = useTransform(scrollYProgress, [0, 1], ['8%', '-8%'])
  const accentCardY = useTransform(scrollYProgress, [0, 1], ['22%', '-16%'])
  const smallCardY = useTransform(scrollYProgress, [0, 1], ['-10%', '14%'])

  const email = content.settings?.email || 'darshanpandav2@gmail.com'
  const siteName = content.settings?.siteName || 'Darsh Pandav'

  const flagship = content.projects?.items?.[0]
  const gallery = flagship?.gallery || []
  const mainImg = flagship?.coverImage || flagship?.image || '/darsh-portrait.png'
  const secondaryImg = gallery[0] || '/darsh-portrait.png'
  const tertiaryImg = gallery[1] || flagship?.coverImage || '/darsh-portrait.png'

  const copyEmail = () => {
    navigator.clipboard?.writeText(email).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  const thesisPoints = [
    {
      num: '01',
      title: 'Positioning Before Spend',
      text: 'Clarify what makes the brand unmistakable before putting a rupee behind paid ads.',
    },
    {
      num: '02',
      title: 'Culture-First Storytelling',
      text: 'Local-insight reels and 100+ creator launches built to earn attention organically.',
    },
    {
      num: '03',
      title: 'Revenue-Accountable Growth',
      text: 'Every campaign ties back to real store revenue, seat capacity, and repeat demand.',
    },
  ]

  const impact = [
    { value: '450%', label: 'Monthly Sales Growth', note: 'House of Falafel (₹4L → ₹22L)' },
    { value: '₹32L+', label: 'Flagship Launch Month', note: '40 → 150 Seat Expansion' },
    { value: '12M+', label: 'Campaign Reach', note: 'Organic Reels & Paid Meta' },
    { value: '100+', label: 'Creators Activated', note: 'City-Wide Launch Events' },
  ]

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full py-24 md:py-36 px-5 sm:px-8 lg:px-14 z-10 text-[#111112] overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-14 border-b border-[#111112]/12 text-[11px] font-bold uppercase tracking-[0.18em] text-[#555550]">
          <span>01 — Brand Manager Manifesto</span>
          <span>Strategy • Content • Revenue</span>
        </div>

        <div className="grid lg:grid-cols-12 gap-14 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-8 relative z-20">
            <h2 className="font-display font-bold uppercase text-[clamp(2.4rem,5.2vw,4.4rem)] leading-[0.96] tracking-[-0.035em] text-[#141812]">
              <MaskedLine delay={0}>BUILDING</MaskedLine>
              <MaskedLine delay={0.08}>BRANDS THAT</MaskedLine>
              <MaskedLine delay={0.16}>
                <span className="inline-block bg-[#D2FF00] px-2.5 -mx-1 leading-[1.02] rounded-md">
                  DOMINATE
                </span>
              </MaskedLine>
            </h2>

            {/* Scannable Executive Thesis (replaces dense text block) */}
            <div className="space-y-4 max-w-lg">
              {thesisPoints.map((pt, i) => (
                <motion.div
                  key={pt.num}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                  className="flex items-start gap-4 pb-4 border-b border-[#111112]/10 last:border-b-0 last:pb-0"
                >
                  <span className="font-display font-bold text-xs text-[#141812] bg-[#D2FF00] px-2 py-0.5 rounded mt-0.5 shrink-0">
                    {pt.num}
                  </span>
                  <div>
                    <p className="font-display font-bold uppercase text-sm tracking-[-0.01em] text-[#141812]">
                      {pt.title}
                    </p>
                    <p className="text-xs sm:text-sm text-[#555550] leading-relaxed mt-0.5">
                      {pt.text}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <MagneticWrap>
                <Link href="/projects" className="lando-pill shadow-md">
                  <span>Read Case Study</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </Link>
              </MagneticWrap>
              <button
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-lg border border-[#111112]/25 hover:border-[#141812] hover:bg-[#141812] hover:text-[#D2FF00] px-5 py-3 text-xs font-bold uppercase tracking-[0.06em]"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Email Copied' : email}</span>
              </button>
            </div>
          </div>

          {/* Right: Unobstructed Parallax Collage (Caption moved to TOP-LEFT so nothing covers it!) */}
          <div className="lg:col-span-6 relative min-h-[420px] sm:min-h-[520px] lg:min-h-[560px] flex items-center justify-center">
            <motion.div
              style={{ y: mainPhotoY }}
              className="relative w-[78%] sm:w-[70%] aspect-[4/5] rounded-2xl overflow-hidden shadow-[0_30px_70px_rgba(20,24,18,0.18)] bg-[#141812] ml-auto mr-4 sm:mr-10"
            >
              <img
                src={mainImg}
                alt={flagship?.title || siteName}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#141812]/72 via-transparent to-[#141812]/25" />
              <div className="absolute top-5 left-5 right-5 text-white">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D2FF00]">
                  Featured Campaign
                </p>
                <p className="font-display font-bold uppercase text-lg sm:text-xl leading-tight tracking-[-0.02em] mt-0.5">
                  {flagship?.client || 'House of Falafel'}
                </p>
              </div>
            </motion.div>

            {/* Right Peeking Neon Lime Before → After Revenue Card */}
            <motion.div
              style={{ y: accentCardY }}
              className="hidden sm:flex flex-col justify-between absolute right-0 bottom-12 w-40 h-40 rounded-2xl bg-[#D2FF00] text-[#111112] p-4 shadow-[0_22px_50px_rgba(20,24,18,0.18)] border border-[#141812]/10"
            >
              <span className="text-[10px] font-bold uppercase tracking-[0.16em]">
                ₹4L → ₹22L
              </span>
              <div>
                <AnimatedCounter
                  value="450%"
                  className="font-display font-bold text-4xl leading-none tracking-[-0.03em] block"
                />
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] mt-1">
                  Monthly Growth
                </p>
              </div>
            </motion.div>

            {/* Lower-Left Overlapping Framed Card */}
            <motion.div
              style={{ y: smallCardY }}
              className="absolute left-0 sm:left-2 bottom-2 sm:bottom-6 w-36 sm:w-44 aspect-[4/5] rounded-2xl overflow-hidden bg-white p-2 shadow-[0_24px_55px_rgba(20,24,18,0.2)] border border-[#111112]/10"
            >
              <img
                src={secondaryImg === mainImg ? tertiaryImg : secondaryImg}
                alt={siteName}
                className="w-full h-full object-cover rounded-xl"
              />
            </motion.div>
          </div>
        </div>

        {/* Animated KPI Bar */}
        <div className="mt-20 pt-10 border-t border-[#111112]/12 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {impact.map((kpi, i) => (
            <div key={i} className="space-y-1">
              <AnimatedCounter
                value={kpi.value}
                className="font-display font-bold text-4xl sm:text-5xl text-[#141812] leading-none tracking-[-0.035em] block"
              />
              <div className="text-xs font-bold uppercase tracking-[0.1em] text-[#141812] pt-1">
                {kpi.label}
              </div>
              <div className="text-xs text-[#555550]">{kpi.note}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
