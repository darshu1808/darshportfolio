'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Send, X } from 'lucide-react'
import { useContent } from '@/context/ContentContext'
import { MagneticWrap } from './MotionPrimitives'

interface ContactProps {
  id?: string
}

// Exact Lando Norris Notched Dark Footer inside Full-Bleed #D2FF00 Neon Lime Frame
export default function Contact({ id }: ContactProps) {
  const { content } = useContent()
  const [modalOpen, setModalOpen] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const siteName = content.settings?.siteName || 'Darsh Pandav'
  const contactEmail = content.settings?.email || 'darshanpandav2@gmail.com'
  const brands = (content.brands?.items || []).filter((b: any) => b?.name)
  const socials = content.contact?.socials || []

  const footerHeadline = content.contact?.footerHeadline || {
    line1: 'ALWAYS',
    line2: 'SCALING',
    line3: 'BRANDS',
  }
  const portraitSrc = content.about?.profileImage || '/darsh-portrait.png'

  const pages = [
    { label: 'HOME', href: '/' },
    { label: 'ABOUT', href: '/#about' },
    { label: 'CASE STUDY', href: '/#work' },
    { label: 'PROJECTS', href: '/projects' },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Business Enquiry from ${name}`)
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nProject Details:\n${message}`)
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`
    setModalOpen(false)
    setName('')
    setEmail('')
    setMessage('')
  }

  return (
    <footer
      id={id}
      className="relative w-full bg-[#D2FF00] text-[#111112] pt-8 sm:pt-12 px-3 sm:px-6 pb-4 overflow-hidden z-10"
    >
      {/* Top-Center Sculpted Notch Hump merging into the dark card (mirrors Lando screenshot 1) */}
      <div className="relative max-w-[1440px] mx-auto">
        <div
          aria-hidden="true"
          className="hidden sm:flex justify-center relative z-10 -mb-[1px]"
        >
          <svg
            width="280"
            height="36"
            viewBox="0 0 280 36"
            fill="none"
            className="text-[#1D201B]"
          >
            <path
              d="M0 36C40 36 58 0 100 0H180C222 0 240 36 280 36H0Z"
              fill="currentColor"
            />
          </svg>
        </div>

        {/* Main Rounded Dark Olive-Charcoal Container */}
        <div className="relative bg-[#1D201B] topo-dark text-[#F5F5F0] rounded-[28px] sm:rounded-[38px] pt-12 sm:pt-16 pb-0 overflow-hidden shadow-[0_30px_70px_rgba(20,24,18,0.28)]">
          {/* Signature + Giant Headline + Left/Right Columns + Portrait */}
          <div className="relative px-6 sm:px-12 lg:px-16 z-10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-4 items-center">
              {/* Left Column: PAGES */}
              <div className="md:col-span-3 flex flex-col items-center md:items-start gap-1 order-2 md:order-1">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/45 mb-2">
                  Pages
                </span>
                {pages.map((p) => (
                  <Link
                    key={p.label}
                    href={p.href}
                    className="font-display font-semibold uppercase text-lg sm:text-xl leading-[1.2] tracking-[0.01em] text-white hover:text-[#D2FF00] transition-colors"
                  >
                    {p.label}
                  </Link>
                ))}
                <Link
                  href="/admin"
                  className="font-display font-semibold uppercase text-base leading-none text-[#D2FF00] hover:underline underline-offset-4 mt-3"
                >
                  Admin
                </Link>
              </div>

              {/* Center Column: Lime Signature + Stacked Display + Centered Portrait */}
              <div className="md:col-span-6 flex flex-col items-center text-center order-1 md:order-2 relative">
                <p className="font-signature text-4xl sm:text-5xl text-[#D2FF00] leading-none -rotate-3 mb-2 z-20">
                  {siteName}
                </p>

                <h2 className="font-display font-bold uppercase text-[clamp(2.2rem,4.8vw,3.9rem)] leading-[0.93] tracking-[-0.035em] text-white select-none z-10">
                  {footerHeadline.line1 || 'ALWAYS'}
                  <br />
                  <span className="text-[#D2FF00]">{footerHeadline.line2 || 'SCALING'}</span>
                  <br />
                  {footerHeadline.line3 || 'BRANDS'}
                </h2>

                {/* Centered Portrait cleanly below headline so every letter stays crisp */}
                <div className="relative mt-5 sm:mt-6 w-36 h-36 sm:w-48 sm:h-48 rounded-full overflow-hidden border-[4px] border-[#D2FF00] bg-[#141812] shadow-[0_20px_50px_rgba(0,0,0,0.45)] z-20">
                  <img
                    src={portraitSrc}
                    alt={siteName}
                    className="w-full h-full object-cover object-top scale-105"
                  />
                </div>
              </div>

              {/* Right Column: FOLLOW ON */}
              <div className="md:col-span-3 flex flex-col items-center md:items-end gap-1 order-3">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/45 mb-2">
                  Follow On
                </span>
                {socials.map((s: any, i: number) => (
                  <a
                    key={i}
                    href={s.url || '#'}
                    target={s.url?.startsWith('http') ? '_blank' : '_self'}
                    rel={s.url?.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="font-display font-semibold uppercase text-lg sm:text-xl leading-[1.2] tracking-[0.01em] text-white hover:text-[#D2FF00] transition-colors"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Horizontal Partner Brand Chips (crisp white chips so opaque JPEGs never turn grey) */}
            {brands.length > 0 && (
              <div className="mt-10 pb-10 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
                {brands.map((brand: any, i: number) => (
                  <a
                    key={brand.id || i}
                    href={brand.website || '#'}
                    target={brand.website ? '_blank' : '_self'}
                    rel={brand.website ? 'noopener noreferrer' : undefined}
                    className="flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white p-1.5 hover:bg-[#D2FF00] transition-all hover:-translate-y-0.5 shadow-sm"
                    title={brand.name}
                  >
                    {brand.logo ? (
                      <img
                        src={brand.logo}
                        alt={brand.name}
                        className="w-full h-full object-contain rounded-md"
                      />
                    ) : (
                      <span className="font-display text-[10px] font-bold text-[#111112] uppercase">
                        {brand.name.slice(0, 3)}
                      </span>
                    )}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Bottom-Center BUSINESS ENQUIRIES Cutout Notch */}
          <div className="relative flex justify-center pt-2">
            <div className="relative bg-[#D2FF00] px-7 sm:px-10 pt-4 pb-3 rounded-t-3xl flex flex-col items-center">
              <MagneticWrap>
                <button
                  onClick={() => setModalOpen(true)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#141812] hover:bg-black text-[#D2FF00] px-6 py-3 text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.1em] shadow-md"
                >
                  <span>Business Enquiries</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </button>
              </MagneticWrap>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Neon Lime Legal & Copyright Strip */}
      <div className="max-w-[1440px] mx-auto pt-4 pb-1 px-2 pr-16 sm:pr-20 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[#111112]">
        <div className="flex items-center gap-5">
          <Link href="/projects" className="hover:underline underline-offset-4">
            Projects
          </Link>
          <Link href="/admin" className="hover:underline underline-offset-4">
            Admin
          </Link>
          <a
            href={`mailto:${contactEmail}`}
            className="hidden md:inline hover:underline underline-offset-4 normal-case font-semibold tracking-normal"
          >
            {contactEmail}
          </a>
        </div>
        <span>© {new Date().getFullYear()} {siteName}. All rights reserved.</span>
      </div>

      {/* Business Enquiry Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-[95] bg-[#141812]/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl bg-[#F5F5F0] text-[#111112] p-7 sm:p-9 shadow-2xl border-2 border-[#D2FF00]"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#555550]">
                    Business Enquiries
                  </p>
                  <h3 className="font-display font-bold uppercase text-3xl sm:text-4xl text-[#141812] leading-none tracking-[-0.03em] mt-1">
                    Let&apos;s Talk Growth
                  </h3>
                </div>
                <button
                  onClick={() => setModalOpen(false)}
                  aria-label="Close"
                  className="w-10 h-10 rounded-lg border border-[#111112]/20 hover:bg-[#141812] hover:text-[#D2FF00] flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#111112]/15 text-[#111112] placeholder:text-black/40 text-sm focus:border-[#141812] focus:outline-none"
                  />
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#111112]/15 text-[#111112] placeholder:text-black/40 text-sm focus:border-[#141812] focus:outline-none"
                  />
                </div>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your brand and goals..."
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#111112]/15 text-[#111112] placeholder:text-black/40 text-sm focus:border-[#141812] focus:outline-none resize-none"
                />
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#D2FF00] hover:bg-[#C4EE00] text-[#111112] font-extrabold uppercase tracking-[0.08em] text-xs flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Send Message</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  )
}
