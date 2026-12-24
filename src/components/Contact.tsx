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
    { label: 'DOSSIERS', href: '/projects' },
    { label: 'REELS', href: '#socials' },
    { label: 'MANDATE', href: '#services' },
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
    <footer id={id} className="relative w-full bg-[#FF3B1F] text-white pt-4 sm:pt-6 px-3 sm:px-5 pb-6 overflow-hidden z-10">
      <div className="relative max-w-[1440px] mx-auto bg-[#07080B] rounded-[32px] sm:rounded-[48px] pt-14 sm:pt-20 pb-8 sm:pb-12 px-6 sm:px-12 overflow-hidden shadow-2xl border border-white/10">
        <div className="hidden md:block absolute top-0 left-1/2 -translate-x-1/2 w-56 h-7 bg-[#FF3B1F] rounded-b-[28px]" aria-hidden="true" />

        <div className="text-center mb-3">
          <span className="font-mono text-xs uppercase tracking-[0.28em] text-[#FF3B1F]">
            {siteName} • 2026
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-6 items-center relative z-10 my-4 sm:my-6">
          <div className="md:col-span-3 flex flex-col items-center md:items-start gap-2 order-2 md:order-1">
            <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-white/40 mb-2">Index</span>
            {pages.map((p) => (
              <Link key={p.label} href={p.href} className="font-display font-bold uppercase text-2xl sm:text-3xl tracking-tight text-[#E8E4DC] hover:text-[#FF3B1F] leading-[1.08]">
                {p.label}
              </Link>
            ))}
          </div>

          <div className="md:col-span-6 flex flex-col items-center text-center order-1 md:order-2">
            <h2 className="font-display font-extrabold uppercase text-4xl sm:text-6xl lg:text-[4.6rem] leading-[0.88] tracking-[-0.04em] text-chrome">
              ALWAYS
              <span className="block text-[#FF3B1F]" style={{ WebkitTextFillColor: '#FF3B1F' }}>BUILDING</span>
              <span className="block">ICONS</span>
            </h2>

            {content.about?.profileImage && (
              <div className="mt-7 w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden border-2 border-[#FF3B1F]/70 shadow-[0_20px_50px_rgba(255,59,31,0.2)]">
                <img src={content.about.profileImage} alt={siteName} className="w-full h-full object-cover" />
              </div>
            )}
          </div>

          <div className="md:col-span-3 flex flex-col items-center md:items-end gap-2 order-3">
            <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-white/40 mb-2">Connect</span>
            {socials.map((s: any, i: number) => (
              <a
                key={i}
                href={s.url || '#'}
                target={s.url?.startsWith('http') ? '_blank' : '_self'}
                rel={s.url?.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="font-display font-bold uppercase text-2xl sm:text-3xl tracking-tight text-[#E8E4DC] hover:text-[#FF3B1F] leading-[1.08]"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {brands.length > 0 && (
          <div className="mt-10 pt-8 border-t border-white/10">
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              {brands.map((brand: any, i: number) => (
                <a
                  key={brand.id || i}
                  href={brand.website || '#'}
                  target={brand.website ? '_blank' : '_self'}
                  rel={brand.website ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-2 px-2.5 py-2 rounded-xl bg-white/95 hover:bg-[#FF3B1F] transition-all hover:-translate-y-0.5"
                  title={brand.name}
                >
                  {brand.logo ? (
                    <img src={brand.logo} alt={brand.name} className="h-6 w-6 sm:h-7 sm:w-7 rounded-md object-contain" />
                  ) : (
                    <span className="font-display font-bold uppercase text-xs text-[#060709] px-1">{brand.name}</span>
                  )}
                </a>
              ))}
            </div>
          </div>
        )}

        <div className="mt-10 flex flex-col items-center gap-3">
          <button
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-[#FF3B1F] hover:bg-white text-white hover:text-[#060709] text-xs font-mono font-bold uppercase tracking-[0.16em] shadow-[0_14px_40px_rgba(255,59,31,0.35)] hover:scale-105 transition-all"
          >
            <span>Business Enquiries</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
          <span className="text-[11px] font-mono text-white/45">
            {contactEmail} {content.settings?.phone ? `• ${content.settings.phone}` : ''}
          </span>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto pt-4 pl-2 pr-16 sm:pr-20 pb-16 lg:pb-0 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-white/90">
        <div className="flex items-center gap-5">
          <Link href="/projects" className="hover:underline">Dossiers</Link>
          <Link href="/admin" className="hover:underline">Admin</Link>
        </div>
        <span className="text-center sm:text-right">© {new Date().getFullYear()} {siteName}. All rights reserved.</span>
      </div>

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-[90] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl bg-[#0D0F14] border border-white/15 text-white p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#FF3B1F]">Executive Brief</span>
                  <h3 className="font-display font-bold uppercase text-3xl mt-1">Start a Conversation</h3>
                </div>
                <button onClick={() => setModalOpen(false)} aria-label="Close" className="w-10 h-10 rounded-full border border-white/20 hover:bg-[#FF3B1F] flex items-center justify-center">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <input required type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/15 text-white placeholder:text-white/40 text-sm focus:border-[#FF3B1F] focus:outline-none" />
                  <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/15 text-white placeholder:text-white/40 text-sm focus:border-[#FF3B1F] focus:outline-none" />
                </div>
                <textarea required rows={4} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Tell me about your brand & goals..." className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/15 text-white placeholder:text-white/40 text-sm focus:border-[#FF3B1F] focus:outline-none resize-none" />
                <button type="submit" className="w-full py-3.5 rounded-full bg-[#FF3B1F] hover:bg-white text-white hover:text-[#060709] font-mono font-bold text-xs uppercase tracking-[0.16em] flex items-center justify-center gap-2 transition-colors">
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
