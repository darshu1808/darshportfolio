'use client'
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useContent } from '@/context/ContentContext'

export default function Testimonials() {
  const { content } = useContent()
  const testimonials = content.testimonials?.items || []
  const [idx, setIdx] = useState(0)

  if (testimonials.length === 0) return null

  const current = testimonials[idx] || testimonials[0]
  const prev = () => setIdx((i) => (i - 1 + testimonials.length) % testimonials.length)
  const next = () => setIdx((i) => (i + 1) % testimonials.length)

  return (
    <section className="relative w-full py-24 md:py-36 px-5 sm:px-8 lg:px-14 z-10 text-[#F2F0EB]">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-14 border-b border-white/12 text-[11px] font-mono uppercase tracking-[0.22em] text-[#E8E4DC]/50">
          <span>07 / Executive Endorsements</span>
          <span className="text-[#FF3B1F]">{String(idx + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}</span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="text-center space-y-10"
          >
            <blockquote className="font-display font-semibold text-2xl sm:text-4xl md:text-5xl leading-[1.16] tracking-[-0.02em] text-chrome">
              &ldquo;{current.text}&rdquo;
            </blockquote>

            <div className="flex flex-col items-center gap-3">
              <div className="w-14 h-14 rounded-full bg-[#FF3B1F] text-white overflow-hidden flex items-center justify-center font-display font-bold text-xl border border-white/20">
                {current.profileImage ? (
                  <img src={current.profileImage} alt={current.name} className="w-full h-full object-cover" />
                ) : (
                  current.name?.charAt(0)
                )}
              </div>
              <div>
                <p className="font-display font-bold text-sm uppercase tracking-[0.16em] text-white">
                  {current.name}
                </p>
                <p className="text-xs font-mono text-white/50 mt-0.5">{current.role}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {testimonials.length > 1 && (
          <div className="flex items-center justify-center gap-4 mt-12">
            <button onClick={prev} aria-label="Previous" className="w-12 h-12 rounded-full ti-glass hover:bg-[#FF3B1F] hover:border-[#FF3B1F] flex items-center justify-center transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button onClick={next} aria-label="Next" className="w-12 h-12 rounded-full ti-glass hover:bg-[#FF3B1F] hover:border-[#FF3B1F] flex items-center justify-center transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
