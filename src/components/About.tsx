'use client'
import React, { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import Link from 'next/link'
import { useContent } from '@/context/ContentContext'

// Exact Lando Norris editorial split layout ("WORLD DRIVERS' CHAMPION" screenshot)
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

  const impact = [
    { value: '450%', label: 'Monthly Sales Growth', note: 'House of Falafel' },
    { value: '₹32L+', label: 'Flagship Launch Month', note: 'Multi-Outlet Scale' },
    { value: '12M+', label: 'Campaign Reach', note: 'Organic & Paid' },
    { value: '100+', label: 'Creators Activated', note: 'Launch Events' },
  ]

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full py-24 md:py-36 px-5 sm:px-8 lg:px-14 z-10 text-[#111112] overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-14 border-b border-[#111112]/12 text-[11px] font-bold uppercase tracking-[0.18em] text-[#555550]">
          <span>01 — Profile &amp; Impact</span>
          <span>Brand Strategy &amp; Growth</span>
        </div>

        {/* Asymmetric Editorial Split matching screenshot 2 */}
        <div className="grid lg:grid-cols-12 gap-14 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-7 relative z-20">
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-bold uppercase text-[clamp(2.4rem,5.2vw,4.4rem)] leading-[0.96] tracking-[-0.035em] text-[#141812]"
            >
              BUILDING
              <br />
              BRANDS THAT
              <br />
              <span className="inline-block bg-[#D2FF00] px-2.5 -mx-1 leading-[1.02] rounded-md">
                DOMINATE
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="max-w-lg text-sm sm:text-base text-[#555550] leading-relaxed whitespace-pre-line"
            >
              {content.about?.description}
            </motion.p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link href="/projects" className="lando-pill">
                <span>Read Case Study</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
              </Link>
              <button
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-lg border border-[#111112]/25 hover:border-[#141812] hover:bg-[#141812] hover:text-[#D2FF00] px-5 py-3 text-xs font-bold uppercase tracking-[0.06em]"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Email Copied' : email}</span>
              </button>
            </div>
          </div>

          {/* Right: Overlapping Staggered Campaign Photos with Scroll Parallax */}
          <div className="lg:col-span-6 relative min-h-[420px] sm:min-h-[520px] lg:min-h-[560px] flex items-center justify-center">
            {/* Background Main Tall Photo */}
            <motion.div
              style={{ y: mainPhotoY }}
              className="relative w-[78%] sm:w-[70%] aspect-[4/5] rounded-2xl overflow-hidden shadow-[0_30px_70px_rgba(20,24,18,0.18)] bg-[#141812] ml-auto mr-4 sm:mr-10"
            >
              <img
                src={mainImg}
                alt={flagship?.title || siteName}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141812]/60 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D2FF00]">
                  Featured Campaign
                </p>
                <p className="font-display font-semibold uppercase text-xl leading-tight tracking-[-0.02em] mt-0.5">
                  {flagship?.client || 'House of Falafel'}
                </p>
              </div>
            </motion.div>

            {/* Right Peeking Neon Lime / Accent Square Card */}
            <motion.div
              style={{ y: accentCardY }}
              className="hidden sm:flex flex-col justify-between absolute right-0 bottom-12 w-36 h-36 rounded-2xl bg-[#D2FF00] text-[#111112] p-4 shadow-[0_20px_50px_rgba(20,24,18,0.16)] border border-[#141812]/10"
            >
              <span className="text-[10px] font-bold uppercase tracking-[0.16em]">Peak ROI</span>
              <div>
                <p className="font-display font-bold text-4xl leading-none tracking-[-0.03em]">450%</p>
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] mt-1">
                  Sales Jump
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

        {/* Clean High-Contrast Figures Row */}
        <div className="mt-20 pt-10 border-t border-[#111112]/12 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {impact.map((kpi, i) => (
            <div key={i} className="space-y-1">
              <div className="font-display font-bold text-4xl sm:text-5xl text-[#141812] leading-none tracking-[-0.035em]">
                {kpi.value}
              </div>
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
