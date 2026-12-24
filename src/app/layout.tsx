import type { Metadata } from 'next'
import './globals.css'
import { ContentProvider } from '@/context/ContentContext'

export const metadata: Metadata = {
  title: 'Darsh Pandav | Brand Manager & Growth Strategist',
  description: 'High-impact portfolio showcasing brand strategy, multi-outlet growth campaigns, short-form storytelling, and performance marketing.',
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
          href="https://fonts.googleapis.com/css2?family=Anton&family=Barlow+Condensed:ital,wght@0,500;0,600;0,700;0,800;1,700;1,800&family=Caveat:wght@600;700&family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#F5F5F0] text-[#111112] font-sans antialiased selection:bg-[#D2FF00] selection:text-[#111112]">
        <ContentProvider>
          {children}
        </ContentProvider>
      </body>
    </html>
  )
}
