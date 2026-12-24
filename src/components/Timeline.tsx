'use client'
import React from 'react'
import { useContent } from '@/context/ContentContext'

export default function Timeline() {
  const { content } = useContent()
  const items = content.timeline?.items || []

  if (items.length === 0) return null

  return (
    <section className="relative w-full py-24 md:py-32 px-5 sm:px-8 lg:px-14 z-10 bg-[#FAF8F4] text-[#1A1816] border-t border-[#1A1816]/12">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-12 border-b border-[#1A1816]/12 text-xs text-[#1A1816]/55">
          <span>Experience</span>
          <span>Background &amp; Education</span>
        </div>

        <div className="divide-y divide-[#1A1816]/12 border-b border-[#1A1816]/12">
          {items.map((item: any, index: number) => (
            <div key={index} className="grid md:grid-cols-12 gap-4 py-8 px-2 sm:px-4 hover:bg-[#EFEBE3]/60 transition-colors rounded-xl">
              <div className="md:col-span-2 text-sm font-medium text-[#B84A2D]">
                {item.year}
              </div>
              <div className="md:col-span-4">
                <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#1A1816]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#1A1816]/55 mt-1">{item.subtitle}</p>
              </div>
              <div className="md:col-span-6 text-sm sm:text-base text-[#1A1816]/72 leading-relaxed">
                {item.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
