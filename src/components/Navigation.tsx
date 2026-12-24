'use client'
import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, X, Menu } from 'lucide-react'
import { useContent } from '@/context/ContentContext'

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()
  const { content } = useContent()
  const isLightPage = pathname === '/'

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { href: '/', label: 'Home', num: '01' },
    { href: '/projects', label: 'Projects', num: '02' },
    { href: '/#socials', label: 'Socials & Reels', num: '03' },
    { href: '/#services', label: 'Services', num: '04' },
    { href: '/#contact', label: 'Contact', num: '05' },
  ]

  const siteName = content.settings?.siteName || 'DARSH PANDAV'

  const handleAnchor = (href: string) => {
    setMenuOpen(false)
    if (href.startsWith('/#') && pathname === '/') {
      const id = href.replace('/#', '')
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      {/* Minimal OFF+BRAND Top Header */}
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? isLightPage
              ? 'bg-[#ECEAE4]/80 backdrop-blur-md border-b border-black/10'
              : 'bg-[#141812]/85 backdrop-blur-md border-b border-white/10'
            : 'bg-transparent'
        }`}
      >
        <div className="w-full px-5 sm:px-8 md:px-10 py-4 flex items-center justify-between">
          {/* Brand Wordmark */}
          <Link
            href="/"
            className={`text-lg sm:text-xl font-bold tracking-[-0.04em] uppercase ${
              isLightPage ? 'text-[#111111]' : 'text-white'
            }`}
          >
            {siteName}
            <span className="text-[#111111] bg-[#D2FF00] inline-block w-2 h-2 rounded-full ml-1 align-baseline" />
          </Link>

          {/* Right Pill Outline CTA matching itsoffbrand.com */}
          <div className="flex items-center gap-3">
            <Link
              href="/projects"
              className={`hidden sm:inline-flex text-xs font-medium uppercase tracking-[0.16em] px-4 py-2 rounded-full transition-colors ${
                isLightPage
                  ? 'text-[#111111]/70 hover:text-[#111111]'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              Work
            </Link>
            <Link
              href={pathname === '/' ? '#contact' : '/#contact'}
              onClick={(e) => {
                if (pathname === '/') {
                  e.preventDefault()
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                }
              }}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-[0.14em] border transition-all ${
                isLightPage
                  ? 'border-black/20 text-[#111111] hover:bg-[#D2FF00] hover:border-[#D2FF00]'
                  : 'border-white/25 text-white hover:bg-[#D2FF00] hover:text-[#111111] hover:border-[#D2FF00]'
              }`}
            >
              <span>Contact</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </motion.header>

      {/* Bottom-Right Floating Minimal Boxed Menu Toggle (matching OFF+BRAND screenshot) */}
      <button
        onClick={() => setMenuOpen(true)}
        aria-label="Open menu"
        className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-50 w-12 h-12 rounded-xl bg-[#ECEAE4]/90 backdrop-blur-md border border-black/15 shadow-lg hover:bg-[#D2FF00] hover:border-[#D2FF00] flex items-center justify-center text-[#111111] transition-all hover:scale-105 active:scale-95"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Fullscreen Editorial Menu Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-black/55 backdrop-blur-sm z-[60]"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-md z-[70] topo-dark text-white p-7 sm:p-10 flex flex-col justify-between border-l border-white/10"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#D2FF00]">
                  Navigation
                </span>
                <button
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="w-10 h-10 rounded-full border border-white/20 hover:bg-[#D2FF00] hover:text-[#111111] hover:border-[#D2FF00] flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex flex-col gap-3 my-auto">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => handleAnchor(item.href)}
                    className="group flex items-baseline gap-4 py-3 border-b border-white/10 hover:border-[#D2FF00] transition-colors"
                  >
                    <span className="text-xs font-mono text-white/40 group-hover:text-[#D2FF00]">
                      {item.num}
                    </span>
                    <span className="font-display uppercase text-4xl sm:text-5xl tracking-tight text-white group-hover:text-[#D2FF00] transition-colors">
                      {item.label}
                    </span>
                  </Link>
                ))}
              </nav>

              <div className="flex items-center justify-between text-xs font-mono text-white/50">
                <span>{content.settings?.location || 'Surat, India'}</span>
                <Link
                  href="/admin"
                  onClick={() => setMenuOpen(false)}
                  className="hover:text-[#D2FF00] transition-colors"
                >
                  Admin ↗
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
