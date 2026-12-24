'use client'
import React from 'react'
import { useContent } from '@/context/ContentContext'

export default function Timeline() {
  const { content } = useContent()
  const items = content.timeline?.items || []

  if (items.length === 0) return null

  return (
    <section className="relative w-full py-24 md:py-32 px-5 sm:px-8 lg:px-14 z-10 text-[#F2F0EB]">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-12 border-b border-white/12 text-[11px] font-mono uppercase tracking-[0.22em] text-[#E8E4DC]/50">
          <span>06 / Track Record</span>
          <span>Experience &amp; Education</span>
        </div>

        <div className="divide-y divide-white/12 border-b border-white/12">
          {items.map((item: any, index: number) => (
            <div
              key={index}
              className="group grid md:grid-cols-12 gap-4 py-8 px-2 sm:px-5 hover:bg-white/[0.04] transition-colors rounded-xl"
            >
              <div className="md:col-span-2 font-mono text-sm font-bold text-[#FF3B1F]">
                {item.year}
              </div>
              <div className="md:col-span-4">
                <h3 className="font-display font-bold uppercase text-xl sm:text-2xl tracking-tight text-white group-hover:text-[#FF3B1F] transition-colors">
                  {item.title}
                </h3>
                <p className="font-mono text-xs uppercase tracking-wider text-white/50 mt-1">
                  {item.subtitle}
                </p>
              </div>
              <div className="md:col-span-6 text-sm sm:text-base text-[#E8E4DC]/68 leading-relaxed">
                {item.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
