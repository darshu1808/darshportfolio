'use client'
import React from 'react'
import { useContent } from '@/context/ContentContext'

export default function Brands() {
  const { content } = useContent()
  const brands = (content.brands?.items || []).filter((b: any) => b?.name)

  if (brands.length === 0) return null

  const loop = [...brands, ...brands, ...brands, ...brands]

  return (
    <section className="relative w-full py-7 md:py-9 z-10 overflow-hidden bg-[#FF3B1F] text-white border-y border-white/15">
      <div className="animate-marquee-slow items-center">
        {loop.map((brand: any, i: number) => (
          <a
            key={`${brand.id || i}-${i}`}
            href={brand.website || '#'}
            target={brand.website ? '_blank' : '_self'}
            rel={brand.website ? 'noopener noreferrer' : undefined}
            className="flex items-center gap-4 px-8 sm:px-12 opacity-90 hover:opacity-100 transition-opacity whitespace-nowrap"
          >
            <span className="font-display font-bold uppercase text-xl sm:text-2xl md:text-3xl tracking-tight">
              {brand.name}
            </span>
            <span className="font-mono text-xs opacity-60">/</span>
          </a>
        ))}
      </div>
    </section>
  )
}
