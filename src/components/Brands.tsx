'use client'
import React from 'react'
import { useContent } from '@/context/ContentContext'

export default function Brands() {
  const { content } = useContent()
  const brands = (content.brands?.items || []).filter((b: any) => b?.name)

  if (brands.length === 0) return null

  const loop = [...brands, ...brands, ...brands, ...brands]

  return (
    <section className="relative w-full py-6 md:py-8 z-10 overflow-hidden bg-[#1E3F2E] text-[#FAF8F4]">
      <div className="animate-marquee-slow items-center">
        {loop.map((brand: any, i: number) => (
          <a
            key={`${brand.id || i}-${i}`}
            href={brand.website || '#'}
            target={brand.website ? '_blank' : '_self'}
            rel={brand.website ? 'noopener noreferrer' : undefined}
            className="flex items-center gap-5 px-8 sm:px-12 opacity-85 hover:opacity-100 transition-opacity whitespace-nowrap"
          >
            <span className="font-display italic text-2xl sm:text-3xl font-medium tracking-wide">
              {brand.name}
            </span>
            <span className="text-[#FAF8F4]/35">•</span>
          </a>
        ))}
      </div>
    </section>
  )
}
