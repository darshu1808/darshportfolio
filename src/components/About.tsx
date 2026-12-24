'use client'
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import Link from 'next/link'
import { useContent } from '@/context/ContentContext'

export default function About() {
  const { content } = useContent()
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 })
  const [copied, setCopied] = useState(false)

  const email = content.settings?.email || 'darshanpandav2@gmail.com'
  const siteName = content.settings?.siteName || 'Darsh Pandav'

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    setTilt({ rx: (0.5 - py) * 10, ry: (px - 0.5) * 10, gx: px * 100, gy: py * 100 })
  }

  const copyEmail = () => {
    navigator.clipboard?.writeText(email).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  const impact = [
    { value: '450%', label: 'Monthly Sales Growth', note: 'House of Falafel' },
    { value: '₹32L+', label: 'Flagship Launch Month', note: 'Multi-Outlet Scale' },
    { value: '12M+', label: 'Campaign Reach', note: 'Organic & Paid' },
    { value: '100+', label: 'Creators Activated', note: 'Launch Events' },
  ]

  return (
    <section id="about" className="relative w-full py-24 md:py-36 px-5 sm:px-8 lg:px-14 z-10 text-[#1A1816]">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-14 border-b border-[#1A1816]/12 text-xs text-[#1A1816]/55">
          <span>Profile</span>
          <span>Brand Strategy &amp; Digital Growth</span>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          <div className="lg:col-span-7 space-y-8">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display font-medium text-4xl sm:text-5xl xl:text-[3.9rem] leading-[1.05] tracking-[-0.02em] text-[#1A1816]"
            >
              I turn cultural attention into{' '}
              <span className="italic text-[#1E3F2E]">lasting brand growth</span>{' '}
              — uniting clear strategy, storytelling, and performance marketing.
            </motion.h2>

            <div className="max-w-xl text-sm sm:text-base text-[#1A1816]/72 leading-relaxed whitespace-pre-line">
              {content.about?.description}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1E3F2E] hover:bg-[#B84A2D] text-[#FAF8F4] text-sm font-medium transition-colors"
              >
                <span>Read Case Study</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <button
                onClick={copyEmail}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#1A1816]/20 hover:border-[#1A1816] text-[#1A1816] text-sm transition-colors"
              >
                {copied ? <Check className="w-4 h-4 text-[#1E3F2E]" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copied' : email}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 scene-3d flex justify-center lg:justify-end">
            <div
              onMouseMove={handleMove}
              onMouseLeave={() => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 })}
              style={{
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                ['--gx' as any]: `${tilt.gx}%`,
                ['--gy' as any]: `${tilt.gy}%`,
              }}
              className="tilt-card relative w-full max-w-sm aspect-[4/5] rounded-2xl overflow-hidden bg-[#EFEBE3] shadow-[0_30px_70px_rgba(26,24,22,0.16)] cursor-pointer select-none"
            >
              {content.about?.profileImage ? (
                <img src={content.about.profileImage} alt={siteName} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center font-display text-6xl text-[#1E3F2E]">DP</div>
              )}
              <div className="glare-warm absolute inset-0 pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1816]/75 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-6 left-6 right-6 text-[#FAF8F4]">
                <p className="font-display italic text-2xl leading-tight">{siteName}</p>
                <p className="text-xs text-[#FAF8F4]/80 mt-0.5">{content.settings?.siteTitle || 'Brand Manager & Strategist'}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-10 border-t border-[#1A1816]/12 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {impact.map((kpi, i) => (
            <div key={i} className="space-y-1.5">
              <div className="font-display text-5xl sm:text-6xl font-medium text-[#1E3F2E] leading-none">
                {kpi.value}
              </div>
              <div className="text-sm font-medium text-[#1A1816]">{kpi.label}</div>
              <div className="text-xs text-[#1A1816]/50">{kpi.note}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
