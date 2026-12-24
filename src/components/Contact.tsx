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
    { label: 'Profile', href: '#about' },
    { label: 'Case Studies', href: '/projects' },
    { label: 'Reels', href: '#socials' },
    { label: 'Capabilities', href: '#services' },
    { label: 'Admin', href: '/admin' },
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
    <footer id={id} className="relative w-full bg-[#1E3F2E] text-[#FAF8F4] pt-5 sm:pt-7 px-3 sm:px-6 pb-6 overflow-hidden z-10">
      <div className="relative max-w-[1440px] mx-auto bg-[#1A1816] rounded-[28px] sm:rounded-[40px] pt-14 sm:pt-20 pb-10 sm:pb-12 px-6 sm:px-12 overflow-hidden shadow-2xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-6 items-center relative z-10">
          <div className="md:col-span-3 flex flex-col items-center md:items-start gap-2.5 order-2 md:order-1">
            <span className="text-xs uppercase tracking-[0.18em] text-[#FAF8F4]/40 mb-1">Navigate</span>
            {pages.map((p) => (
              <Link key={p.label} href={p.href} className="font-display text-2xl sm:text-3xl text-[#FAF8F4]/85 hover:text-[#E39D86] transition-colors">
                {p.label}
              </Link>
            ))}
          </div>

          <div className="md:col-span-6 flex flex-col items-center text-center order-1 md:order-2">
            <p className="text-xs uppercase tracking-[0.2em] text-[#E39D86] mb-3">{siteName}</p>
            <h2 className="font-display font-medium text-5xl sm:text-6xl lg:text-7xl leading-[0.95] text-[#FAF8F4]">
              Let&apos;s build something <span className="italic text-[#E39D86]">lasting</span>
            </h2>

            {content.about?.profileImage && (
              <div className="mt-7 w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden border border-[#FAF8F4]/25 shadow-xl">
                <img src={content.about.profileImage} alt={siteName} className="w-full h-full object-cover" />
              </div>
            )}
          </div>

          <div className="md:col-span-3 flex flex-col items-center md:items-end gap-2.5 order-3">
            <span className="text-xs uppercase tracking-[0.18em] text-[#FAF8F4]/40 mb-1">Connect</span>
            {socials.map((s: any, i: number) => (
              <a
                key={i}
                href={s.url || '#'}
                target={s.url?.startsWith('http') ? '_blank' : '_self'}
                rel={s.url?.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="font-display text-2xl sm:text-3xl text-[#FAF8F4]/85 hover:text-[#E39D86] transition-colors"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {brands.length > 0 && (
          <div className="mt-12 pt-8 border-t border-white/10">
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              {brands.map((brand: any, i: number) => (
                <a
                  key={brand.id || i}
                  href={brand.website || '#'}
                  target={brand.website ? '_blank' : '_self'}
                  rel={brand.website ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-2 px-2.5 py-2 rounded-xl bg-[#FAF8F4] hover:bg-[#E39D86]/90 transition-all hover:-translate-y-0.5"
                  title={brand.name}
                >
                  {brand.logo ? (
                    <img src={brand.logo} alt={brand.name} className="h-6 w-6 sm:h-7 sm:w-7 rounded-md object-contain" />
                  ) : (
                    <span className="font-display text-sm font-semibold text-[#1A1816] px-1">{brand.name}</span>
                  )}
                </a>
              ))}
            </div>
          </div>
        )}

        <div className="mt-10 flex flex-col items-center gap-3">
          <button
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-[#FAF8F4] hover:bg-[#B84A2D] text-[#1A1816] hover:text-white text-sm font-medium transition-colors shadow-lg"
          >
            <span>Start a Conversation</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
          <span className="text-xs text-[#FAF8F4]/50">
            {contactEmail} {content.settings?.phone ? `• ${content.settings.phone}` : ''}
          </span>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto pt-4 px-2 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#FAF8F4]/75">
        <div className="flex items-center gap-5">
          <Link href="/projects" className="hover:text-white">Case Studies</Link>
          <Link href="/admin" className="hover:text-white">Admin</Link>
        </div>
        <span>© {new Date().getFullYear()} {siteName}. All rights reserved.</span>
      </div>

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
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl bg-[#FAF8F4] text-[#1A1816] p-7 sm:p-9 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-xs text-[#B84A2D] font-medium">Business Enquiries</p>
                  <h3 className="font-display text-3xl sm:text-4xl mt-0.5">Get in touch</h3>
                </div>
                <button onClick={() => setModalOpen(false)} aria-label="Close" className="w-10 h-10 rounded-full border border-black/15 hover:bg-[#1E3F2E] hover:text-white flex items-center justify-center">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <input required type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="w-full px-4 py-3 rounded-xl bg-white border border-black/15 text-[#1A1816] placeholder:text-black/40 text-sm focus:border-[#1E3F2E] focus:outline-none" />
                  <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" className="w-full px-4 py-3 rounded-xl bg-white border border-black/15 text-[#1A1816] placeholder:text-black/40 text-sm focus:border-[#1E3F2E] focus:outline-none" />
                </div>
                <textarea required rows={4} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Tell me about your brand and goals..." className="w-full px-4 py-3 rounded-xl bg-white border border-black/15 text-[#1A1816] placeholder:text-black/40 text-sm focus:border-[#1E3F2E] focus:outline-none resize-none" />
                <button type="submit" className="w-full py-3.5 rounded-full bg-[#1E3F2E] hover:bg-[#B84A2D] text-[#FAF8F4] font-medium text-sm flex items-center justify-center gap-2 transition-colors">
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
