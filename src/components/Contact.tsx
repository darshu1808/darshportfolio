'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Send, X } from 'lucide-react'
import { useContent } from '@/context/ContentContext'

interface ContactProps {
  id?: string
}

export default function Contact({ id }: ContactProps) {
  const { content } = useContent()
  const [modalOpen, setModalOpen] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const siteName = content.settings?.siteName || 'Darsh Pandav'
  const contactEmail = content.settings?.email || 'darsh@example.com'
  const brands = (content.brands?.items || []).filter((b: any) => b?.name)
  const socials = content.contact?.socials || []

  const pages = [
    { label: 'HOME', href: '/' },
    { label: 'PROJECTS', href: '/projects' },
    { label: 'REELS', href: '#socials' },
    { label: 'SERVICES', href: '#services' },
    { label: 'ADMIN', href: '/admin' },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Brand Enquiry from ${name}`)
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nProject Details:\n${message}`)
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`
    setModalOpen(false)
    setName('')
    setEmail('')
    setMessage('')
  }

  return (
    <footer id={id} className="relative w-full bg-[#D2FF00] text-[#111111] pt-4 sm:pt-6 px-3 sm:px-5 pb-20 sm:pb-6 overflow-hidden">
      {/* Dark Notched / Curved Olive-Charcoal Container (Exact Lando Norris Screenshot Feel) */}
      <div className="relative max-w-[1440px] mx-auto topo-dark text-white rounded-[32px] sm:rounded-[48px] pt-14 sm:pt-20 pb-8 sm:pb-12 px-6 sm:px-12 overflow-hidden shadow-2xl">
        {/* Top subtle notch tab matching Lando's curved edge */}
        <div
          className="hidden md:block absolute top-0 left-1/2 -translate-x-1/2 w-56 h-7 bg-[#D2FF00] rounded-b-[28px]"
          aria-hidden="true"
        />

        {/* Handwritten / Editorial Signature Monogram above Headline */}
        <div className="text-center mb-3">
          <span className="font-editorial text-3xl sm:text-4xl text-[#D2FF00] tracking-wide">
            {siteName}
          </span>
        </div>

        {/* Main 3-Column Layout: Pages | Giant Headline + Portrait | Follow On */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-6 items-center relative z-10 my-4 sm:my-6">
          {/* Left Column: PAGES */}
          <div className="md:col-span-3 flex flex-col items-center md:items-start gap-1.5 order-2 md:order-1">
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-white/45 mb-2">
              Pages
            </span>
            {pages.map((p) => (
              <Link
                key={p.label}
                href={p.href}
                className="font-display uppercase text-2xl sm:text-3xl tracking-tight text-white hover:text-[#D2FF00] leading-[1.05]"
              >
                {p.label}
              </Link>
            ))}
          </div>

          {/* Center Column: Headline + Cutout Profile Portrait */}
          <div className="md:col-span-6 flex flex-col items-center text-center order-1 md:order-2">
            <h2 className="font-display uppercase text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] leading-[0.88] tracking-[-0.02em] text-white">
              ALWAYS
              <span className="block text-[#D2FF00]">SCALING</span>
              <span className="block">BRANDS</span>
            </h2>

            {content.about?.profileImage && (
              <div className="mt-6 w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden border-2 border-[#D2FF00]/60 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                <img
                  src={content.about.profileImage}
                  alt={siteName}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>

          {/* Right Column: FOLLOW ON */}
          <div className="md:col-span-3 flex flex-col items-center md:items-end gap-1.5 order-3">
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-white/45 mb-2">
              Follow On
            </span>
            {socials.map((s: any, i: number) => (
              <a
                key={i}
                href={s.url || '#'}
                target={s.url?.startsWith('http') ? '_blank' : '_self'}
                rel={s.url?.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="font-display uppercase text-2xl sm:text-3xl tracking-tight text-white hover:text-[#D2FF00] leading-[1.05]"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {/* Brand Partner Logo Strip inside Dark Container */}
        {brands.length > 0 && (
          <div className="mt-10 pt-8 border-t border-white/10">
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              {brands.map((brand: any, i: number) => (
                <a
                  key={brand.id || i}
                  href={brand.website || '#'}
                  target={brand.website ? '_blank' : '_self'}
                  rel={brand.website ? 'noopener noreferrer' : undefined}
                  className="group flex items-center gap-2.5 px-2.5 py-2 rounded-xl bg-white/95 hover:bg-[#D2FF00] transition-all hover:-translate-y-0.5 shadow-sm"
                  title={brand.name}
                >
                  {brand.logo ? (
                    <img
                      src={brand.logo}
                      alt={brand.name}
                      className="h-6 w-6 sm:h-7 sm:w-7 rounded-md object-contain"
                    />
                  ) : (
                    <span className="font-display uppercase text-sm tracking-wide text-[#111111] px-1">
                      {brand.name}
                    </span>
                  )}
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Signature Acid-Lime Bottom-Center CTA Pill */}
        <div className="mt-10 flex flex-col items-center gap-3">
          <button
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#D2FF00] hover:bg-white text-[#111111] text-xs sm:text-sm font-extrabold uppercase tracking-[0.14em] shadow-xl hover:scale-105 active:scale-95 transition-all"
          >
            <span>Business Enquiries</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
          <span className="text-[11px] font-mono text-white/45">
            {contactEmail} {content.settings?.phone ? `• ${content.settings.phone}` : ''}
          </span>
        </div>
      </div>

      {/* Bottom Lime Copyright Strip — extra right padding clears floating menu button */}
      <div className="max-w-[1440px] mx-auto pt-4 pl-2 pr-16 sm:pr-20 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#111111]/80">
        <div className="flex items-center gap-5">
          <Link href="/projects" className="hover:underline">Work</Link>
          <Link href="/admin" className="hover:underline">Admin</Link>
        </div>
        <span className="text-center sm:text-right">© {new Date().getFullYear()} {siteName}. All rights reserved.</span>
      </div>

      {/* Interactive Business Enquiry Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-[90] bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl topo-dark border border-white/15 text-white p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#D2FF00]">
                    Start a Campaign
                  </span>
                  <h3 className="font-display uppercase text-3xl sm:text-4xl mt-1">
                    Let&apos;s Talk
                  </h3>
                </div>
                <button
                  onClick={() => setModalOpen(false)}
                  aria-label="Close"
                  className="w-10 h-10 rounded-full border border-white/20 hover:bg-[#D2FF00] hover:text-[#111111] flex items-center justify-center"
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
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder:text-white/40 text-sm focus:border-[#D2FF00] focus:outline-none"
                  />
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder:text-white/40 text-sm focus:border-[#D2FF00] focus:outline-none"
                  />
                </div>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your brand & goals..."
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder:text-white/40 text-sm focus:border-[#D2FF00] focus:outline-none resize-none"
                />
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-[#D2FF00] hover:bg-white text-[#111111] font-extrabold text-xs uppercase tracking-[0.14em] flex items-center justify-center gap-2 transition-colors"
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
