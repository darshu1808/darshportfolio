'use client'
import React from 'react'
import { motion } from 'framer-motion'
import { useContent } from '@/context/ContentContext'

export default function Skills() {
  const { content } = useContent()
  const skills = content.skills?.items || []

  if (skills.length === 0) return null

  return (
    <section className="relative w-full py-20 md:py-28 px-5 sm:px-8 z-10 text-[#111111] border-t border-black/10">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-block text-xs font-mono uppercase tracking-[0.22em] text-[#111111]/55 mb-3">
            {content.skills?.tagline || 'Expertise'}
          </span>
          <h2 className="font-display uppercase text-5xl sm:text-6xl leading-[0.92]">
            Skills &amp; <span className="font-editorial lowercase font-normal">stack</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-x-14 gap-y-7">
          {skills.map((skill: any, index: number) => (
            <div key={index}>
              <div className="flex justify-between items-baseline mb-2">
                <span className="font-display uppercase text-xl tracking-tight text-[#111111]">
                  {skill.name}
                </span>
                <span className="font-mono text-xs font-bold text-[#111111]/70">
                  {skill.value}%
                </span>
              </div>
              <div className="h-2.5 bg-black/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.value}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: index * 0.06, ease: 'easeOut' }}
                  className="h-full rounded-full bg-[#141812] relative"
                >
                  <span className="absolute right-0 top-0 bottom-0 w-3 bg-[#D2FF00] rounded-full" />
                </motion.div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
