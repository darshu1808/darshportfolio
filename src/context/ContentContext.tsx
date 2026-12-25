'use client'
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import defaultContent from '@/data/content.json'
import { mergeWithDefaults } from '@/lib/cmsDefaults'

interface ContentContextType {
  content: any
  loading: boolean
}

const ContentContext = createContext<ContentContextType>({
  content: mergeWithDefaults(defaultContent),
  loading: true,
})

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<any>(() => mergeWithDefaults(defaultContent))
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    try {
      const savedContent = localStorage.getItem('portfolioContent')
      if (savedContent && typeof savedContent === 'string') {
        const parsed = JSON.parse(savedContent)
        if (parsed && typeof parsed === 'object' && parsed.hero && parsed.hero.title) {
          setContent(mergeWithDefaults(parsed))
        }
      }
    } catch (e) {
      console.error('Error loading saved content:', e)
    }

    // Automatically fetch latest published content with cache-buster
    fetch(`/data/content.json?t=${Date.now()}`)
      .then((res) => {
        if (res.ok) return res.json()
        throw new Error('Failed to fetch')
      })
      .then((latest) => {
        if (latest && latest.hero && latest.hero.title) {
          const merged = mergeWithDefaults(latest)
          setContent(merged)
          try {
            localStorage.setItem('portfolioContent', JSON.stringify(latest))
          } catch {
            // ignore quota errors
          }
        }
      })
      .catch(() => {
        // Fallback silently
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  return (
    <ContentContext.Provider value={{ content, loading }}>
      {children}
    </ContentContext.Provider>
  )
}

export function useContent() {
  return useContext(ContentContext)
}
