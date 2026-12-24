'use client'
import React from 'react'
import { useContent } from '@/context/ContentContext'

export default function Timeline() {
  const { content } = useContent()
  const items = content.timeline?.items || []

  if (items.length === 0) return null

  return (
    <section className="relative w-full py-24 md:py-32 px-5 sm:px-8 lg:px-14 z-10 text-[#111111] border-t border-black/15">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-12 border-b border-black/15 text-[11px] font-mono uppercase tracking-[0.22em] text-[#111111]/60">
          <span>06 / Track Record</span>
          <span>Selected Experience &amp; Education</span>
        </div>

        <div className="divide-y divide-black/15 border-b border-black/15">
          {items.map((item: any, index: number) => (
            <div
              key={index}
              className="group grid md:grid-cols-12 gap-4 py-8 px-2 sm:px-4 hover:bg-[#D2FF00] transition-colors duration-300"
            >
              <div className="md:col-span-2 font-mono text-sm font-bold text-[#111111]/70 group-hover:text-[#111111]">
                {item.year}
              </div>
              <div className="md:col-span-4">
                <h3 className="font-display uppercase text-2xl sm:text-3xl tracking-tight leading-none text-[#111111]">
                  {item.title}
                </h3>
                <p className="font-editorial text-xl text-[#111111]/70 mt-1">
                  {item.subtitle}
                </p>
              </div>
              <div className="md:col-span-6 text-sm sm:text-base text-[#111111]/72 group-hover:text-[#111111] leading-relaxed">
                {item.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
