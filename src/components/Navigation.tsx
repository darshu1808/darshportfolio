'use client'
import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useContent } from '@/context/ContentContext'

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()
  const { content } = useContent()
  const isLightPage = pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navItems = [
    { href: '/#about', label: 'Profile' },
    { href: '/#work', label: 'Case Studies' },
    { href: '/#socials', label: 'Reels' },
    { href: '/#services', label: 'Capabilities' },
    { href: '/projects', label: 'Archive' },
  ]

  const siteName = content.settings?.siteName || 'Darsh Pandav'

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? isLightPage
              ? 'bg-[#FAF8F4]/90 backdrop-blur-md border-b border-black/10'
              : 'bg-[#1A1816]/90 backdrop-blur-md border-b border-white/10'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-4 sm:py-5 flex items-center justify-between">
          <Link
            href="/"
            className={`font-display text-2xl sm:text-[1.7rem] font-semibold tracking-tight ${
              isLightPage ? 'text-[#1A1816]' : 'text-[#FAF8F4]'
            }`}
          >
            {siteName}
          </Link>

          <nav
            className={`hidden md:flex items-center gap-8 text-sm ${
              isLightPage ? 'text-[#1A1816]/70' : 'text-[#FAF8F4]/75'
            }`}
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-[#1E3F2E] transition-colors"
              >
                {item.label}
              </Link>
            ))}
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
              className={`inline-flex items-center px-5 py-2.5 rounded-full text-xs font-medium tracking-wide transition-all ${
                isLightPage
                  ? 'bg-[#1E3F2E] text-[#FAF8F4] hover:bg-[#B84A2D]'
                  : 'bg-[#FAF8F4] text-[#1A1816] hover:bg-[#B84A2D] hover:text-white'
              }`}
            >
              Get in Touch
            </Link>

            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className={`md:hidden p-2 rounded-full border ${
                isLightPage ? 'border-black/15 text-[#1A1816]' : 'border-white/20 text-white'
              }`}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60]"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-sm z-[70] bg-[#FAF8F4] text-[#1A1816] p-8 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-2xl font-semibold">{siteName}</span>
                <button
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="p-2 rounded-full border border-black/15"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="flex flex-col gap-5 my-auto">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="font-display text-4xl hover:text-[#B84A2D] border-b border-black/10 pb-3 transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  href="/#contact"
                  onClick={() => setMenuOpen(false)}
                  className="font-display text-4xl hover:text-[#B84A2D] pb-3 transition-colors"
                >
                  Contact
                </Link>
              </nav>
              <div className="flex items-center justify-between text-xs text-[#1A1816]/55">
                <span>{content.settings?.location || 'Surat, India'}</span>
                <Link href="/admin" onClick={() => setMenuOpen(false)} className="hover:text-[#1E3F2E]">
                  Admin
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
