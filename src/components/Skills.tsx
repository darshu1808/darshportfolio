'use client'
import React from 'react'

const pillars = [
  { code: 'I', title: 'Brand Strategy', items: ['Market Positioning', 'Brand Architecture', 'Launch Playbooks', 'Cultural Relevance'] },
  { code: 'II', title: 'Performance & Growth', items: ['Meta Ads Manager', 'Full-Funnel CAC / ROAS', 'Hyper-Local Demand', 'Conversion Testing'] },
  { code: 'III', title: 'Content & Production', items: ['Short-Form Reels', 'Video Direction', 'Editorial Calendars', 'Copywriting'] },
  { code: 'IV', title: 'Modern Operations', items: ['Creator Networks', 'AI-Assisted Workflows', 'Insight Mining', 'Performance Reporting'] },
]

export default function Skills() {
  return (
    <section
      id="pillars"
      className="relative w-full py-24 md:py-32 px-5 sm:px-8 lg:px-14 z-10 bg-[#F5F5F0] text-[#111112] border-t border-[#111112]/12"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-14 border-b border-[#111112]/12 text-[11px] font-bold uppercase tracking-[0.18em] text-[#555550]">
          <span>04 — Disciplines</span>
          <span>Four Strategic Pillars</span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {pillars.map((pillar) => (
            <div key={pillar.code} className="border-t-2 border-[#141812] pt-5 space-y-5">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-display font-bold uppercase text-xl sm:text-2xl text-[#141812] leading-tight tracking-[-0.025em]">
                  {pillar.title}
                </h3>
                <span className="inline-block px-2 py-0.5 rounded bg-[#D2FF00] text-[#111112] font-bold text-xs">
                  {pillar.code}
                </span>
              </div>
              <ul className="space-y-2.5 text-sm font-medium text-[#555550]">
                {pillar.items.map((item) => (
                  <li key={item} className="flex items-center gap-2">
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
