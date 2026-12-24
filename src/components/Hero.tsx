'use client'
import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { useContent } from '@/context/ContentContext'

export default function Hero() {
  const { content } = useContent()

  const hasTitle = Boolean(content.hero?.title?.line1 || content.hero?.title?.line2 || content.hero?.title?.line3)
  const line1 = hasTitle ? (content.hero?.title?.line1 || '') : 'Brand Manager &'
  const line2 = hasTitle ? (content.hero?.title?.line2 || '') : 'Growth Strategist'
  const line3 = hasTitle ? (content.hero?.title?.line3 || '') : ''

  return (
    <section className="relative w-full min-h-[100dvh] flex flex-col justify-between px-5 sm:px-8 lg:px-14 pt-32 sm:pt-36 pb-12 overflow-hidden z-10 text-[#1A1816]">
      <div className="max-w-[1440px] w-full mx-auto my-auto">
        <div className="max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-sm sm:text-base text-[#B84A2D] font-medium mb-6"
          >
            {content.settings?.siteTitle || 'Brand Manager & Digital Growth Strategist'} — {content.settings?.location || 'Surat, India'}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display font-medium text-[clamp(3.2rem,8vw,7.4rem)] leading-[0.94] tracking-[-0.02em] text-[#1A1816]"
          >
            {line1 && <span className="block">{line1}</span>}
            {line2 && <span className="block italic text-[#1E3F2E]">{line2}</span>}
            {line3 && <span className="block">{line3}</span>}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22 }}
            className="mt-8 max-w-xl text-base sm:text-lg text-[#1A1816]/70 leading-relaxed"
          >
            {content.hero?.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#1E3F2E] hover:bg-[#B84A2D] text-[#FAF8F4] text-sm font-medium transition-colors"
            >
              <span>View Selected Work</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <button
              onClick={() => document.getElementById('socials')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-[#1A1816]/25 hover:border-[#1A1816] text-[#1A1816] text-sm font-medium transition-colors"
            >
              Watch Reels
            </button>
          </motion.div>
        </div>
      </div>

      {/* Calm Hairline Figures Row at Bottom */}
      <div className="max-w-[1440px] w-full mx-auto pt-8 border-t border-[#1A1816]/12 grid grid-cols-2 sm:grid-cols-4 gap-6 mt-12">
        {(content.hero?.stats || []).slice(0, 4).map((stat: any, i: number) => (
          <div key={i}>
            <div className="font-display text-3xl sm:text-4xl font-semibold text-[#1A1816] leading-none">
              {stat.value}
            </div>
            <div className="text-xs text-[#1A1816]/60 mt-1.5">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
