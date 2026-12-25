'use client'
import React, { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import Link from 'next/link'
import { useContent } from '@/context/ContentContext'
import { AnimatedCounter, MagneticWrap, MaskedLine } from './MotionPrimitives'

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
  const collage = content.about?.collage || {}

  const mainImg = collage.mainImage || flagship?.coverImage || flagship?.image || content.about?.profileImage || '/darsh-portrait.png'
  const secondaryImg = collage.secondaryImage || gallery[0] || gallery[1] || '/darsh-portrait.png'
  const featuredLabel = collage.featuredLabel || 'Featured Highlight'
  const featuredClient = collage.featuredClient || flagship?.client || siteName
  const badgeTop = collage.badgeTop || 'Growth'
  const badgeValue = collage.badgeValue || '450%'
  const badgeLabel = collage.badgeLabel || 'Monthly Growth'

  const sectionLabel = content.about?.sectionLabel || '01 — Brand Manager Manifesto'
  const sectionRight = content.about?.sectionRight || 'Strategy • Content • Revenue'
  const headlineLine1 = content.about?.headline?.line1 || 'BUILDING'
  const headlineLine2 = content.about?.headline?.line2 || 'BRANDS THAT'
  const headlineHighlight = content.about?.headline?.highlight || 'DOMINATE'

  const thesisPoints = content.about?.thesisPoints || []
  const impact = content.about?.impact || []

  const copyEmail = () => {
    navigator.clipboard?.writeText(email).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full py-24 md:py-36 px-5 sm:px-8 lg:px-14 z-10 text-[#111112] overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-14 border-b border-[#111112]/12 text-[11px] font-bold uppercase tracking-[0.18em] text-[#555550]">
          <span>{sectionLabel}</span>
          <span>{sectionRight}</span>
        </div>

        <div className="grid lg:grid-cols-12 gap-14 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-8 relative z-20">
            <h2 className="font-display font-bold uppercase text-[clamp(2.4rem,5.2vw,4.4rem)] leading-[0.96] tracking-[-0.035em] text-[#141812]">
              {headlineLine1 && <MaskedLine delay={0}>{headlineLine1}</MaskedLine>}
              {headlineLine2 && <MaskedLine delay={0.08}>{headlineLine2}</MaskedLine>}
              {headlineHighlight && (
                <MaskedLine delay={0.16}>
                  <span className="inline-block bg-[#D2FF00] px-2.5 -mx-1 leading-[1.02] rounded-md">
                    {headlineHighlight}
                  </span>
                </MaskedLine>
              )}
            </h2>

            {thesisPoints.length > 0 ? (
              <div className="space-y-4 max-w-lg">
                {thesisPoints.map((pt: any, i: number) => (
                  <motion.div
                    key={pt.num || i}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.45, delay: i * 0.08 }}
                    className="flex items-start gap-4 pb-4 border-b border-[#111112]/10 last:border-b-0 last:pb-0"
                  >
                    <span className="font-display font-bold text-xs text-[#141812] bg-[#D2FF00] px-2 py-0.5 rounded mt-0.5 shrink-0">
                      {pt.num || String(i + 1).padStart(2, '0')}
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
            ) : (
              <p className="max-w-lg text-sm sm:text-base text-[#555550] leading-relaxed whitespace-pre-line">
                {content.about?.description}
              </p>
            )}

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

          <div className="lg:col-span-6 relative min-h-[420px] sm:min-h-[520px] lg:min-h-[560px] flex items-center justify-center">
            <motion.div
              style={{ y: mainPhotoY }}
              className="relative w-[78%] sm:w-[70%] aspect-[4/5] rounded-2xl overflow-hidden shadow-[0_30px_70px_rgba(20,24,18,0.18)] bg-[#141812] ml-auto mr-4 sm:mr-10"
            >
              <img src={mainImg} alt={featuredClient} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-b from-[#141812]/72 via-transparent to-[#141812]/25" />
              <div className="absolute top-5 left-5 right-5 text-white">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D2FF00]">
                  {featuredLabel}
                </p>
                <p className="font-display font-bold uppercase text-lg sm:text-xl leading-tight tracking-[-0.02em] mt-0.5">
                  {featuredClient}
                </p>
              </div>
            </motion.div>

            <motion.div
              style={{ y: accentCardY }}
              className="hidden sm:flex flex-col justify-between absolute right-0 bottom-12 w-40 h-40 rounded-2xl bg-[#D2FF00] text-[#111112] p-4 shadow-[0_22px_50px_rgba(20,24,18,0.18)] border border-[#141812]/10"
            >
              <span className="text-[10px] font-bold uppercase tracking-[0.16em]">{badgeTop}</span>
              <div>
                <AnimatedCounter
                  value={badgeValue}
                  className="font-display font-bold text-4xl leading-none tracking-[-0.03em] block"
                />
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] mt-1">
                  {badgeLabel}
                </p>
              </div>
            </motion.div>

            <motion.div
              style={{ y: smallCardY }}
              className="absolute left-0 sm:left-2 bottom-2 sm:bottom-6 w-36 sm:w-44 aspect-[4/5] rounded-2xl overflow-hidden bg-white p-2 shadow-[0_24px_55px_rgba(20,24,18,0.2)] border border-[#111112]/10"
            >
              <img
                src={secondaryImg}
                alt={siteName}
                className="w-full h-full object-cover rounded-xl"
              />
            </motion.div>
          </div>
        </div>

        {impact.length > 0 && (
          <div className="mt-20 pt-10 border-t border-[#111112]/12 grid grid-cols-2 lg:grid-cols-4 gap-8">
            {impact.map((kpi: any, i: number) => (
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
        )}
      </div>
    </section>
  )
}
