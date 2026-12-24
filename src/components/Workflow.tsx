'use client'
import React from 'react'
import { motion } from 'framer-motion'
import { Lightbulb, FileText, Palette, Video, Rocket, BarChart3 } from 'lucide-react'
import { useContent } from '@/context/ContentContext'

const iconMap: Record<string, any> = {
  Lightbulb,
  FileText,
  Palette,
  Video,
  Rocket,
  BarChart3,
}

const fallbackSteps = [
  { icon: 'Lightbulb', label: 'Discovery', desc: 'Understanding your brand' },
  { icon: 'FileText', label: 'Strategy', desc: 'Creating the roadmap' },
  { icon: 'Palette', label: 'Creative', desc: 'Designing assets' },
  { icon: 'Video', label: 'Production', desc: 'Content creation' },
  { icon: 'Rocket', label: 'Launch', desc: 'Going live' },
  { icon: 'BarChart3', label: 'Optimize', desc: 'Scaling results' },
]

export default function Workflow() {
  const { content } = useContent()
  const steps = content.workflow?.steps?.length ? content.workflow.steps : fallbackSteps

  return (
    <section className="relative w-full py-20 md:py-28 px-5 sm:px-8 z-10 text-[#111111] border-t border-black/10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-block text-xs font-mono uppercase tracking-[0.22em] text-[#111111]/55 mb-3">
            {content.workflow?.tagline || 'Process'}
          </span>
          <h2 className="font-display uppercase text-5xl sm:text-6xl leading-[0.92]">
            How I <span className="font-editorial lowercase font-normal">work</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
          {steps.map((step: any, i: number) => {
            const Icon = iconMap[step.icon] || Rocket
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="group p-5 rounded-2xl bg-white/65 border border-black/10 hover:bg-[#141812] hover:text-white transition-all duration-300 flex flex-col justify-between min-h-[175px]"
              >
                <div className="flex items-center justify-between">
                  <span className="w-7 h-7 rounded-full bg-[#D2FF00] text-[#111111] text-xs font-mono font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                  <Icon className="w-5 h-5 opacity-55 group-hover:text-[#D2FF00] group-hover:opacity-100 transition-colors" />
                </div>
                <div className="mt-6">
                  <h3 className="font-display uppercase text-xl leading-tight mb-1">{step.label}</h3>
                  <p className="text-xs opacity-65">{step.desc}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
