import type { Metadata } from 'next'
import './globals.css'
import { ContentProvider } from '@/context/ContentContext'

export const metadata: Metadata = {
  title: 'Darsh Pandav | Brand Manager & Growth Strategist',
  description: 'Editorial portfolio showcasing brand strategy, multi-outlet growth campaigns, short-form storytelling, and performance marketing.',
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
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#FAF8F4] text-[#1A1816] font-sans antialiased selection:bg-[#1E3F2E] selection:text-[#FAF8F4]">
        <ContentProvider>
          {children}
        </ContentProvider>
      </body>
    </html>
  )
}
