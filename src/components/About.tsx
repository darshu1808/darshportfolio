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
    setTilt({
      rx: (0.5 - py) * 14,
      ry: (px - 0.5) * 14,
      gx: px * 100,
      gy: py * 100,
    })
  }

  const resetTilt = () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 })

  const copyEmail = () => {
    navigator.clipboard?.writeText(email).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  const executiveKpis = [
    { value: '450%', label: 'Peak Monthly Sales Lift', note: 'House of Falafel' },
    { value: '₹32L+', label: 'Single-Month Flagship Rev', note: 'Multi-Outlet Scale' },
    { value: '12M+', label: 'Campaign Audience Reach', note: 'Organic + Paid' },
    { value: '100+', label: 'Creators Orchestrated', note: 'Launch Activation' },
  ]

  return (
    <section id="about" className="relative w-full py-24 md:py-36 px-5 sm:px-8 lg:px-14 z-10 text-[#111111]">
      <div className="max-w-[1440px] mx-auto">
        {/* Top editorial divider row */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-12 md:mb-16 border-b border-black/15 text-[11px] font-mono uppercase tracking-[0.22em] text-[#111111]/60">
          <span>01 / Executive Profile</span>
          <span>Brand Strategy &amp; AI Growth</span>
          <span>{content.settings?.location || 'Surat, India'}</span>
        </div>

        {/* Asymmetric Manifesto Split */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Monumental Statement + Hairline Ledger */}
          <div className="lg:col-span-7 space-y-10">
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl sm:text-5xl md:text-6xl xl:text-[4.4rem] font-normal tracking-[-0.035em] leading-[1.02] text-[#111111]"
            >
              I turn cultural attention into{' '}
              <span className="font-editorial text-[1.12em] font-normal">
                measurable market share
              </span>{' '}
              — uniting creative taste, paid performance &amp; AI velocity.
            </motion.h2>

            <div className="max-w-xl space-y-4 text-sm sm:text-base text-[#111111]/72 leading-relaxed whitespace-pre-line border-l-2 border-[#D2FF00] pl-5">
              {content.about?.description}
            </div>

            {/* Direct Executive Actions (zero friction for recruiters/CMOs) */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#141812] hover:bg-[#D2FF00] text-white hover:text-[#111111] text-xs font-bold uppercase tracking-[0.16em]"
              >
                <span>Read Flagship Dossier</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <button
                onClick={copyEmail}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-black/20 hover:border-[#111111] text-[#111111] text-xs font-mono uppercase tracking-wider"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Email Copied' : email}</span>
              </button>
            </div>
          </div>

          {/* Right: Interactive 3D Tilting Portrait Monolith */}
          <div className="lg:col-span-5 scene-3d flex justify-center lg:justify-end">
            <div
              onMouseMove={handleMove}
              onMouseLeave={resetTilt}
              style={{
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                ['--gx' as any]: `${tilt.gx}%`,
                ['--gy' as any]: `${tilt.gy}%`,
              }}
              className="cube-3d relative w-full max-w-sm aspect-[4/5] rounded-[28px] overflow-hidden bg-[#141812] shadow-[0_40px_90px_rgba(17,17,17,0.22)] cursor-pointer select-none"
            >
              {content.about?.profileImage ? (
                <img
                  src={content.about.profileImage}
                  alt={siteName}
                  className="w-full h-full object-cover scale-[1.03]"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center font-display text-7xl text-[#D2FF00]">
                  DP
                </div>
              )}

              {/* Live Mouse-Tracked Specular Glare */}
              <div className="glare-overlay absolute inset-0 pointer-events-none transition-opacity duration-300" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent pointer-events-none" />

              {/* Floating Depth Meta */}
              <div
                style={{ transform: 'translateZ(36px)' }}
                className="absolute top-5 left-5 right-5 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-white/80"
              >
                <span className="px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15">
                  3D Monolith
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#D2FF00] text-[#111111] font-bold">
                  Open to Lead
                </span>
              </div>

              <div
                style={{ transform: 'translateZ(42px)' }}
                className="absolute bottom-6 left-6 right-6 text-white"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#D2FF00] mb-1">
                  Brand Manager &amp; Strategist
                </p>
                <p className="font-display uppercase text-3xl sm:text-4xl leading-none tracking-tight">
                  {siteName}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Naked Hairline Executive KPI Ledger (BMW / Apple Annual Report Style) */}
        <div className="mt-20 md:mt-24 pt-10 border-t border-black/15 grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {executiveKpis.map((kpi, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="group space-y-2 border-t-2 border-transparent hover:border-[#D2FF00] pt-4 transition-colors"
            >
              <div className="font-display text-5xl sm:text-6xl xl:text-7xl tracking-tight leading-none text-[#111111]">
                {kpi.value}
              </div>
              <div className="text-xs sm:text-sm font-semibold text-[#111111]/85">
                {kpi.label}
              </div>
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#111111]/45">
                {kpi.note}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
