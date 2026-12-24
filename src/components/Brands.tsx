'use client'
import React from 'react'
import { useContent } from '@/context/ContentContext'

export default function Brands() {
  const { content } = useContent()
  const brands = (content.brands?.items || []).filter((b: any) => b?.name)

  if (brands.length === 0) return null

  const loop = [...brands, ...brands, ...brands, ...brands]

  return (
    <section className="relative w-full py-4 sm:py-5 z-10 overflow-hidden bg-[#D2FF00] text-[#111112] border-y border-[#141812]/15">
      <div className="animate-marquee-slow items-center">
        {loop.map((brand: any, i: number) => (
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
    </section>
  )
}
