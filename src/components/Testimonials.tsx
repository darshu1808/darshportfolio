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
    <section className="relative w-full py-24 md:py-36 px-5 sm:px-8 lg:px-14 z-10 bg-[#FAF8F4] text-[#1A1816] border-t border-[#1A1816]/12">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between pb-5 mb-14 border-b border-[#1A1816]/12 text-xs text-[#1A1816]/55">
          <span>Client Notes</span>
          <span>{String(idx + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}</span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="text-center space-y-10"
          >
            <blockquote className="font-display italic text-3xl sm:text-5xl md:text-[3.4rem] leading-[1.15] text-[#1A1816]">
              &ldquo;{current.text}&rdquo;
            </blockquote>

            <div className="flex flex-col items-center gap-3">
              <div className="w-14 h-14 rounded-full bg-[#1E3F2E] text-[#FAF8F4] overflow-hidden flex items-center justify-center font-display text-2xl">
                {current.profileImage ? (
                  <img src={current.profileImage} alt={current.name} className="w-full h-full object-cover" />
                ) : (
                  current.name?.charAt(0)
                )}
              </div>
              <div>
                <p className="font-semibold text-sm text-[#1A1816]">{current.name}</p>
                <p className="text-xs text-[#1A1816]/55 mt-0.5">{current.role}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {testimonials.length > 1 && (
          <div className="flex items-center justify-center gap-4 mt-12">
            <button onClick={prev} aria-label="Previous" className="w-11 h-11 rounded-full border border-[#1A1816]/20 hover:bg-[#1E3F2E] hover:text-[#FAF8F4] hover:border-[#1E3F2E] flex items-center justify-center transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button onClick={next} aria-label="Next" className="w-11 h-11 rounded-full border border-[#1A1816]/20 hover:bg-[#1E3F2E] hover:text-[#FAF8F4] hover:border-[#1E3F2E] flex items-center justify-center transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
