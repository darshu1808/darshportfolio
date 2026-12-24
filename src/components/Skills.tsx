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
    <section id="pillars" className="relative w-full py-24 md:py-32 px-5 sm:px-8 lg:px-14 z-10 bg-[#FAF8F4] text-[#1A1816] border-t border-[#1A1816]/12">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-14 border-b border-[#1A1816]/12 text-xs text-[#1A1816]/55">
          <span>Disciplines</span>
          <span>Four Strategic Pillars</span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {pillars.map((pillar) => (
            <div key={pillar.code} className="border-t border-[#1A1816]/25 pt-5 space-y-5">
              <div className="flex items-baseline justify-between">
                <h3 className="font-display font-medium text-2xl sm:text-3xl text-[#1A1816]">
                  {pillar.title}
                </h3>
                <span className="font-display italic text-xl text-[#B84A2D]">{pillar.code}</span>
              </div>
              <ul className="space-y-2.5 text-sm text-[#1A1816]/72">
                {pillar.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
