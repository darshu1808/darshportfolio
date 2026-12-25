'use client'
import React from 'react'
import { useContent } from '@/context/ContentContext'

// Non-destructive copy polish so timeline always renders executive-grade English
function polishCopy(text: string): string {
  if (!text) return ''
  return text
    .replace(/\bBeginning IT in Diploma\b/gi, 'Started Diploma in IT')
    .replace(/\bCompeted IT in Diploma\b/gi, 'Completed Diploma in IT')
    .replace(/\bAd manger\b/gi, 'Ad Manager')
    .replace(/\bBrand Manger\b/gi, 'Brand Manager')
    .replace(/\bDigital Marketing Intern executive\b/gi, 'Digital Marketing Executive')
    .replace(/\bHandel\b/gi, 'Handled')
    .replace(/\bdelivered satisfying result\b/gi, 'delivered measurable results')
    .replace(/\bin different niches\b/gi, 'across multiple industries')
    .replace(/\bLearn about\b/gi, 'Executed')
    .replace(/\bgain 1\.5 years of experience\b/gi, 'gained 1.5+ years of experience')
    .replace(/\btwo brother company\b/gi, 'two sister companies')
    .trim()
}

export default function Timeline() {
  const { content } = useContent()
  const items = content.timeline?.items || []

  if (items.length === 0) return null

  return (
    <section className="relative w-full py-24 md:py-32 px-5 sm:px-8 lg:px-14 z-10 bg-[#F5F5F0] text-[#111112] border-t border-[#111112]/12">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-12 border-b border-[#111112]/12 text-[11px] font-bold uppercase tracking-[0.18em] text-[#555550]">
          <span>{content.timeline?.sectionLabel || '06 — Track Record'}</span>
          <span>{content.timeline?.sectionRight || 'Career & Education'}</span>
        </div>

        <div className="divide-y divide-[#111112]/12 border-b border-[#111112]/12">
          {items.map((item: any, index: number) => (
            <div
              key={index}
              className="group grid md:grid-cols-12 gap-4 py-7 px-3 sm:px-5 hover:bg-[#D2FF00] transition-colors duration-200 rounded-xl"
            >
              <div className="md:col-span-2 font-display font-bold text-xl sm:text-2xl text-[#141812] tracking-[-0.02em] tabular-nums">
                {item.year}
              </div>
              <div className="md:col-span-4">
                <h3 className="font-display font-bold uppercase text-lg sm:text-xl text-[#141812] leading-tight tracking-[-0.02em]">
                  {polishCopy(item.title)}
                </h3>
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#555550] group-hover:text-[#111112]/75 mt-1">
                  {polishCopy(item.subtitle)}
                </p>
              </div>
              <div className="md:col-span-6 text-sm sm:text-base text-[#555550] group-hover:text-[#111112] leading-relaxed">
                {polishCopy(item.description)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
