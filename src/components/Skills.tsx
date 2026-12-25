'use client'
import React from 'react'
import { useContent } from '@/context/ContentContext'

export default function Skills() {
  const { content } = useContent()
  const pillars = content.pillars?.items || []
  const sectionLabel = content.pillars?.sectionLabel || '04 — Disciplines'
  const sectionRight = content.pillars?.sectionRight || 'Four Strategic Pillars'

  if (pillars.length === 0) return null

  return (
    <section
      id="pillars"
      className="relative w-full py-24 md:py-32 px-5 sm:px-8 lg:px-14 z-10 bg-[#F5F5F0] text-[#111112] border-t border-[#111112]/12"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-14 border-b border-[#111112]/12 text-[11px] font-bold uppercase tracking-[0.18em] text-[#555550]">
          <span>{sectionLabel}</span>
          <span>{sectionRight}</span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {pillars.map((pillar: any, idx: number) => (
            <div key={pillar.code || idx} className="border-t-2 border-[#141812] pt-5 space-y-5">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-display font-bold uppercase text-xl sm:text-2xl text-[#141812] leading-tight tracking-[-0.025em]">
                  {pillar.title}
                </h3>
                <span className="inline-block px-2 py-0.5 rounded bg-[#D2FF00] text-[#111112] font-bold text-xs">
                  {pillar.code || String(idx + 1).padStart(2, '0')}
                </span>
              </div>
              <ul className="space-y-2.5 text-sm font-medium text-[#555550]">
                {(pillar.items || []).map((item: string, i: number) => (
                  <li key={`${item}-${i}`} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#141812]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
