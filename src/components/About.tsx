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
    setTilt({ rx: (0.5 - py) * 14, ry: (px - 0.5) * 14, gx: px * 100, gy: py * 100 })
  }

  const copyEmail = () => {
    navigator.clipboard?.writeText(email).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  const executiveKpis = [
    { value: '450%', label: 'Monthly Sales Lift', note: 'House of Falafel' },
    { value: '₹32L+', label: 'Flagship Launch Month', note: 'Multi-Outlet Scale' },
    { value: '12M+', label: 'Campaign Reach', note: 'Organic + Paid' },
    { value: '100+', label: 'Creators Activated', note: 'Launch Ecosystem' },
  ]

  return (
    <section id="about" className="relative w-full py-24 md:py-36 px-5 sm:px-8 lg:px-14 z-10 text-[#F2F0EB]">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-14 border-b border-white/12 text-[11px] font-mono uppercase tracking-[0.22em] text-[#E8E4DC]/50">
          <span>01 / Executive Profile</span>
          <span className="text-[#FF3B1F]">Brand Strategy &amp; AI Growth</span>
          <span>{content.settings?.location || 'Surat, India'}</span>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7 space-y-10">
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display font-bold text-3xl sm:text-5xl xl:text-[3.85rem] tracking-[-0.03em] leading-[1.06] text-[#F2F0EB]"
            >
              I turn cultural attention into{' '}
              <span className="text-[#FF3B1F]">measurable market share</span>{' '}
              — uniting creative direction, paid performance &amp; AI speed.
            </motion.h2>

            <div className="max-w-xl text-sm sm:text-base text-[#E8E4DC]/70 leading-relaxed whitespace-pre-line border-l border-[#FF3B1F] pl-6">
              {content.about?.description}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#F2F0EB] hover:bg-[#FF3B1F] text-[#060709] hover:text-white text-xs font-mono font-bold uppercase tracking-[0.16em]"
              >
                <span>Open Case Dossier</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <button
                onClick={copyEmail}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full ti-glass hover:border-white/40 text-[#F2F0EB] text-xs font-mono uppercase tracking-wider"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#FF3B1F]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Email Copied' : email}</span>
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
              className="cube-3d relative w-full max-w-sm aspect-[4/5] rounded-[28px] overflow-hidden bg-[#0D0F14] border border-white/15 shadow-[0_40px_100px_rgba(0,0,0,0.7)] cursor-pointer select-none"
            >
              {content.about?.profileImage ? (
                <img
                  src={content.about.profileImage}
                  alt={siteName}
                  className="w-full h-full object-cover scale-[1.03]"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center font-display text-7xl text-[#FF3B1F]">
                  DP
                </div>
              )}

              <div className="glare-overlay absolute inset-0 pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-transparent pointer-events-none" />

              <div
                style={{ transform: 'translateZ(36px)' }}
                className="absolute top-5 left-5 right-5 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em]"
              >
                <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-white/80">
                  3D Portrait
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#FF3B1F] text-white font-bold">
                  Open to Lead
                </span>
              </div>

              <div style={{ transform: 'translateZ(42px)' }} className="absolute bottom-6 left-6 right-6 text-white">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF3B1F] mb-1">
                  Brand Manager &amp; Strategist
                </p>
                <p className="font-display font-bold uppercase text-2xl sm:text-3xl leading-none tracking-tight">
                  {siteName}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Naked Hairline KPI Ledger floating cleanly over 3D canvas */}
        <div className="mt-20 md:mt-24 pt-10 border-t border-white/12 grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {executiveKpis.map((kpi, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="group space-y-2 border-t border-white/20 hover:border-[#FF3B1F] pt-5 transition-colors"
            >
              <div className="font-display font-bold text-4xl sm:text-5xl xl:text-6xl tracking-tight leading-none text-chrome">
                {kpi.value}
              </div>
              <div className="text-xs sm:text-sm font-semibold text-[#F2F0EB]/90">
                {kpi.label}
              </div>
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#E8E4DC]/45">
                {kpi.note}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
