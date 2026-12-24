'use client'
import React from 'react'
import { motion } from 'framer-motion'
import { Share2, PenTool, Target, Wand2, Bot, TrendingUp, ArrowUpRight } from 'lucide-react'
import { useContent } from '@/context/ContentContext'

const iconMap: Record<string, any> = {
  Share2,
  PenTool,
  Target,
  Wand2,
  Bot,
  TrendingUp,
}

const fallbackServices = [
  { icon: 'Share2', title: 'Social Media Management', desc: 'End-to-end community building and brand presence that converts followers into loyal customers.' },
  { icon: 'PenTool', title: 'Content Strategy', desc: 'Data-driven content pillars and editorial calendars that maximize engagement and reach.' },
  { icon: 'Target', title: 'Meta Ads', desc: 'Precision-targeted Facebook & Instagram campaigns designed for maximum ROAS.' },
  { icon: 'Wand2', title: 'Creative Direction', desc: 'Visual storytelling and brand aesthetics that align with premium market standards.' },
  { icon: 'Bot', title: 'AI Automation', desc: 'Cutting-edge AI workflows that scale your marketing output 10x faster.' },
  { icon: 'TrendingUp', title: 'Growth Strategy', desc: 'Comprehensive roadmaps for sustainable market dominance and brand scaling.' },
]

export default function Services() {
  const { content } = useContent()
  const items = content.services?.items?.length ? content.services.items : fallbackServices

  return (
    <section id="services" className="relative w-full py-20 md:py-28 lg:py-36 px-5 sm:px-8 z-10 text-[#111111]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <span className="inline-block text-xs font-mono uppercase tracking-[0.22em] text-[#111111]/55 mb-3">
              {content.services?.tagline || 'Services'}
            </span>
            <h2 className="font-display uppercase text-5xl sm:text-6xl lg:text-7xl leading-[0.9]">
              What I{' '}
              <span className="font-editorial lowercase font-normal text-5xl sm:text-6xl lg:text-7xl">
                actually do
              </span>
            </h2>
          </div>
          <p className="text-[#111111]/65 text-sm sm:text-base max-w-md">
            {content.services?.description || 'Comprehensive digital solutions designed to elevate your brand and drive measurable growth.'}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {items.map((service: any, index: number) => {
            const Icon = iconMap[service.icon] || TrendingUp
            const isDark = index % 2 === 1
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                className={`group relative p-7 sm:p-8 rounded-[28px] border flex flex-col justify-between min-h-[240px] transition-all duration-300 hover:-translate-y-1.5 ${
                  isDark
                    ? 'topo-dark text-white border-white/10 hover:border-[#D2FF00]/60'
                    : 'bg-white/75 text-[#111111] border-black/12 hover:bg-[#D2FF00] hover:border-[#D2FF00]'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                      isDark
                        ? 'bg-[#D2FF00] text-[#111111]'
                        : 'bg-[#141812] text-[#D2FF00]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span
                    className={`text-xs font-mono ${
                      isDark ? 'text-white/40' : 'text-black/40'
                    }`}
                  >
                    0{index + 1}
                  </span>
                </div>

                <div className="mt-8">
                  <h3 className="font-display uppercase text-2xl sm:text-3xl tracking-tight leading-tight mb-2">
                    {service.title}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed ${
                      isDark ? 'text-white/65' : 'text-black/70'
                    }`}
                  >
                    {service.desc}
                  </p>
                </div>

                <div className="mt-5 flex justify-end">
                  <ArrowUpRight
                    className={`w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                      isDark ? 'text-[#D2FF00]' : 'text-[#111111]'
                    }`}
                  />
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
