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

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { href: '/', label: 'Home', num: '01' },
    { href: '/projects', label: 'Dossiers', num: '02' },
    { href: '/#socials', label: 'Reels', num: '03' },
    { href: '/#services', label: 'Capabilities', num: '04' },
    { href: '/#contact', label: 'Enquiries', num: '05' },
  ]

  const siteName = content.settings?.siteName || 'DARSH PANDAV'

  const handleAnchor = (href: string) => {
    setMenuOpen(false)
    if (href.startsWith('/#') && pathname === '/') {
      document.getElementById(href.replace('/#', ''))?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-[#060709]/80 backdrop-blur-xl border-b border-white/10' : 'bg-transparent'
        }`}
      >
        <div className="w-full px-5 sm:px-8 lg:px-12 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <span className="w-2 h-2 rounded-full bg-[#FF3B1F] group-hover:scale-125 transition-transform" />
            <span className="font-display font-bold text-base sm:text-lg tracking-[-0.02em] uppercase text-[#F2F0EB]">
              {siteName}
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8 text-[11px] font-mono uppercase tracking-[0.2em] text-[#E8E4DC]/65">
            <Link href="/#about" className="hover:text-white">Profile</Link>
            <Link href="/#work" className="hover:text-white">Dossier</Link>
            <Link href="/#socials" className="hover:text-white">Reels</Link>
            <Link href="/#services" className="hover:text-white">Mandate</Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href={pathname === '/' ? '#contact' : '/#contact'}
              onClick={(e) => {
                if (pathname === '/') {
                  e.preventDefault()
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                }
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[11px] font-mono font-bold uppercase tracking-[0.16em] bg-[#F2F0EB] text-[#060709] hover:bg-[#FF3B1F] hover:text-white transition-all"
            >
              <span>Contact</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </motion.header>

      {/* Bottom-Right Floating Glass Menu Toggle */}
      <button
        onClick={() => setMenuOpen(true)}
        aria-label="Open menu"
        className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-50 w-12 h-12 rounded-full ti-glass-strong shadow-2xl hover:bg-[#FF3B1F] hover:border-[#FF3B1F] flex items-center justify-center text-white transition-all hover:scale-105 active:scale-95"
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
              className="fixed inset-0 bg-black/75 backdrop-blur-md z-[60]"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-md z-[70] bg-[#0B0D12] text-[#F2F0EB] p-8 sm:p-12 flex flex-col justify-between border-l border-white/10"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#FF3B1F]">
                  Index / 2026
                </span>
                <button
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="w-10 h-10 rounded-full border border-white/20 hover:bg-[#FF3B1F] hover:border-[#FF3B1F] flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex flex-col gap-2 my-auto">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => handleAnchor(item.href)}
                    className="group flex items-baseline gap-5 py-3.5 border-b border-white/10 hover:border-[#FF3B1F] transition-colors"
                  >
                    <span className="text-xs font-mono text-white/35 group-hover:text-[#FF3B1F]">
                      {item.num}
                    </span>
                    <span className="font-display font-bold uppercase text-3xl sm:text-4xl tracking-tight group-hover:text-[#FF3B1F] transition-colors">
                      {item.label}
                    </span>
                  </Link>
                ))}
              </nav>

              <div className="flex items-center justify-between text-[11px] font-mono text-white/45">
                <span>{content.settings?.location || 'Surat, India'}</span>
                <Link href="/admin" onClick={() => setMenuOpen(false)} className="hover:text-[#FF3B1F]">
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
