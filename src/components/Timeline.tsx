'use client'
import React from 'react'
import { motion } from 'framer-motion'
import { Briefcase, GraduationCap } from 'lucide-react'
import { useContent } from '@/context/ContentContext'

export default function Timeline() {
  const { content } = useContent()
  const timeline = content.timeline || {}
  const items = timeline.items || []

  if (items.length === 0) return null

  return (
    <section className="relative w-full py-20 md:py-28 px-5 sm:px-8 z-10 border-t border-black/10 text-[#111111]">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14 md:mb-18"
        >
          <span className="inline-block text-xs font-mono uppercase tracking-[0.22em] text-[#111111]/55 mb-3">
            {timeline.tagline || 'Journey'}
          </span>
          <h2 className="font-display uppercase text-4xl sm:text-5xl md:text-6xl leading-[0.94]">
            {timeline.title || 'My Timeline'}
          </h2>
          <p className="text-[#111111]/60 text-sm sm:text-base max-w-xl mx-auto mt-3">
            {timeline.description || 'A chronological journey through my education and professional experience.'}
          </p>
        </motion.div>

        <div className="divide-y divide-black/12 border-y border-black/12">
          {items.map((item: any, index: number) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
              className="group grid md:grid-cols-12 gap-4 py-7 sm:py-9 px-3 sm:px-5 hover:bg-[#D2FF00]/25 transition-colors rounded-xl"
            >
              <div className="md:col-span-3 flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-[#141812] text-[#D2FF00] text-xs font-mono font-bold">
                  {item.year}
                </span>
                {item.type === 'education' ? (
                  <GraduationCap className="w-4 h-4 text-[#111111]/60" />
                ) : (
                  <Briefcase className="w-4 h-4 text-[#111111]/60" />
                )}
              </div>
              <div className="md:col-span-4">
                <h3 className="font-bold text-lg sm:text-xl text-[#111111]">
                  {item.title}
                </h3>
                <p className="font-editorial text-lg text-[#111111]/70">
                  {item.subtitle}
                </p>
              </div>
              <div className="md:col-span-5 text-sm text-[#111111]/68 leading-relaxed">
                {item.description}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
