'use client'
import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { useContent } from '@/context/ContentContext'

export default function About() {
  const { content } = useContent()

  return (
    <section id="about" className="relative w-full py-20 md:py-28 lg:py-36 px-5 sm:px-8 z-10 text-[#111111]">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left — Overlapping Editorial Portrait Card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 relative max-w-sm sm:max-w-md mx-auto lg:mx-0 w-full"
          >
            <div className="relative aspect-[4/5] rounded-[32px] overflow-hidden border border-black/15 bg-[#181C15] shadow-[0_28px_60px_rgba(17,17,17,0.16)]">
              {content.about?.profileImage ? (
                <img
                  src={content.about.profileImage}
                  alt={content.settings?.siteName || 'Darsh Pandav'}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-white">
                  <span className="font-display text-6xl text-[#D2FF00]">DP</span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <h4 className="font-display uppercase text-2xl sm:text-3xl tracking-tight">
                  {content.settings?.siteName || 'Darsh Pandav'}
                </h4>
                <p className="font-editorial text-lg text-[#D2FF00] mt-0.5">
                  {content.settings?.siteTitle || 'Digital Growth Strategist'}
                </p>
              </div>
            </div>

            {/* Subtle floating lime stat sticker */}
            <div className="hidden sm:flex flex-col items-center justify-center absolute -bottom-5 -right-5 w-28 h-28 rounded-full bg-[#D2FF00] text-[#111111] shadow-xl rotate-6 border border-black/10">
              <span className="font-display text-3xl leading-none">
                {content.hero?.stats?.[0]?.value || '2+'}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-center leading-tight mt-1 px-2">
                {content.hero?.stats?.[0]?.label || 'Years Exp'}
              </span>
            </div>
          </motion.div>

          {/* Right — Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-[#111111]/60 mb-4">
              <span className="w-2 h-2 rounded-full bg-[#D2FF00] border border-black/30" />
              {content.about?.tagline || 'About Me'}
            </span>

            <h2 className="font-display uppercase text-4xl sm:text-5xl lg:text-6xl leading-[0.94] tracking-[-0.02em] mb-6 text-[#111111]">
              {content.about?.title || 'Beyond Marketing. Into Brand Building'}
            </h2>

            <p className="text-[#111111]/72 text-sm sm:text-base md:text-lg leading-relaxed whitespace-pre-line mb-8 max-w-2xl">
              {content.about?.description}
            </p>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-3 sm:gap-5 mb-8">
              {(content.about?.stats || []).map((stat: any, i: number) => (
                <div
                  key={i}
                  className="p-4 sm:p-5 rounded-2xl bg-white/65 border border-black/10 backdrop-blur-sm"
                >
                  <div className="font-display text-3xl sm:text-4xl text-[#111111] leading-none">
                    {stat.value}
                  </div>
                  <div className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#111111]/55 mt-1.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Skill Tags */}
            <div className="flex flex-wrap gap-2 mb-8">
              {(content.about?.skills || []).map((skill: string, i: number) => (
                <span
                  key={i}
                  className="px-4 py-1.5 rounded-full border border-black/15 bg-white/50 text-xs font-semibold text-[#111111]/85 hover:bg-[#D2FF00] hover:border-[#D2FF00] transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>

            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#141812] hover:bg-[#D2FF00] text-white hover:text-[#111111] text-xs font-bold uppercase tracking-[0.16em]"
            >
              <span>Explore Case Studies</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
