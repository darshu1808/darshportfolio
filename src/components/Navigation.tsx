'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Briefcase, X } from 'lucide-react'
import { useContent } from '@/context/ContentContext'

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()
  const { content } = useContent()

  const navItems = [
    { href: '/', label: 'HOME', num: '01' },
    { href: '/#about', label: 'ABOUT', num: '02' },
    { href: '/#work', label: 'CASE STUDY', num: '03' },
    { href: '/#socials', label: 'ON SOCIALS', num: '04' },
    { href: '/#services', label: 'CAPABILITIES', num: '05' },
    { href: '/projects', label: 'PROJECTS', num: '06' },
    { href: '/#contact', label: 'CONTACT', num: '07' },
  ]

  const siteName = content.settings?.siteName || 'Darsh Pandav'
  const socials = content.contact?.socials || []

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
        <div className="w-full px-4 sm:px-7 py-4 sm:py-5 flex items-center justify-between">
          {/* Top-left bright neon lime pill CTA (mirrors Lando's STORE pill) */}
          <Link
            href={pathname === '/' ? '#contact' : '/#contact'}
            onClick={(e) => {
              if (pathname === '/') {
                e.preventDefault()
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }
            }}
            className="pointer-events-auto inline-flex items-center gap-2 rounded-lg bg-[#D2FF00] hover:bg-[#C4EE00] text-[#111112] px-3.5 sm:px-4 py-2.5 text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.09em] shadow-[0_6px_18px_rgba(20,24,18,0.12)] hover:-translate-y-0.5"
          >
            <Briefcase className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Work</span>
          </Link>

          {/* Spacer keeps left WORK pill & right boxed toggle cleanly aligned (no center pill overlap) */}
          <span aria-hidden="true" />

          {/* Top-right ultra-minimal boxed menu toggle (matches Lando's [—] square) */}
          <button
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className="pointer-events-auto w-11 h-11 rounded-lg bg-[#F5F5F0]/90 backdrop-blur-sm border border-[#111112]/70 hover:bg-[#141812] hover:text-[#D2FF00] hover:border-[#141812] text-[#111112] flex flex-col items-center justify-center gap-1.5 shadow-[0_4px_14px_rgba(20,24,18,0.06)] group"
          >
            <span className="block w-4 h-[2px] bg-current transition-transform group-hover:translate-x-0.5" />
            <span className="block w-4 h-[2px] bg-current transition-transform group-hover:-translate-x-0.5" />
          </button>
        </div>
      </header>

      {/* Fullscreen Dark Charcoal Editorial Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[80] bg-[#141812] topo-dark text-[#F5F5F0] flex flex-col justify-between p-6 sm:p-10 lg:p-14 overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="font-signature text-2xl sm:text-3xl text-[#D2FF00] leading-none">
                  {siteName}
                </p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/45 mt-1">
                  {content.settings?.location || 'Surat, India'}
                </p>
              </div>
              <button
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="w-11 h-11 rounded-lg border border-white/25 hover:bg-[#D2FF00] hover:text-[#111112] hover:border-[#D2FF00] flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="my-auto py-8 flex flex-col gap-1 sm:gap-2">
              {navItems.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.04, duration: 0.35 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="group flex items-baseline gap-4 sm:gap-6 py-1.5 border-b border-white/10"
                  >
                    <span className="text-xs font-bold tracking-[0.18em] text-[#D2FF00]/75 group-hover:text-[#D2FF00]">
                      {item.num}
                    </span>
                    <span className="font-display font-bold text-3xl sm:text-5xl lg:text-6xl tracking-[-0.03em] uppercase text-[#F5F5F0] group-hover:text-[#D2FF00] group-hover:translate-x-2 transition-all duration-200">
                      {item.label}
                    </span>
                    <ArrowUpRight className="w-6 h-6 ml-auto text-white/25 group-hover:text-[#D2FF00] transition-colors" />
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-white/10 text-xs">
              <div className="flex flex-wrap items-center gap-6">
                {socials.map((s: any, i: number) => (
                  <a
                    key={i}
                    href={s.url || '#'}
                    target={s.url?.startsWith('http') ? '_blank' : '_self'}
                    rel={s.url?.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="uppercase tracking-[0.16em] font-semibold text-white/65 hover:text-[#D2FF00]"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
              <Link
                href="/admin"
                onClick={() => setMenuOpen(false)}
                className="uppercase tracking-[0.16em] text-white/45 hover:text-[#D2FF00]"
              >
                Admin Panel ↗
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
