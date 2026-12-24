import type { Metadata } from 'next'
import './globals.css'
import { ContentProvider } from '@/context/ContentContext'

export const metadata: Metadata = {
  title: 'Darsh Pandav | Digital Marketer & AI Growth Strategist',
  description: 'A different creative approach to brand building, viral content, paid growth & AI-powered marketing.',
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
          href="https://fonts.googleapis.com/css2?family=Anton&family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-stone-canvas text-[#111111] font-sans antialiased selection:bg-[#D2FF00] selection:text-[#111111]">
        <ContentProvider>
          {children}
        </ContentProvider>
      </body>
    </html>
  )
}
