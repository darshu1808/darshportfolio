'use client'
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUp, ArrowUpRight, Sparkles, X } from 'lucide-react'
import Link from 'next/link'
import { useContent } from '@/context/ContentContext'

export default function Hero() {
  const { content } = useContent()
  const [prompt, setPrompt] = useState('')
  const [aiOpen, setAiOpen] = useState(false)
  const [aiReply, setAiReply] = useState<string | null>(null)

  const hasTitle = Boolean(content.hero?.title?.line1 || content.hero?.title?.line2 || content.hero?.title?.line3)
  const line1 = hasTitle ? (content.hero?.title?.line1 || '') : 'A DIFFERENT'
  const line2 = hasTitle ? (content.hero?.title?.line2 || '') : 'CREATIVE'
  const line3 = hasTitle ? (content.hero?.title?.line3 || '') : 'APPROACH'

  const quickPrompts = [
    { label: 'Best Campaign?', target: '/projects', reply: 'House of Falafel scaled 450% monthly sales (₹4L → ₹22L), ₹32L+ flagship month, and 12M+ reach across 3 outlets.' },
    { label: 'Watch Reels', target: '#socials', reply: 'Jump down to the fanned reels deck to preview vertical campaigns & brand storytelling.' },
    { label: 'Services', target: '#services', reply: 'Social media management, Meta ads, content strategy, creative direction & AI marketing automation.' },
    { label: 'Book a Call', target: '#contact', reply: 'Scroll to the footer and tap "Business Enquiries ↗" to start your campaign.' },
  ]

  const handleAsk = (text: string) => {
    const q = text.trim().toLowerCase()
    if (!q) {
      setAiOpen(true)
      return
    }
    setAiOpen(true)
    if (q.includes('reel') || q.includes('video') || q.includes('social')) {
      setAiReply('Opening your Reels showcase — check out the fanned vertical deck below!')
      setTimeout(() => document.getElementById('socials')?.scrollIntoView({ behavior: 'smooth' }), 450)
    } else if (q.includes('project') || q.includes('work') || q.includes('case') || q.includes('falafel')) {
      setAiReply('House of Falafel is our flagship case study: +450% sales growth & 12M+ reach. Click "View Projects" below.')
    } else if (q.includes('contact') || q.includes('hire') || q.includes('book') || q.includes('call') || q.includes('price')) {
      setAiReply('Ready to scale your brand? Jumping you straight to Business Enquiries!')
      setTimeout(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }), 450)
    } else if (q.includes('service') || q.includes('ads') || q.includes('ai')) {
      setAiReply('Darsh specializes in Meta Ads, Content Strategy, Creative Direction & AI-Powered Growth Workflows.')
      setTimeout(() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' }), 450)
    } else {
      setAiReply(`Great question about "${text}"! Darsh blends brand strategy, high-retention reels, and AI automation to scale growth. Tap Contact below to discuss directly.`)
    }
    setPrompt('')
  }

  return (
    <section className="relative w-full min-h-[100dvh] flex flex-col items-center justify-center px-5 sm:px-8 pt-24 pb-28 overflow-hidden">
      {/* Centered OFF+BRAND Glowing Iridescent Orb */}
      <div className="relative flex items-center justify-center w-full max-w-5xl my-auto">
        <motion.div
          initial={{ scale: 0.82, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="ai-orb animate-orb-float w-[300px] h-[300px] sm:w-[440px] sm:h-[440px] md:w-[540px] md:h-[540px] lg:w-[620px] lg:h-[620px] rounded-full shrink-0"
          aria-hidden="true"
        />

        {/* Crisp Giant Uppercase Headline Layered Across the Orb */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center z-10 px-2"
        >
          <span className="inline-flex items-center gap-2 mb-4 sm:mb-6 text-[11px] sm:text-xs font-mono uppercase tracking-[0.22em] text-[#111111]/75">
            <span className="w-2 h-2 rounded-full bg-[#111111]" />
            {content.hero?.tagline || 'AI-Powered Marketing Strategy'}
          </span>

          <h1 className="text-[2.75rem] sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.25rem] font-sans font-normal uppercase leading-[0.94] tracking-[-0.04em] text-[#111111] select-none">
            {line1 && <span className="block">{line1}</span>}
            {line2 && <span className="block">{line2}</span>}
            {line3 && <span className="block">{line3}</span>}
          </h1>

          <p className="mt-5 sm:mt-6 max-w-md sm:max-w-lg text-xs sm:text-sm md:text-base text-[#111111]/75 font-medium leading-relaxed">
            {content.hero?.subtitle}
          </p>

          {/* Compact CTA row */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D2FF00] text-[#111111] text-xs font-bold uppercase tracking-[0.14em] hover:scale-105 shadow-md"
            >
              <span>{content.hero?.cta?.primary || 'View Projects'}</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <button
              onClick={() => document.getElementById('socials')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111111]/90 text-white text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#111111] hover:scale-105"
            >
              <span>Watch Reels</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Subtle Stats Strip Bottom-Left Desktop */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="hidden xl:flex flex-col gap-2 absolute bottom-8 left-10 z-20"
      >
        <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#111111]/60">
          <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
          <span>Available for Brands • 2026</span>
        </div>
        <div className="flex items-center gap-5 pt-1">
          {(content.hero?.stats || []).slice(0, 3).map((stat: any, i: number) => (
            <div key={i}>
              <div className="text-lg font-bold text-[#111111] leading-none">{stat.value}</div>
              <div className="text-[10px] uppercase tracking-wider text-[#111111]/55 mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Bottom-Left Scroll Dot on Smaller Screens */}
      <div className="absolute bottom-7 left-6 w-2.5 h-2.5 rounded-full bg-[#111111] xl:hidden" aria-hidden="true" />

      {/* Floating Dark Frosted Glass "Ask Darsh AI" Command Bar (OFF+BRAND Signature) */}
      <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-6.5rem)] sm:w-auto max-w-md sm:min-w-[380px]">
        <AnimatePresence>
          {aiOpen && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              className="mb-3 p-4 rounded-2xl bg-[#181C15]/95 backdrop-blur-xl border border-white/15 text-white shadow-2xl space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#D2FF00]">
                  <Sparkles className="w-3.5 h-3.5" /> Darsh Assistant
                </span>
                <button
                  onClick={() => { setAiOpen(false); setAiReply(null) }}
                  className="text-white/50 hover:text-white"
                  aria-label="Close assistant"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              {aiReply && (
                <p className="text-xs text-white/85 leading-relaxed bg-white/5 border border-white/10 rounded-xl p-3">
                  {aiReply}
                </p>
              )}
              <div className="flex flex-wrap gap-1.5">
                {quickPrompts.map((qp) => (
                  <button
                    key={qp.label}
                    onClick={() => {
                      setAiReply(qp.reply)
                      if (qp.target.startsWith('#')) {
                        setTimeout(() => document.getElementById(qp.target.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 350)
                      }
                    }}
                    className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-[#D2FF00] hover:text-[#111111] text-[11px] font-medium transition-colors"
                  >
                    {qp.label}
                  </button>
                ))}
                <Link
                  href="/projects"
                  className="px-2.5 py-1 rounded-full bg-[#D2FF00] text-[#111111] text-[11px] font-bold"
                >
                  Open Projects ↗
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <form
          onSubmit={(e) => { e.preventDefault(); handleAsk(prompt) }}
          className="flex items-center gap-2.5 pl-2.5 pr-2 py-2 rounded-full bg-[#242622]/85 backdrop-blur-xl border border-white/15 shadow-[0_14px_40px_rgba(0,0,0,0.28)]"
        >
          <button
            type="button"
            onClick={() => setAiOpen((v) => !v)}
            aria-label="Toggle quick assistant"
            className="w-8 h-8 rounded-full ai-orb-mini shrink-0 hover:scale-110 transition-transform"
          />
          <input
            type="text"
            value={prompt}
            onFocus={() => setAiOpen(true)}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Ask Darsh OS"
            className="flex-1 min-w-0 bg-transparent text-white placeholder:text-white/55 text-xs sm:text-sm focus:outline-none focus:ring-0"
          />
          <button
            type="submit"
            aria-label="Send"
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-[#D2FF00] text-white hover:text-[#111111] flex items-center justify-center shrink-0 transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </form>
      </div>
    </section>
  )
}
