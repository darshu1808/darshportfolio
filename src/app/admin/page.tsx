'use client'
import React, { useState, useEffect } from 'react'
import {
  Save,
  Eye,
  Plus,
  Trash2,
  Lock,
  LogOut,
  Download,
  Upload,
  RefreshCw,
  Sparkles,
  Building2,
  User,
  Briefcase,
  Film,
  Layers,
  Grid2x2,
  Workflow as WorkflowIcon,
  Calendar,
  MessageSquareQuote,
  Mail,
  Database,
  Loader2,
  Check,
  ChevronDown,
  ChevronUp,
  EyeOff,
  ArrowUpRight,
} from 'lucide-react'
import defaultRaw from '@/data/content.json'
import { mergeWithDefaults } from '@/lib/cmsDefaults'
import {
  AdminCard,
  Field,
  MediaUrlUpload,
  TagListEditor,
  uploadToCloudinary,
  readFileAsDataUrl,
} from '@/components/admin/AdminPrimitives'

type SectionId =
  | 'hero'
  | 'brands'
  | 'about'
  | 'projects'
  | 'socials'
  | 'services'
  | 'pillars'
  | 'workflow'
  | 'timeline'
  | 'testimonials'
  | 'contact'
  | 'backup'

const NAV_ITEMS: Array<{ id: SectionId; label: string; icon: any }> = [
  { id: 'hero', label: 'Hero', icon: Sparkles },
  { id: 'brands', label: 'Brands & Ticker', icon: Building2 },
  { id: 'about', label: 'Manifesto', icon: User },
  { id: 'projects', label: 'Projects', icon: Briefcase },
  { id: 'socials', label: 'Socials Deck', icon: Film },
  { id: 'services', label: 'Playbook', icon: Layers },
  { id: 'pillars', label: 'Disciplines', icon: Grid2x2 },
  { id: 'workflow', label: 'Growth OS', icon: WorkflowIcon },
  { id: 'timeline', label: 'Track Record', icon: Calendar },
  { id: 'testimonials', label: 'Client Notes', icon: MessageSquareQuote },
  { id: 'contact', label: 'Footer & Contact', icon: Mail },
  { id: 'backup', label: 'Backup / Sync', icon: Database },
]

const ADMIN_PASSWORD = 'Darsh@1808'

