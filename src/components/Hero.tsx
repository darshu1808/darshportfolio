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
  const line1 = hasTitle ? (content.hero?.title?.line1 || '') : 'BRAND'
  const line2 = hasTitle ? (content.hero?.title?.line2 || '') : 'ARCHITECT'
  const line3 = hasTitle ? (content.hero?.title?.line3 || '') : ''

  const quickPrompts = [
    { label: 'Flagship Case', target: '#work', reply: 'House of Falafel: ₹4L → ₹22L/mo (+450%), ₹32L+ launch month, 12M+ reach across 3 outlets.' },
    { label: 'Watch Reels', target: '#socials', reply: 'Jumping to the fanned cinema reels deck below.' },
    { label: '3D Strategy Core', target: '#os', reply: 'Drag the interactive 3D core cube to explore Brand, Growth, Reels & AI Ops.' },
    { label: 'Enquire', target: '#contact', reply: 'Opening Business Enquiries in the footer.' },
  ]

  const handleAsk = (text: string) => {
    const q = text.trim().toLowerCase()
    setAiOpen(true)
    if (!q) return
    if (q.includes('reel') || q.includes('video') || q.includes('social')) {
      setAiReply('Jumping to your vertical cinema reels deck...')
      setTimeout(() => document.getElementById('socials')?.scrollIntoView({ behavior: 'smooth' }), 350)
    } else if (q.includes('work') || q.includes('case') || q.includes('falafel') || q.includes('project')) {
      setAiReply('Opening the Flagship Case Dossier (House of Falafel — +450% revenue lift).')
      setTimeout(() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' }), 350)
    } else if (q.includes('contact') || q.includes('hire') || q.includes('call') || q.includes('book')) {
      setAiReply('Scrolling straight to Business Enquiries...')
      setTimeout(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }), 350)
    } else {
      setAiReply(`On "${text}": Darsh pairs executive brand strategy, high-retention video ecosystems, and AI-native growth ops.`)
    }
    setPrompt('')
  }

  return (
    <section className="relative w-full min-h-[100dvh] flex flex-col justify-between px-5 sm:px-8 lg:px-14 pt-28 pb-24 sm:pb-24 overflow-hidden">
      {/* Top micro HUD row */}
      <div className="max-w-[1440px] w-full mx-auto flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono uppercase tracking-[0.22em] text-[#E8E4DC]/55">
        <span className="inline-flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#FF3B1F] animate-pulse" />
          <span>{content.hero?.tagline || 'Darsh Pandav'} • 3D Edition</span>
        </span>
        <span className="hidden sm:inline">Scroll to pilot the 3D scene</span>
        <span>21.17° N / 72.83° E</span>
      </div>

      {/* Center Hero Title Directly Over Live Three.js Sculpture */}
      <div className="max-w-[1440px] w-full mx-auto my-auto text-center relative z-10 py-10">
        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-extrabold uppercase text-[clamp(2.6rem,8.4vw,8.2rem)] leading-[0.88] tracking-[-0.045em] text-chrome drop-shadow-[0_12px_45px_rgba(0,0,0,0.65)]"
        >
          {line1 && <span className="block">{line1}</span>}
          {line2 && <span className="block">{line2}</span>}
          {line3 && <span className="block">{line3}</span>}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.18 }}
          className="mt-7 max-w-xl mx-auto text-sm sm:text-base md:text-lg text-[#E8E4DC]/75 font-light leading-relaxed"
        >
          {content.hero?.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.32 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
        >
          <Link
            href="/projects"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#FF3B1F] hover:bg-white text-white hover:text-[#060709] text-xs font-mono font-bold uppercase tracking-[0.16em] shadow-[0_12px_36px_rgba(255,59,31,0.38)]"
          >
            <span>{content.hero?.cta?.primary || 'View Dossiers'}</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
          <button
            onClick={() => document.getElementById('socials')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full ti-glass hover:border-white/40 text-[#F2F0EB] text-xs font-mono uppercase tracking-[0.16em]"
          >
            <span>Watch Reels</span>
          </button>
        </motion.div>
      </div>

      {/* Bottom Executive Metrics Strip — lifted cleanly above fixed Ask Darsh OS dock */}
      <div className="max-w-[1440px] w-full mx-auto hidden sm:flex items-end justify-between gap-6 pb-2 sm:pr-16">
        <div className="flex flex-wrap items-center gap-6 md:gap-10">
          {(content.hero?.stats || []).slice(0, 4).map((stat: any, i: number) => (
            <div key={i} className="space-y-0.5">
              <div className="font-display font-bold text-xl md:text-2xl text-[#F2F0EB] leading-none">
                {stat.value}
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#E8E4DC]/45">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF3B1F] hidden lg:inline">
          Available • 2026
        </span>
      </div>

      {/* Floating Glass "Ask Darsh OS" Command Dock */}
      <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-6.5rem)] sm:w-auto max-w-md sm:min-w-[380px]">
        <AnimatePresence>
          {aiOpen && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              className="mb-3 p-4 rounded-2xl ti-glass-strong text-[#F2F0EB] shadow-2xl space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.2em] text-[#FF3B1F]">
                  <Sparkles className="w-3.5 h-3.5" /> Darsh OS Command
                </span>
                <button
                  onClick={() => { setAiOpen(false); setAiReply(null) }}
                  className="text-white/45 hover:text-white"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              {aiReply && (
                <p className="text-xs text-[#E8E4DC]/85 leading-relaxed bg-white/[0.04] border border-white/10 rounded-xl p-3">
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
                        setTimeout(() => document.getElementById(qp.target.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 300)
                      }
                    }}
                    className="px-2.5 py-1 rounded-full bg-white/[0.07] hover:bg-[#FF3B1F] text-[11px] font-mono transition-colors"
                  >
                    {qp.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <form
          onSubmit={(e) => { e.preventDefault(); handleAsk(prompt) }}
          className="flex items-center gap-2.5 pl-3 pr-2 py-2 rounded-full ti-glass-strong shadow-[0_18px_50px_rgba(0,0,0,0.55)]"
        >
          <button
            type="button"
            onClick={() => setAiOpen((v) => !v)}
            aria-label="Toggle assistant"
            className="w-7 h-7 rounded-full bg-[#FF3B1F] shrink-0 shadow-[0_0_16px_rgba(255,59,31,0.7)] hover:scale-110 transition-transform"
          />
          <input
            type="text"
            value={prompt}
            onFocus={() => setAiOpen(true)}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Ask Darsh OS"
            className="flex-1 min-w-0 bg-transparent text-white placeholder:text-white/45 text-xs sm:text-sm font-mono focus:outline-none focus:ring-0"
          />
          <button
            type="submit"
            aria-label="Send"
            className="w-8 h-8 rounded-full bg-white/12 hover:bg-[#FF3B1F] text-white flex items-center justify-center shrink-0 transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </form>
      </div>
    </section>
  )
}
