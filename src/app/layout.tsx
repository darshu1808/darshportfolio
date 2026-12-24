import type { Metadata } from 'next'
import './globals.css'
import { ContentProvider } from '@/context/ContentContext'

export const metadata: Metadata = {
  title: 'Darsh Pandav | Brand Manager & AI Growth Strategist',
  description: 'A cinematic 3D portfolio showcasing brand strategy, multi-outlet growth, short-form video ecosystems, and AI-native marketing.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Space+Mono:wght@400;700&family=Syne:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#060709] text-[#F2F0EB] font-sans antialiased selection:bg-[#FF3B1F] selection:text-white">
        <ContentProvider>
          {children}
        </ContentProvider>
      </body>
    </html>
  )
}
