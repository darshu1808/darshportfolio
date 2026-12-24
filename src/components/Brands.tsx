'use client'
import React from 'react'
import { useContent } from '@/context/ContentContext'

export default function Brands() {
  const { content } = useContent()
  const brands = (content.brands?.items || []).filter((b: any) => b?.name)

  if (brands.length === 0) return null

  const loop = [...brands, ...brands, ...brands, ...brands]

  return (
    <section className="relative w-full py-12 md:py-16 z-10 overflow-hidden bg-[#D2FF00] text-[#111111] border-y border-black/10">
      <div className="animate-marquee-slow items-center">
        {loop.map((brand: any, i: number) => (
          <a
            key={`${brand.id || i}-${i}`}
            href={brand.website || '#'}
            target={brand.website ? '_blank' : '_self'}
            rel={brand.website ? 'noopener noreferrer' : undefined}
            className="flex items-center gap-4 px-8 sm:px-12 opacity-85 hover:opacity-100 transition-opacity whitespace-nowrap"
          >
            {brand.logo ? (
              <img
                src={brand.logo}
                alt={brand.name}
                className="h-8 sm:h-10 w-auto object-contain grayscale contrast-125"
              />
            ) : null}
            <span className="font-display uppercase text-2xl sm:text-3xl md:text-4xl tracking-tight">
              {brand.name}
            </span>
            <span className="text-xl opacity-45">✦</span>
          </a>
        ))}
      </div>
    </section>
  )
}
