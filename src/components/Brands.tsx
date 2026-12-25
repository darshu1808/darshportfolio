'use client'
import React from 'react'
import { useContent } from '@/context/ContentContext'

const capabilitiesStrip = [
  'BRAND STRATEGY',
  'MULTI-OUTLET SCALE',
  'META ADS & ROAS',
  'CREATOR LAUNCHES',
  'SHORT-FORM REELS',
  'CREATIVE DIRECTION',
  'AI AUTOMATION',
]

// Dual-band kinetic ticker: Partner Brands (lime) + Core Marketing Disciplines (charcoal)
export default function Brands() {
  const { content } = useContent()
  const brands = (content.brands?.items || []).filter((b: any) => b?.name)

  if (brands.length === 0) return null

  const brandLoop = [...brands, ...brands, ...brands, ...brands]
  const capLoop = [...capabilitiesStrip, ...capabilitiesStrip, ...capabilitiesStrip]

  return (
    <section className="relative w-full z-10 overflow-hidden">
      {/* Row 1: Neon Lime Brand Partners */}
      <div className="bg-[#D2FF00] text-[#111112] border-y border-[#141812]/15 py-3.5 sm:py-4 overflow-hidden">
        <div className="animate-marquee-slow items-center">
          {brandLoop.map((brand: any, i: number) => (
            <a
              key={`${brand.id || i}-${i}`}
              href={brand.website || '#'}
              target={brand.website ? '_blank' : '_self'}
              rel={brand.website ? 'noopener noreferrer' : undefined}
              className="flex items-center gap-6 px-7 sm:px-10 opacity-90 hover:opacity-100 transition-opacity whitespace-nowrap"
            >
              <span className="font-display font-bold uppercase text-lg sm:text-xl tracking-[0.04em] text-[#111112]">
                {brand.name}
              </span>
              <span className="w-2 h-2 rounded-full bg-[#111112]" />
            </a>
          ))}
        </div>
      </div>

      {/* Row 2: Subtle Reverse Charcoal Disciplines Ticker */}
      <div className="bg-[#141812] text-[#F5F5F0]/80 py-2.5 overflow-hidden border-b border-white/10">
        <div
          className="flex w-max items-center"
          style={{ animation: 'marqueeScroll 36s linear infinite reverse' }}
        >
          {capLoop.map((cap, i) => (
            <span
              key={i}
              className="flex items-center gap-5 px-6 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] whitespace-nowrap"
            >
              <span>{cap}</span>
              <span className="text-[#D2FF00]">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