export default function AdminPanel() {
  const [content, setContent] = useState<any>(() => mergeWithDefaults(defaultRaw))
  const [activeSection, setActiveSection] = useState<SectionId>('hero')
  const [expandedProject, setExpandedProject] = useState<number>(0)
  const [isLoaded, setIsLoaded] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [authError, setAuthError] = useState('')
  const [isSaving, setIsSaving] = useState(false)
  const [saveToast, setSaveToast] = useState<{ type: 'ok' | 'err'; text: string } | null>(null)
  const [bulkUploading, setBulkUploading] = useState<string | null>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (localStorage.getItem('adminSession') === 'authenticated') {
      setIsAuthenticated(true)
    }

    const load = async () => {
      try {
        const res = await fetch(`/data/content.json?t=${Date.now()}`)
        if (res.ok) {
          const data = await res.json()
          const merged = mergeWithDefaults(data)
          setContent(merged)
          try {
            localStorage.setItem('portfolioContent', JSON.stringify(data))
          } catch {
            // ignore quota
          }
          setIsLoaded(true)
          return
        }
      } catch {
        // fallback below
      }
      try {
        const cached = localStorage.getItem('portfolioContent')
        if (cached) setContent(mergeWithDefaults(JSON.parse(cached)))
      } catch {
        // keep default
      }
      setIsLoaded(true)
    }
    load()
  }, [])

  const notify = (type: 'ok' | 'err', text: string) => {
    setSaveToast({ type, text })
    setTimeout(() => setSaveToast(null), 4000)
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true)
      localStorage.setItem('adminSession', 'authenticated')
      setAuthError('')
    } else {
      setAuthError('Incorrect password')
    }
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    localStorage.removeItem('adminSession')
    setPassword('')
  }

  // Local-first safe save (pushToGit defaults to false so it never accidentally touches live main!)
  const handleSave = async (pushToGit = false) => {
    setIsSaving(true)
    try {
      try {
        localStorage.setItem('portfolioContent', JSON.stringify(content))
      } catch {
        // ignore quota errors when base64 assets are large
      }
      const res = await fetch('/api/save-content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content, pushToGit }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed to save')
      notify('ok', pushToGit ? 'Saved & pushed to GitHub!' : 'Saved locally to content.json!')
    } catch (err: any) {
      notify('err', err?.message || 'Save failed')
    } finally {
      setIsSaving(false)
    }
  }

  const setPath = (section: string, key: string, value: any) => {
    setContent((prev: any) => ({
      ...prev,
      [section]: {
        ...(prev[section] || {}),
        [key]: value,
      },
    }))
  }

  const setNested = (section: string, group: string, key: string, value: any) => {
    setContent((prev: any) => ({
      ...prev,
      [section]: {
        ...(prev[section] || {}),
        [group]: {
          ...((prev[section] || {})[group] || {}),
          [key]: value,
        },
      },
    }))
  }

  const updateProject = (idx: number, patch: Record<string, any>) => {
    setContent((prev: any) => {
      const items = [...(prev.projects?.items || [])]
      items[idx] = { ...items[idx], ...patch }
      return { ...prev, projects: { ...prev.projects, items } }
    })
  }

  const handleMultiVideoUpload = async (
    key: string,
    files: FileList | null,
    onAdd: (urls: string[]) => void
  ) => {
    if (!files || files.length === 0) return
    setBulkUploading(key)
    try {
      const urls: string[] = []
      for (const file of Array.from(files)) {
        const url = await uploadToCloudinary(file, 'video')
        urls.push(url)
      }
      onAdd(urls)
      notify('ok', `Uploaded ${urls.length} video${urls.length > 1 ? 's' : ''}!`)
    } catch (err: any) {
      notify('err', err?.message || 'Video upload failed')
    } finally {
      setBulkUploading(null)
    }
  }

  const handleMultiImageUpload = async (
    key: string,
    files: FileList | null,
    onAdd: (urls: string[]) => void
  ) => {
    if (!files || files.length === 0) return
    setBulkUploading(key)
    try {
      const urls: string[] = []
      for (const file of Array.from(files)) {
        try {
          urls.push(await uploadToCloudinary(file, 'image'))
        } catch {
          urls.push(await readFileAsDataUrl(file))
        }
      }
      onAdd(urls)
      notify('ok', `Uploaded ${urls.length} image${urls.length > 1 ? 's' : ''}!`)
    } catch (err: any) {
      notify('err', err?.message || 'Image upload failed')
    } finally {
      setBulkUploading(null)
    }
  }

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(content, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `darsh-portfolio-backup-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(String(ev.target?.result || ''))
        setContent(mergeWithDefaults(parsed))
        notify('ok', 'Backup imported! Click Save Locally to write to disk.')
      } catch {
        notify('err', 'Invalid JSON file')
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  const handleReloadFromFile = async () => {
    if (!confirm('Reload latest saved data from content.json? Unsaved edits will be replaced.')) return
    try {
      const res = await fetch(`/data/content.json?t=${Date.now()}`)
      if (!res.ok) throw new Error('Could not load content.json')
      const data = await res.json()
      setContent(mergeWithDefaults(data))
      notify('ok', 'Reloaded latest saved data!')
    } catch (err: any) {
      notify('err', err?.message || 'Reload failed')
    }
  }

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-[#F5F5F0] topo-light flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-[#141812]" />
      </div>
    )
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#F5F5F0] topo-light flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-[#141812] topo-dark rounded-[28px] p-8 sm:p-10 shadow-[0_30px_70px_rgba(20,24,18,0.28)] border-2 border-[#D2FF00]">
          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-[#D2FF00] text-[#141812] flex items-center justify-center mx-auto mb-5">
              <Lock className="w-6 h-6 stroke-[2.5]" />
            </div>
            <p className="font-signature text-3xl text-[#D2FF00] leading-none mb-1">
              {content.settings?.siteName || 'Darsh Pandav'}
            </p>
            <h1 className="font-display font-bold uppercase text-3xl tracking-[-0.03em] text-white">
              Admin Studio
            </h1>
            <p className="text-xs text-white/55 mt-2">Enter password to manage all portfolio content</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full px-4 py-3.5 rounded-xl bg-white/10 border border-white/15 text-white placeholder:text-white/40 text-sm focus:border-[#D2FF00] focus:outline-none"
            />
            {authError && <p className="text-xs text-red-400 text-center font-semibold">{authError}</p>}
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-[#D2FF00] hover:bg-[#C4EE00] text-[#141812] font-extrabold uppercase tracking-[0.08em] text-xs"
            >
              Unlock Admin Panel
            </button>
          </form>
          <div className="mt-6 text-center">
            <a href="/" className="text-xs font-bold uppercase tracking-[0.12em] text-white/55 hover:text-[#D2FF00]">
              ← Back to Site
            </a>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F5F5F0] text-[#111112] flex flex-col">
      {/* Top Studio Header */}
      <header className="sticky top-0 z-40 bg-[#141812] text-[#F5F5F0] border-b border-white/10 px-4 sm:px-7 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-[#D2FF00] text-[#141812] text-[10px] font-extrabold uppercase tracking-[0.14em]">
            CMS
          </span>
          <div>
            <p className="font-display font-bold uppercase text-base sm:text-lg leading-none tracking-[-0.02em]">
              {content.settings?.siteName || 'Darsh Pandav'}
            </p>
            <p className="text-[10px] text-white/50 uppercase tracking-[0.14em]">
              Local-First Admin • Zero Data Loss
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-2.5">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-white/20 hover:border-[#D2FF00] text-white hover:text-[#D2FF00] text-xs font-bold uppercase tracking-[0.06em]"
          >
            <Eye className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Preview</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            disabled={isSaving}
            onClick={() => handleSave(false)}
            className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-xl bg-[#D2FF00] hover:bg-[#C4EE00] text-[#141812] text-xs font-extrabold uppercase tracking-[0.08em] disabled:opacity-60"
          >
            {isSaving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
            <span>{isSaving ? 'Saving...' : 'Save Locally'}</span>
          </button>

          <button
            type="button"
            onClick={handleLogout}
            title="Logout"
            className="p-2.5 rounded-xl border border-white/15 text-white/60 hover:text-red-400 hover:border-red-400/50"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Toast Notification */}
      {saveToast && (
        <div
          className={`fixed bottom-5 right-5 z-50 px-5 py-3.5 rounded-xl shadow-2xl border flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.08em] ${
            saveToast.type === 'ok'
              ? 'bg-[#141812] text-[#D2FF00] border-[#D2FF00]'
              : 'bg-red-600 text-white border-red-400'
          }`}
        >
          <Check className="w-4 h-4" />
          <span>{saveToast.text}</span>
        </div>
      )}

      <div className="flex-1 flex flex-col lg:flex-row max-w-[1600px] w-full mx-auto">
        {/* Sidebar Navigation */}
        <aside className="lg:w-64 shrink-0 border-b lg:border-b-0 lg:border-r border-[#141812]/12 bg-[#EFEFE9]/70 p-3 sm:p-4 overflow-x-auto lg:overflow-x-visible">
          <nav className="flex lg:flex-col gap-1.5 min-w-max lg:min-w-0">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon
              const active = activeSection === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveSection(item.id)}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-[0.08em] transition-all text-left whitespace-nowrap ${
                    active
                      ? 'bg-[#141812] text-[#D2FF00] shadow-md'
                      : 'text-[#555550] hover:bg-white hover:text-[#141812]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              )
            })}
          </nav>
        </aside>

        {/* Main Editor Workspace */}
        <main className="flex-1 p-5 sm:p-8 lg:p-10 space-y-6 max-w-5xl">
          {/* 1. HERO */}
          {activeSection === 'hero' && (
            <>
              <AdminCard title="Hero Typography & Role" subtitle="Displayed behind your portrait and in the bottom-right corner">
                <div className="grid sm:grid-cols-3 gap-4">
                  <Field label="Role Line 1" value={content.hero.title?.line1} onChange={(v) => setNested('hero', 'title', 'line1', v)} />
                  <Field label="Role Line 2" value={content.hero.title?.line2} onChange={(v) => setNested('hero', 'title', 'line2', v)} />
                  <Field label="Role Line 3 (optional)" value={content.hero.title?.line3} onChange={(v) => setNested('hero', 'title', 'line3', v)} />
                </div>
                <Field label="Positioning Copy (Bottom Right)" value={content.hero.positioning} onChange={(v) => setPath('hero', 'positioning', v)} multiline rows={2} />
                <Field label="Rotating Stamp Seal Text" value={content.hero.stampText} onChange={(v) => setPath('hero', 'stampText', v)} />
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Primary CTA Text" value={content.hero.cta?.primary} onChange={(v) => setNested('hero', 'cta', 'primary', v)} />
                  <Field label="Secondary CTA Text (Mobile)" value={content.hero.cta?.secondary} onChange={(v) => setNested('hero', 'cta', 'secondary', v)} />
                </div>
              </AdminCard>

              <AdminCard title="Flagship Result Badge (Bottom Left)" subtitle="Floating card beside your portrait — editable for any project">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Badge Label" value={content.hero.badge?.label} onChange={(v) => setNested('hero', 'badge', 'label', v)} />
                  <Field label="Main Metric" value={content.hero.badge?.metric} onChange={(v) => setNested('hero', 'badge', 'metric', v)} />
                </div>
                <Field label="Short Description" value={content.hero.badge?.note} onChange={(v) => setNested('hero', 'badge', 'note', v)} />
              </AdminCard>

              <AdminCard title="Hero KPI Bar (4 Stats)" subtitle="Animated count-up metrics pinned along the hero bottom edge">
                <div className="grid sm:grid-cols-2 gap-4">
                  {(content.hero.stats || []).map((st: any, i: number) => (
                    <div key={i} className="grid grid-cols-3 gap-2 p-3 rounded-xl bg-[#F5F5F0] border border-[#141812]/10">
                      <Field
                        label="Value"
                        value={st.value}
                        onChange={(v) => {
                          const next = [...content.hero.stats]
                          next[i] = { ...next[i], value: v }
                          setPath('hero', 'stats', next)
                        }}
                      />
                      <div className="col-span-2">
                        <Field
                          label="Label"
                          value={st.label}
                          onChange={(v) => {
                            const next = [...content.hero.stats]
                            next[i] = { ...next[i], label: v }
                            setPath('hero', 'stats', next)
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </AdminCard>
            </>
          )}

          {/* 2. BRANDS & TICKER */}
          {activeSection === 'brands' && (
            <>
              <AdminCard title="Reverse Dark Disciplines Ticker" subtitle="Skills scrolling continuously underneath the lime brand bar">
                <TagListEditor
                  label="Ticker Keywords"
                  items={content.brands?.disciplines || []}
                  onChange={(next) => setPath('brands', 'disciplines', next)}
                  placeholder="e.g. PERFORMANCE MARKETING"
                />
              </AdminCard>

              <AdminCard
                title={`Partner Brands (${content.brands?.items?.length || 0})`}
                subtitle="Shown in the neon lime marquee and crisp white footer chips"
                action={
                  <button
                    type="button"
                    onClick={() =>
                      setPath('brands', 'items', [
                        ...(content.brands?.items || []),
                        { id: String(Date.now()), name: 'New Brand', logo: '', website: '' },
                      ])
                    }
                    className="lando-pill"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Brand
                  </button>
                }
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  {(content.brands?.items || []).map((brand: any, i: number) => (
                    <div key={brand.id || i} className="p-4 rounded-xl bg-[#F5F5F0] border border-[#141812]/10 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#555550]">
                          Brand {i + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setPath(
                              'brands',
                              'items',
                              content.brands.items.filter((_: any, idx: number) => idx !== i)
                            )
                          }
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <Field
                        label="Name"
                        value={brand.name}
                        onChange={(v) => {
                          const next = [...content.brands.items]
                          next[i] = { ...next[i], name: v }
                          setPath('brands', 'items', next)
                        }}
                      />
                      <Field
                        label="Website URL (optional)"
                        value={brand.website}
                        onChange={(v) => {
                          const next = [...content.brands.items]
                          next[i] = { ...next[i], website: v }
                          setPath('brands', 'items', next)
                        }}
                      />
                      <MediaUrlUpload
                        label="Logo"
                        value={brand.logo}
                        previewClass="h-16"
                        onChange={(v) => {
                          const next = [...content.brands.items]
                          next[i] = { ...next[i], logo: v }
                          setPath('brands', 'items', next)
                        }}
                      />
                    </div>
                  ))}
                </div>
              </AdminCard>
            </>
          )}

          {/* 3. ABOUT / MANIFESTO */}
          {activeSection === 'about' && (
            <>
              <AdminCard title="Section Labels & Headline" subtitle="Edit the section name, right tag, and 3-line display headline">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Section Label (Left)" value={content.about.sectionLabel} onChange={(v) => setPath('about', 'sectionLabel', v)} />
                  <Field label="Section Tag (Right)" value={content.about.sectionRight} onChange={(v) => setPath('about', 'sectionRight', v)} />
                </div>
                <div className="grid sm:grid-cols-3 gap-4">
                  <Field label="Headline Line 1" value={content.about.headline?.line1} onChange={(v) => setNested('about', 'headline', 'line1', v)} />
                  <Field label="Headline Line 2" value={content.about.headline?.line2} onChange={(v) => setNested('about', 'headline', 'line2', v)} />
                  <Field label="Lime Highlight Word" value={content.about.headline?.highlight} onChange={(v) => setNested('about', 'headline', 'highlight', v)} />
                </div>
                <MediaUrlUpload
                  label="Main Portrait (Used in Hero & Footer)"
                  value={content.about.profileImage}
                  previewClass="h-44"
                  onChange={(v) => setPath('about', 'profileImage', v)}
                />
              </AdminCard>

              <AdminCard
                title="Manifesto Thesis Points (01 / 02 / 03)"
                subtitle="Scannable bullet points under the headline"
                action={
                  <button
                    type="button"
                    onClick={() =>
                      setPath('about', 'thesisPoints', [
                        ...(content.about.thesisPoints || []),
                        {
                          num: String((content.about.thesisPoints?.length || 0) + 1).padStart(2, '0'),
                          title: 'New Point',
                          text: 'Short sharp explanation.',
                        },
                      ])
                    }
                    className="lando-pill"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Point
                  </button>
                }
              >
                <div className="space-y-4">
                  {(content.about.thesisPoints || []).map((pt: any, i: number) => (
                    <div key={i} className="p-4 rounded-xl bg-[#F5F5F0] border border-[#141812]/10 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#555550]">
                          Point {pt.num}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setPath(
                              'about',
                              'thesisPoints',
                              content.about.thesisPoints.filter((_: any, idx: number) => idx !== i)
                            )
                          }
                          className="text-red-500"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="grid sm:grid-cols-4 gap-3">
                        <Field
                          label="Num"
                          value={pt.num}
                          onChange={(v) => {
                            const next = [...content.about.thesisPoints]
                            next[i] = { ...next[i], num: v }
                            setPath('about', 'thesisPoints', next)
                          }}
                        />
                        <div className="sm:col-span-3">
                          <Field
                            label="Title"
                            value={pt.title}
                            onChange={(v) => {
                              const next = [...content.about.thesisPoints]
                              next[i] = { ...next[i], title: v }
                              setPath('about', 'thesisPoints', next)
                            }}
                          />
                        </div>
                      </div>
                      <Field
                        label="Description"
                        value={pt.text}
                        onChange={(v) => {
                          const next = [...content.about.thesisPoints]
                          next[i] = { ...next[i], text: v }
                          setPath('about', 'thesisPoints', next)
                        }}
                      />
                    </div>
                  ))}
                </div>
              </AdminCard>

              <AdminCard
                title="Featured Collage & Lime Stat Card"
                subtitle="Leave image/client blank to automatically pull from your first Project — or override with anything you like"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Top Photo Label" value={content.about.collage?.featuredLabel} onChange={(v) => setNested('about', 'collage', 'featuredLabel', v)} />
                  <Field label="Client Name (blank = auto)" value={content.about.collage?.featuredClient} onChange={(v) => setNested('about', 'collage', 'featuredClient', v)} placeholder="Auto from Project #1" />
                </div>
                <div className="grid sm:grid-cols-3 gap-4">
                  <Field label="Lime Card Top Text" value={content.about.collage?.badgeTop} onChange={(v) => setNested('about', 'collage', 'badgeTop', v)} />
                  <Field label="Lime Card Big Value" value={content.about.collage?.badgeValue} onChange={(v) => setNested('about', 'collage', 'badgeValue', v)} />
                  <Field label="Lime Card Subtitle" value={content.about.collage?.badgeLabel} onChange={(v) => setNested('about', 'collage', 'badgeLabel', v)} />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <MediaUrlUpload label="Main Photo Override (blank = Project #1)" value={content.about.collage?.mainImage} onChange={(v) => setNested('about', 'collage', 'mainImage', v)} />
                  <MediaUrlUpload label="Inset Photo Override (blank = auto)" value={content.about.collage?.secondaryImage} onChange={(v) => setNested('about', 'collage', 'secondaryImage', v)} />
                </div>
              </AdminCard>

              <AdminCard title="Impact KPIs Row (4 Figures)" subtitle="Displayed directly below the manifesto collage">
                <div className="grid sm:grid-cols-2 gap-4">
                  {(content.about.impact || []).map((kpi: any, i: number) => (
                    <div key={i} className="p-4 rounded-xl bg-[#F5F5F0] border border-[#141812]/10 space-y-2.5">
                      <div className="grid grid-cols-3 gap-2">
                        <Field
                          label="Value"
                          value={kpi.value}
                          onChange={(v) => {
                            const next = [...content.about.impact]
                            next[i] = { ...next[i], value: v }
                            setPath('about', 'impact', next)
                          }}
                        />
                        <div className="col-span-2">
                          <Field
                            label="Label"
                            value={kpi.label}
                            onChange={(v) => {
                              const next = [...content.about.impact]
                              next[i] = { ...next[i], label: v }
                              setPath('about', 'impact', next)
                            }}
                          />
                        </div>
                      </div>
                      <Field
                        label="Sub Note"
                        value={kpi.note}
                        onChange={(v) => {
                          const next = [...content.about.impact]
                          next[i] = { ...next[i], note: v }
                          setPath('about', 'impact', next)
                        }}
                      />
                    </div>
                  ))}
                </div>
              </AdminCard>
            </>
          )}

          {/* 4. PROJECTS (AUTO-SYNCED TO HOME CAROUSEL + /projects + /projects/[slug]) */}
          {activeSection === 'projects' && (
            <>
              <AdminCard
                title="Projects & Home Growth Proof"
                subtitle="Every edit here updates the Home Page swipe carousel, /projects, and /projects/[slug] live!"
                action={
                  <button
                    type="button"
                    onClick={() => {
                      const nextIdx = content.projects?.items?.length || 0
                      setPath('projects', 'items', [
                        ...(content.projects?.items || []),
                        {
                          id: String(Date.now()),
                          slug: `project-${Date.now()}`,
                          title: 'New Growth Campaign',
                          client: 'Client Name',
                          category: 'Brand Strategy',
                          description: '',
                          fullDescription: '',
                          challenge: '',
                          objectives: [],
                          services: [],
                          industry: '',
                          timeline: '',
                          tools: [],
                          image: '',
                          coverImage: '',
                          video: '',
                          verticalReels: [],
                          horizontalReels: [],
                          gallery: [],
                          results: [],
                          trajectoryMeta: '',
                          revenueTrajectory: [],
                          featured: false,
                        },
                      ])
                      setExpandedProject(nextIdx)
                    }}
                    className="lando-pill"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Project
                  </button>
                }
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Home Section Label" value={content.projects?.sectionLabel} onChange={(v) => setPath('projects', 'sectionLabel', v)} />
                  <Field label="/projects Page Title" value={content.projects?.title} onChange={(v) => setPath('projects', 'title', v)} />
                </div>
                <Field label="/projects Intro Copy" value={content.projects?.description} onChange={(v) => setPath('projects', 'description', v)} multiline rows={2} />
              </AdminCard>

              <div className="space-y-4">
                {(content.projects?.items || []).map((proj: any, idx: number) => {
                  const isOpen = expandedProject === idx
                  return (
                    <div key={proj.id || idx} className="bg-white rounded-2xl border border-[#141812]/15 overflow-hidden shadow-sm">
                      <button
                        type="button"
                        onClick={() => setExpandedProject(isOpen ? -1 : idx)}
                        className="w-full px-6 py-4 flex items-center justify-between gap-4 bg-[#141812] text-white text-left"
                      >
                        <div className="min-w-0">
                          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#D2FF00] block">
                            Project {idx + 1} • {proj.client || 'Untitled'}
                          </span>
                          <span className="font-display font-bold uppercase text-lg truncate block">
                            {proj.title || 'New Project'}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <span className="hidden sm:inline text-[10px] uppercase tracking-[0.12em] text-white/55">
                            {(proj.verticalReels || []).length} Reels • {(proj.horizontalReels || []).length} Films • {(proj.gallery || []).length} Posts
                          </span>
                          {isOpen ? <ChevronUp className="w-5 h-5 text-[#D2FF00]" /> : <ChevronDown className="w-5 h-5 text-white/70" />}
                        </div>
                      </button>

                      {isOpen && (
                        <div className="p-6 space-y-6">
                          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#141812]/10">
                            <label className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] cursor-pointer">
                              <input
                                type="checkbox"
                                checked={!!proj.featured}
                                onChange={(e) => updateProject(idx, { featured: e.target.checked })}
                                className="w-4 h-4 accent-[#141812]"
                              />
                              Featured Project
                            </label>
                            <button
                              type="button"
                              onClick={() => {
                                if (!confirm(`Delete project "${proj.title}"?`)) return
                                setPath(
                                  'projects',
                                  'items',
                                  content.projects.items.filter((_: any, i: number) => i !== idx)
                                )
                              }}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-50 text-red-600 text-xs font-bold hover:bg-red-100"
                            >
                              <Trash2 className="w-3.5 h-3.5" /> Delete Project
                            </button>
                          </div>

                          <div className="grid sm:grid-cols-2 gap-4">
                            <Field label="Project Title" value={proj.title} onChange={(v) => updateProject(idx, { title: v })} />
                            <Field label="Client Name" value={proj.client} onChange={(v) => updateProject(idx, { client: v })} />
                            <Field label="URL Slug" value={proj.slug} onChange={(v) => updateProject(idx, { slug: v.toLowerCase().replace(/\s+/g, '-') })} />
                            <Field label="Category" value={proj.category} onChange={(v) => updateProject(idx, { category: v })} />
                            <Field label="Industry" value={proj.industry} onChange={(v) => updateProject(idx, { industry: v })} />
                            <Field label="Timeline" value={proj.timeline} onChange={(v) => updateProject(idx, { timeline: v })} />
                          </div>

                          <Field label="Short Summary (Home & Card)" value={proj.description} onChange={(v) => updateProject(idx, { description: v })} multiline rows={2} />
                          <Field label="Full Overview" value={proj.fullDescription} onChange={(v) => updateProject(idx, { fullDescription: v })} multiline rows={4} />
                          <Field label="Business Challenge" value={proj.challenge} onChange={(v) => updateProject(idx, { challenge: v })} multiline rows={3} />

                          <div className="grid sm:grid-cols-2 gap-4">
                            <MediaUrlUpload label="Cover Image" value={proj.coverImage || proj.image} onChange={(v) => updateProject(idx, { coverImage: v, image: v })} />
                            <div className="space-y-4">
                              <TagListEditor label="Results Achieved" items={proj.results || []} onChange={(v) => updateProject(idx, { results: v })} placeholder="e.g. 450% Monthly Growth" />
                              <TagListEditor label="Goals & Objectives" items={proj.objectives || []} onChange={(v) => updateProject(idx, { objectives: v })} />
                            </div>
                          </div>

                          <div className="grid sm:grid-cols-2 gap-4">
                            <TagListEditor label="Services / Channels" items={proj.services || []} onChange={(v) => updateProject(idx, { services: v })} />
                            <TagListEditor label="Tools Used" items={proj.tools || []} onChange={(v) => updateProject(idx, { tools: v })} />
                          </div>

                          {/* Revenue Trajectory Editor */}
                          <div className="p-4 rounded-2xl bg-[#141812] text-white space-y-4">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div>
                                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#D2FF00]">
                                  Revenue Trajectory Bars (Home Carousel)
                                </p>
                                <p className="text-[11px] text-white/55">Optional visual growth bars shown for this project on the Home Page</p>
                              </div>
                              <button
                                type="button"
                                onClick={() =>
                                  updateProject(idx, {
                                    revenueTrajectory: [
                                      ...(proj.revenueTrajectory || []),
                                      { stage: 'Milestone', amount: '₹10L', sub: '', pct: 60, accent: false },
                                    ],
                                  })
                                }
                                className="px-3 py-1.5 rounded-lg bg-[#D2FF00] text-[#141812] text-[10px] font-extrabold uppercase tracking-[0.1em] inline-flex items-center gap-1"
                              >
                                <Plus className="w-3.5 h-3.5" /> Add Bar
                              </button>
                            </div>
                            <input
                              type="text"
                              value={proj.trajectoryMeta || ''}
                              onChange={(e) => updateProject(idx, { trajectoryMeta: e.target.value })}
                              placeholder="Top right meta (e.g. 40 → 150 Seats • 3 Outlets)"
                              className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/15 text-xs text-white placeholder:text-white/40"
                            />
                            {(proj.revenueTrajectory || []).map((bar: any, bi: number) => (
                              <div key={bi} className="grid grid-cols-2 sm:grid-cols-12 gap-2 items-end p-3 rounded-xl bg-white/5 border border-white/10">
                                <input
                                  value={bar.stage || ''}
                                  onChange={(e) => {
                                    const next = [...proj.revenueTrajectory]
                                    next[bi] = { ...next[bi], stage: e.target.value }
                                    updateProject(idx, { revenueTrajectory: next })
                                  }}
                                  placeholder="Stage"
                                  className="sm:col-span-3 px-2.5 py-2 rounded-lg bg-white/10 text-xs text-white"
                                />
                                <input
                                  value={bar.amount || ''}
                                  onChange={(e) => {
                                    const next = [...proj.revenueTrajectory]
                                    next[bi] = { ...next[bi], amount: e.target.value }
                                    updateProject(idx, { revenueTrajectory: next })
                                  }}
                                  placeholder="₹22L"
                                  className="sm:col-span-2 px-2.5 py-2 rounded-lg bg-white/10 text-xs text-white"
                                />
                                <input
                                  value={bar.sub || ''}
                                  onChange={(e) => {
                                    const next = [...proj.revenueTrajectory]
                                    next[bi] = { ...next[bi], sub: e.target.value }
                                    updateProject(idx, { revenueTrajectory: next })
                                  }}
                                  placeholder="Short note"
                                  className="sm:col-span-3 px-2.5 py-2 rounded-lg bg-white/10 text-xs text-white"
                                />
                                <input
                                  type="number"
                                  min={5}
                                  max={100}
                                  value={bar.pct ?? 50}
                                  onChange={(e) => {
                                    const next = [...proj.revenueTrajectory]
                                    next[bi] = { ...next[bi], pct: Number(e.target.value) }
                                    updateProject(idx, { revenueTrajectory: next })
                                  }}
                                  placeholder="%"
                                  className="sm:col-span-2 px-2.5 py-2 rounded-lg bg-white/10 text-xs text-white"
                                />
                                <div className="sm:col-span-2 flex items-center justify-end gap-2">
                                  <label className="text-[10px] flex items-center gap-1 cursor-pointer">
                                    <input
                                      type="checkbox"
                                      checked={!!bar.accent}
                                      onChange={(e) => {
                                        const next = [...proj.revenueTrajectory]
                                        next[bi] = { ...next[bi], accent: e.target.checked }
                                        updateProject(idx, { revenueTrajectory: next })
                                      }}
                                    />
                                    Lime
                                  </label>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateProject(idx, {
                                        revenueTrajectory: proj.revenueTrajectory.filter((_: any, i: number) => i !== bi),
                                      })
                                    }
                                    className="text-red-400 hover:text-red-300"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>

                          {/* Vertical Reels Manager */}
                          <div className="p-4 rounded-2xl bg-[#F5F5F0] border border-[#141812]/10 space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-[11px] font-bold uppercase tracking-[0.14em]">
                                Vertical Reels 9:16 ({(proj.verticalReels || []).length})
                              </span>
                              <div className="flex gap-2">
                                <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#D2FF00] text-[#141812] text-[10px] font-extrabold uppercase tracking-[0.1em]">
                                  {bulkUploading === `v-${idx}` ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
                                  Upload Reels
                                  <input
                                    type="file"
                                    accept="video/*"
                                    multiple
                                    className="hidden"
                                    onChange={(e) =>
                                      handleMultiVideoUpload(`v-${idx}`, e.target.files, (urls) =>
                                        updateProject(idx, {
                                          verticalReels: [
                                            ...(proj.verticalReels || []),
                                            ...urls.map((u) => ({ url: u, caption: '' })),
                                          ],
                                        })
                                      )
                                    }
                                  />
                                </label>
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateProject(idx, {
                                      verticalReels: [...(proj.verticalReels || []), { url: '', caption: '' }],
                                    })
                                  }
                                  className="px-3 py-1.5 rounded-lg bg-[#141812] text-white text-[10px] font-bold uppercase"
                                >
                                  + URL
                                </button>
                              </div>
                            </div>
                            <div className="space-y-2">
                              {(proj.verticalReels || []).map((r: any, ri: number) => {
                                const url = typeof r === 'string' ? r : r?.url || ''
                                return (
                                  <div key={ri} className="flex gap-2 items-center">
                                    <input
                                      value={url}
                                      onChange={(e) => {
                                        const next = [...proj.verticalReels]
                                        next[ri] = typeof r === 'string' ? { url: e.target.value, caption: '' } : { ...r, url: e.target.value }
                                        updateProject(idx, { verticalReels: next })
                                      }}
                                      placeholder="Cloudinary video URL"
                                      className="flex-1 px-3 py-2 rounded-lg bg-white border border-[#141812]/15 text-xs"
                                    />
                                    <button
                                      type="button"
                                      onClick={() =>
                                        updateProject(idx, {
                                          verticalReels: proj.verticalReels.filter((_: any, i: number) => i !== ri),
                                        })
                                      }
                                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                  </div>
                                )
                              })}
                            </div>
                          </div>

                          {/* Horizontal Films Manager */}
                          <div className="p-4 rounded-2xl bg-[#F5F5F0] border border-[#141812]/10 space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-[11px] font-bold uppercase tracking-[0.14em]">
                                Horizontal Films 16:9 ({(proj.horizontalReels || []).length})
                              </span>
                              <div className="flex gap-2">
                                <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#D2FF00] text-[#141812] text-[10px] font-extrabold uppercase tracking-[0.1em]">
                                  {bulkUploading === `h-${idx}` ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
                                  Upload Films
                                  <input
                                    type="file"
                                    accept="video/*"
                                    multiple
                                    className="hidden"
                                    onChange={(e) =>
                                      handleMultiVideoUpload(`h-${idx}`, e.target.files, (urls) =>
                                        updateProject(idx, {
                                          horizontalReels: [
                                            ...(proj.horizontalReels || []),
                                            ...urls.map((u) => ({ url: u, caption: '' })),
                                          ],
                                        })
                                      )
                                    }
                                  />
                                </label>
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateProject(idx, {
                                      horizontalReels: [...(proj.horizontalReels || []), { url: '', caption: '' }],
                                    })
                                  }
                                  className="px-3 py-1.5 rounded-lg bg-[#141812] text-white text-[10px] font-bold uppercase"
                                >
                                  + URL
                                </button>
                              </div>
                            </div>
                            <div className="space-y-2">
                              {(proj.horizontalReels || []).map((r: any, ri: number) => {
                                const url = typeof r === 'string' ? r : r?.url || ''
                                return (
                                  <div key={ri} className="flex gap-2 items-center">
                                    <input
                                      value={url}
                                      onChange={(e) => {
                                        const next = [...proj.horizontalReels]
                                        next[ri] = typeof r === 'string' ? { url: e.target.value, caption: '' } : { ...r, url: e.target.value }
                                        updateProject(idx, { horizontalReels: next })
                                      }}
                                      placeholder="Cloudinary video URL"
                                      className="flex-1 px-3 py-2 rounded-lg bg-white border border-[#141812]/15 text-xs"
                                    />
                                    <button
                                      type="button"
                                      onClick={() =>
                                        updateProject(idx, {
                                          horizontalReels: proj.horizontalReels.filter((_: any, i: number) => i !== ri),
                                        })
                                      }
                                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                  </div>
                                )
                              })}
                            </div>
                          </div>

                          {/* Creatives Gallery Manager */}
                          <div className="p-4 rounded-2xl bg-[#F5F5F0] border border-[#141812]/10 space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-[11px] font-bold uppercase tracking-[0.14em]">
                                Creatives &amp; Posts ({(proj.gallery || []).length})
                              </span>
                              <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#D2FF00] text-[#141812] text-[10px] font-extrabold uppercase tracking-[0.1em]">
                                {bulkUploading === `g-${idx}` ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
                                Upload Images
                                <input
                                  type="file"
                                  accept="image/*"
                                  multiple
                                  className="hidden"
                                  onChange={(e) =>
                                    handleMultiImageUpload(`g-${idx}`, e.target.files, (urls) =>
                                      updateProject(idx, { gallery: [...(proj.gallery || []), ...urls] })
                                    )
                                  }
                                />
                              </label>
                            </div>
                            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                              {(proj.gallery || []).map((img: string, gi: number) => (
                                <div key={gi} className="relative aspect-[4/5] rounded-xl overflow-hidden bg-[#141812] group">
                                  <img src={img} alt="" className="w-full h-full object-cover" />
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateProject(idx, {
                                        gallery: proj.gallery.filter((_: any, i: number) => i !== gi),
                                      })
                                    }
                                    className="absolute top-1.5 right-1.5 w-6 h-6 rounded-md bg-red-600 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                                  >
                                    <Trash2 className="w-3 h-3" />
                                  </button>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </>
          )}

          {/* 5. SOCIALS DECK */}
          {activeSection === 'socials' && (
            <>
              <AdminCard title="Socials Section Headings" subtitle="Matches the fanned deck section on the home page">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Top Bold Heading" value={content.contentShowcase?.titleTop} onChange={(v) => setPath('contentShowcase', 'titleTop', v)} />
                  <Field label="Bottom Serif Italic" value={content.contentShowcase?.titleBottom} onChange={(v) => setPath('contentShowcase', 'titleBottom', v)} />
                </div>
                <Field label="Follow Tagline Below Deck" value={content.contentShowcase?.followText} onChange={(v) => setPath('contentShowcase', 'followText', v)} />
              </AdminCard>

              <AdminCard
                title={`Vertical Reels (${(content.contentShowcase?.verticalReels || []).length})`}
                subtitle="Shown exclusively in the Home Page WHAT'S UP on socials fanned deck (no posts or horizontal videos)"
                action={
                  <label className="cursor-pointer lando-pill">
                    {bulkUploading === 'sc-v' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
                    Upload Reel
                    <input
                      type="file"
                      accept="video/*"
                      multiple
                      className="hidden"
                      onChange={(e) =>
                        handleMultiVideoUpload('sc-v', e.target.files, (urls) =>
                          setPath('contentShowcase', 'verticalReels', [
                            ...(content.contentShowcase?.verticalReels || []),
                            ...urls.map((u) => ({ url: u, caption: '' })),
                          ])
                        )
                      }
                    />
                  </label>
                }
              >
                <div className="space-y-2">
                  {(content.contentShowcase?.verticalReels || []).map((r: any, i: number) => (
                    <div key={i} className="flex gap-2 items-center">
                      <input
                        value={typeof r === 'string' ? r : r?.url || ''}
                        onChange={(e) => {
                          const next = [...content.contentShowcase.verticalReels]
                          next[i] = typeof r === 'string' ? { url: e.target.value } : { ...r, url: e.target.value }
                          setPath('contentShowcase', 'verticalReels', next)
                        }}
                        className="flex-1 px-3 py-2 rounded-xl bg-[#F5F5F0] border border-[#141812]/15 text-xs"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setPath(
                            'contentShowcase',
                            'verticalReels',
                            content.contentShowcase.verticalReels.filter((_: any, idx: number) => idx !== i)
                          )
                        }
                        className="p-2 text-red-500"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                  {(content.contentShowcase?.verticalReels || []).length === 0 && (
                    <p className="text-xs text-[#555550]">
                      Currently pulling reels &amp; creatives directly from your Projects automatically.
                    </p>
                  )}
                </div>
              </AdminCard>
            </>
          )}

          {/* 6. PLAYBOOK / SERVICES */}
          {activeSection === 'services' && (
            <AdminCard
              title="Campaign Playbook (Services)"
              subtitle="Edit section headings, outcomes, stages, and deliverable chips"
              action={
                <button
                  type="button"
                  onClick={() =>
                    setPath('services', 'items', [
                      ...(content.services?.items || []),
                      {
                        title: 'New Capability',
                        desc: 'Short description.',
                        outcome: 'Measurable Outcome',
                        stage: 'Growth & Scale',
                        deliverables: ['Strategy', 'Execution'],
                      },
                    ])
                  }
                  className="lando-pill"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Service
                </button>
              }
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Section Label (Left)" value={content.services?.sectionLabel} onChange={(v) => setPath('services', 'sectionLabel', v)} />
                <Field label="Section Tag (Right)" value={content.services?.sectionRight} onChange={(v) => setPath('services', 'sectionRight', v)} />
              </div>
              <div className="space-y-4">
                {(content.services?.items || []).map((svc: any, i: number) => (
                  <div key={i} className="p-5 rounded-xl bg-[#F5F5F0] border border-[#141812]/10 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#555550]">
                        Playbook {String(i + 1).padStart(2, '0')}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setPath(
                            'services',
                            'items',
                            content.services.items.filter((_: any, idx: number) => idx !== i)
                          )
                        }
                        className="text-red-500"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="grid sm:grid-cols-3 gap-3">
                      <Field
                        label="Service Title"
                        value={svc.title}
                        onChange={(v) => {
                          const next = [...content.services.items]
                          next[i] = { ...next[i], title: v }
                          setPath('services', 'items', next)
                        }}
                      />
                      <Field
                        label="Big Outcome KPI"
                        value={svc.outcome}
                        onChange={(v) => {
                          const next = [...content.services.items]
                          next[i] = { ...next[i], outcome: v }
                          setPath('services', 'items', next)
                        }}
                      />
                      <Field
                        label="Stage Tag"
                        value={svc.stage}
                        onChange={(v) => {
                          const next = [...content.services.items]
                          next[i] = { ...next[i], stage: v }
                          setPath('services', 'items', next)
                        }}
                      />
                    </div>
                    <Field
                      label="Description"
                      value={svc.desc}
                      onChange={(v) => {
                        const next = [...content.services.items]
                        next[i] = { ...next[i], desc: v }
                        setPath('services', 'items', next)
                      }}
                    />
                    <TagListEditor
                      label="Deliverable Chips"
                      items={svc.deliverables || []}
                      onChange={(vals) => {
                        const next = [...content.services.items]
                        next[i] = { ...next[i], deliverables: vals }
                        setPath('services', 'items', next)
                      }}
                    />
                  </div>
                ))}
              </div>
            </AdminCard>
          )}

          {/* 7. DISCIPLINES / PILLARS */}
          {activeSection === 'pillars' && (
            <AdminCard
              title="Disciplines & Strategic Pillars"
              subtitle="4-column typographic capability matrix"
              action={
                <button
                  type="button"
                  onClick={() =>
                    setPath('pillars', 'items', [
                      ...(content.pillars?.items || []),
                      { code: 'V', title: 'New Pillar', items: ['Item 1'] },
                    ])
                  }
                  className="lando-pill"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Pillar
                </button>
              }
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Section Label (Left)" value={content.pillars?.sectionLabel} onChange={(v) => setPath('pillars', 'sectionLabel', v)} />
                <Field label="Section Tag (Right)" value={content.pillars?.sectionRight} onChange={(v) => setPath('pillars', 'sectionRight', v)} />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {(content.pillars?.items || []).map((pillar: any, i: number) => (
                  <div key={i} className="p-4 rounded-xl bg-[#F5F5F0] border border-[#141812]/10 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#555550]">
                        Pillar {pillar.code}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setPath(
                            'pillars',
                            'items',
                            content.pillars.items.filter((_: any, idx: number) => idx !== i)
                          )
                        }
                        className="text-red-500"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      <Field
                        label="Code"
                        value={pillar.code}
                        onChange={(v) => {
                          const next = [...content.pillars.items]
                          next[i] = { ...next[i], code: v }
                          setPath('pillars', 'items', next)
                        }}
                      />
                      <div className="col-span-3">
                        <Field
                          label="Pillar Title"
                          value={pillar.title}
                          onChange={(v) => {
                            const next = [...content.pillars.items]
                            next[i] = { ...next[i], title: v }
                            setPath('pillars', 'items', next)
                          }}
                        />
                      </div>
                    </div>
                    <TagListEditor
                      label="Skills / Items"
                      items={pillar.items || []}
                      onChange={(vals) => {
                        const next = [...content.pillars.items]
                        next[i] = { ...next[i], items: vals }
                        setPath('pillars', 'items', next)
                      }}
                    />
                  </div>
                ))}
              </div>
            </AdminCard>
          )}

          {/* 8. GROWTH OS / WORKFLOW */}
          {activeSection === 'workflow' && (
            <AdminCard
              title="Growth Operating System (Workflow)"
              subtitle="Interactive step-by-step process with animated lime rail"
              action={
                <button
                  type="button"
                  onClick={() =>
                    setPath('workflow', 'phases', [
                      ...(content.workflow?.phases || []),
                      {
                        num: String((content.workflow?.phases?.length || 0) + 1).padStart(2, '0'),
                        title: 'New Step',
                        subtitle: 'Step Heading',
                        desc: '',
                        deliverables: [],
                      },
                    ])
                  }
                  className="lando-pill"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Phase
                </button>
              }
            >
              <Field label="Section Label (Left)" value={content.workflow?.sectionLabel} onChange={(v) => setPath('workflow', 'sectionLabel', v)} />
              <div className="space-y-4">
                {(content.workflow?.phases || []).map((ph: any, i: number) => (
                  <div key={i} className="p-5 rounded-xl bg-[#F5F5F0] border border-[#141812]/10 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#555550]">
                        Phase {ph.num}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setPath(
                            'workflow',
                            'phases',
                            content.workflow.phases.filter((_: any, idx: number) => idx !== i)
                          )
                        }
                        className="text-red-500"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="grid sm:grid-cols-4 gap-3">
                      <Field
                        label="Num"
                        value={ph.num}
                        onChange={(v) => {
                          const next = [...content.workflow.phases]
                          next[i] = { ...next[i], num: v }
                          setPath('workflow', 'phases', next)
                        }}
                      />
                      <Field
                        label="Tab Title"
                        value={ph.title}
                        onChange={(v) => {
                          const next = [...content.workflow.phases]
                          next[i] = { ...next[i], title: v }
                          setPath('workflow', 'phases', next)
                        }}
                      />
                      <div className="sm:col-span-2">
                        <Field
                          label="Subtitle Heading"
                          value={ph.subtitle}
                          onChange={(v) => {
                            const next = [...content.workflow.phases]
                            next[i] = { ...next[i], subtitle: v }
                            setPath('workflow', 'phases', next)
                          }}
                        />
                      </div>
                    </div>
                    <Field
                      label="Description"
                      value={ph.desc}
                      multiline
                      rows={2}
                      onChange={(v) => {
                        const next = [...content.workflow.phases]
                        next[i] = { ...next[i], desc: v }
                        setPath('workflow', 'phases', next)
                      }}
                    />
                    <TagListEditor
                      label="Deliverables"
                      items={ph.deliverables || []}
                      onChange={(vals) => {
                        const next = [...content.workflow.phases]
                        next[i] = { ...next[i], deliverables: vals }
                        setPath('workflow', 'phases', next)
                      }}
                    />
                  </div>
                ))}
              </div>
            </AdminCard>
          )}

          {/* 9. TRACK RECORD / TIMELINE */}
          {activeSection === 'timeline' && (
            <AdminCard
              title="Track Record (Timeline)"
              subtitle="Career roles and education displayed in the hairline ledger"
              action={
                <button
                  type="button"
                  onClick={() =>
                    setPath('timeline', 'items', [
                      ...(content.timeline?.items || []),
                      { year: '2026', type: 'job', title: 'New Role', subtitle: 'Company', description: '' },
                    ])
                  }
                  className="lando-pill"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Entry
                </button>
              }
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Section Label (Left)" value={content.timeline?.sectionLabel} onChange={(v) => setPath('timeline', 'sectionLabel', v)} />
                <Field label="Section Tag (Right)" value={content.timeline?.sectionRight} onChange={(v) => setPath('timeline', 'sectionRight', v)} />
              </div>
              <div className="space-y-4">
                {(content.timeline?.items || []).map((item: any, i: number) => (
                  <div key={i} className="p-4 rounded-xl bg-[#F5F5F0] border border-[#141812]/10 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#555550]">
                        Entry {i + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setPath(
                            'timeline',
                            'items',
                            content.timeline.items.filter((_: any, idx: number) => idx !== i)
                          )
                        }
                        className="text-red-500"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="grid sm:grid-cols-4 gap-3">
                      <Field
                        label="Year"
                        value={item.year}
                        onChange={(v) => {
                          const next = [...content.timeline.items]
                          next[i] = { ...next[i], year: v }
                          setPath('timeline', 'items', next)
                        }}
                      />
                      <Field
                        label="Role / Title"
                        value={item.title}
                        onChange={(v) => {
                          const next = [...content.timeline.items]
                          next[i] = { ...next[i], title: v }
                          setPath('timeline', 'items', next)
                        }}
                      />
                      <div className="sm:col-span-2">
                        <Field
                          label="Company / Institute"
                          value={item.subtitle}
                          onChange={(v) => {
                            const next = [...content.timeline.items]
                            next[i] = { ...next[i], subtitle: v }
                            setPath('timeline', 'items', next)
                          }}
                        />
                      </div>
                    </div>
                    <Field
                      label="Description"
                      value={item.description}
                      onChange={(v) => {
                        const next = [...content.timeline.items]
                        next[i] = { ...next[i], description: v }
                        setPath('timeline', 'items', next)
                      }}
                    />
                  </div>
                ))}
              </div>
            </AdminCard>
          )}

          {/* 10. CLIENT NOTES / TESTIMONIALS */}
          {activeSection === 'testimonials' && (
            <AdminCard
              title="Client Notes (Testimonials)"
              subtitle="Toggle visibility off anytime until you add verified client quotes"
              action={
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPath('testimonials', 'enabled', content.testimonials?.enabled === false)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-[0.08em] ${
                      content.testimonials?.enabled !== false
                        ? 'bg-[#141812] text-[#D2FF00]'
                        : 'bg-[#EAEAE2] text-[#555550]'
                    }`}
                  >
                    {content.testimonials?.enabled !== false ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    <span>{content.testimonials?.enabled !== false ? 'Visible' : 'Hidden'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setPath('testimonials', 'items', [
                        ...(content.testimonials?.items || []),
                        { name: 'Client Name', role: 'Founder, Brand', text: 'Quote goes here.', profileImage: '' },
                      ])
                    }
                    className="lando-pill"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Quote
                  </button>
                </div>
              }
            >
              <Field label="Section Label" value={content.testimonials?.sectionLabel} onChange={(v) => setPath('testimonials', 'sectionLabel', v)} />
              <div className="space-y-4">
                {(content.testimonials?.items || []).map((t: any, i: number) => (
                  <div key={i} className="p-4 rounded-xl bg-[#F5F5F0] border border-[#141812]/10 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#555550]">
                        Quote {i + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setPath(
                            'testimonials',
                            'items',
                            content.testimonials.items.filter((_: any, idx: number) => idx !== i)
                          )
                        }
                        className="text-red-500"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-3">
                      <Field
                        label="Client Name"
                        value={t.name}
                        onChange={(v) => {
                          const next = [...content.testimonials.items]
                          next[i] = { ...next[i], name: v }
                          setPath('testimonials', 'items', next)
                        }}
                      />
                      <Field
                        label="Role & Brand"
                        value={t.role}
                        onChange={(v) => {
                          const next = [...content.testimonials.items]
                          next[i] = { ...next[i], role: v }
                          setPath('testimonials', 'items', next)
                        }}
                      />
                    </div>
                    <Field
                      label="Quote Text"
                      value={t.text}
                      multiline
                      rows={2}
                      onChange={(v) => {
                        const next = [...content.testimonials.items]
                        next[i] = { ...next[i], text: v }
                        setPath('testimonials', 'items', next)
                      }}
                    />
                  </div>
                ))}
              </div>
            </AdminCard>
          )}

          {/* 11. FOOTER & CONTACT */}
          {activeSection === 'contact' && (
            <>
              <AdminCard title="Identity & Contact Settings" subtitle="Used across Hero, Header, Footer, and Enquiry Modal">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Your Name" value={content.settings?.siteName} onChange={(v) => setPath('settings', 'siteName', v)} />
                  <Field label="Site Role / Title" value={content.settings?.siteTitle} onChange={(v) => setPath('settings', 'siteTitle', v)} />
                  <Field label="Email" value={content.settings?.email} onChange={(v) => setPath('settings', 'email', v)} />
                  <Field label="Phone" value={content.settings?.phone} onChange={(v) => setPath('settings', 'phone', v)} />
                </div>
                <Field label="Location" value={content.settings?.location} onChange={(v) => setPath('settings', 'location', v)} />
              </AdminCard>

              <AdminCard title="Notched Footer Headline (3 Lines)" subtitle="Giant stacked headline centered inside the neon lime footer">
                <div className="grid sm:grid-cols-3 gap-4">
                  <Field label="Line 1 (White)" value={content.contact?.footerHeadline?.line1} onChange={(v) => setNested('contact', 'footerHeadline', 'line1', v)} />
                  <Field label="Line 2 (Neon Lime)" value={content.contact?.footerHeadline?.line2} onChange={(v) => setNested('contact', 'footerHeadline', 'line2', v)} />
                  <Field label="Line 3 (White)" value={content.contact?.footerHeadline?.line3} onChange={(v) => setNested('contact', 'footerHeadline', 'line3', v)} />
                </div>
              </AdminCard>

              <AdminCard
                title="Social Links"
                subtitle="Shown under the Socials Deck, inside the Menu Drawer, and in the Footer"
                action={
                  <button
                    type="button"
                    onClick={() =>
                      setPath('contact', 'socials', [
                        ...(content.contact?.socials || []),
                        { icon: 'Link', label: 'New Link', url: 'https://' },
                      ])
                    }
                    className="lando-pill"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Link
                  </button>
                }
              >
                <div className="space-y-3">
                  {(content.contact?.socials || []).map((s: any, i: number) => (
                    <div key={i} className="grid sm:grid-cols-12 gap-2 items-end">
                      <div className="sm:col-span-4">
                        <Field
                          label="Label"
                          value={s.label}
                          onChange={(v) => {
                            const next = [...content.contact.socials]
                            next[i] = { ...next[i], label: v }
                            setPath('contact', 'socials', next)
                          }}
                        />
                      </div>
                      <div className="sm:col-span-7">
                        <Field
                          label="URL"
                          value={s.url}
                          onChange={(v) => {
                            const next = [...content.contact.socials]
                            next[i] = { ...next[i], url: v }
                            setPath('contact', 'socials', next)
                          }}
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setPath(
                            'contact',
                            'socials',
                            content.contact.socials.filter((_: any, idx: number) => idx !== i)
                          )
                        }
                        className="sm:col-span-1 h-10 rounded-xl border border-red-200 bg-red-50 text-red-600 flex items-center justify-center"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </AdminCard>
            </>
          )}

          {/* 12. BACKUP & SYNC */}
          {activeSection === 'backup' && (
            <AdminCard title="Backup, Restore & Sync" subtitle="Your saved content.json stays completely safe on disk">
              <div className="grid sm:grid-cols-3 gap-4">
                <button
                  type="button"
                  onClick={handleExport}
                  className="p-5 rounded-2xl bg-[#F5F5F0] border border-[#141812]/15 hover:border-[#141812] text-left space-y-2"
                >
                  <Download className="w-5 h-5 text-[#141812]" />
                  <p className="font-display font-bold uppercase text-sm">Export Backup JSON</p>
                  <p className="text-xs text-[#555550]">Download full copy of all saved data.</p>
                </button>

                <label className="cursor-pointer p-5 rounded-2xl bg-[#F5F5F0] border border-[#141812]/15 hover:border-[#141812] text-left space-y-2">
                  <Upload className="w-5 h-5 text-[#141812]" />
                  <p className="font-display font-bold uppercase text-sm">Import Backup JSON</p>
                  <p className="text-xs text-[#555550]">Restore from a downloaded backup file.</p>
                  <input type="file" accept="application/json" onChange={handleImport} className="hidden" />
                </label>

                <button
                  type="button"
                  onClick={handleReloadFromFile}
                  className="p-5 rounded-2xl bg-[#F5F5F0] border border-[#141812]/15 hover:border-[#141812] text-left space-y-2"
                >
                  <RefreshCw className="w-5 h-5 text-[#141812]" />
                  <p className="font-display font-bold uppercase text-sm">Reload From Disk</p>
                  <p className="text-xs text-[#555550]">Re-read latest `public/data/content.json`.</p>
                </button>
              </div>
              <div className="p-4 rounded-xl bg-[#141812] text-white/80 text-xs leading-relaxed">
                <span className="text-[#D2FF00] font-bold uppercase tracking-[0.12em]">Safe Local Mode:</span>{' '}
                Clicking <strong className="text-white">Save Locally</strong> updates <code className="text-[#D2FF00]">src/data/content.json</code> and <code className="text-[#D2FF00]">public/data/content.json</code> right on your PC — without pushing to GitHub or changing your live Vercel site.
              </div>
            </AdminCard>
          )}
        </main>
      </div>
    </div>
  )
}
