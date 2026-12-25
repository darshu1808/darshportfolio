'use client'
import React, { useState } from 'react'
import { Loader2, Plus, Trash2, Upload, X } from 'lucide-react'

const CLOUDINARY_CLOUD_NAME = 'dgkyqmres'

export async function uploadToCloudinary(file: File, resourceType: 'video' | 'image'): Promise<string> {
  const formData = new FormData()
  formData.append('file', file)
  formData.append('upload_preset', 'portfolio_unsigned')
  formData.append('cloud_name', CLOUDINARY_CLOUD_NAME)

  const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/${resourceType}/upload`, {
    method: 'POST',
    body: formData,
  })
  if (!res.ok) throw new Error('Cloudinary upload failed')
  const data = await res.json()
  return data.secure_url
}

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result || ''))
    reader.onerror = () => reject(new Error('Failed to read file'))
    reader.readAsDataURL(file)
  })
}

export function AdminCard({
  title,
  subtitle,
  action,
  children,
}: {
  title: string
  subtitle?: string
  action?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div className="bg-white rounded-2xl border border-[#141812]/12 shadow-[0_6px_24px_rgba(20,24,18,0.04)] p-6 sm:p-7 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#141812]/10">
        <div>
          <h3 className="font-display font-bold uppercase text-lg sm:text-xl tracking-[-0.02em] text-[#141812]">
            {title}
          </h3>
          {subtitle && <p className="text-xs text-[#555550] mt-0.5">{subtitle}</p>}
        </div>
        {action}
      </div>
      {children}
    </div>
  )
}

export function Field({
  label,
  value,
  onChange,
  placeholder,
  multiline = false,
  rows = 3,
  type = 'text',
}: {
  label: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
  multiline?: boolean
  rows?: number
  type?: string
}) {
  const cls =
    'w-full px-3.5 py-2.5 rounded-xl bg-[#F5F5F0] border border-[#141812]/15 text-[#141812] placeholder:text-[#555550]/60 text-sm focus:border-[#141812] focus:bg-white focus:outline-none transition-colors'
  return (
    <label className="block space-y-1.5">
      <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#555550]">
        {label}
      </span>
      {multiline ? (
        <textarea
          rows={rows}
          value={value ?? ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`${cls} resize-y`}
        />
      ) : (
        <input
          type={type}
          value={value ?? ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={cls}
        />
      )}
    </label>
  )
}

export function TagListEditor({
  label,
  items,
  onChange,
  placeholder = 'Add item and press Enter',
}: {
  label: string
  items: string[]
  onChange: (next: string[]) => void
  placeholder?: string
}) {
  const [draft, setDraft] = useState('')
  const safe = Array.isArray(items) ? items : []

  const addItem = () => {
    const trimmed = draft.trim()
    if (!trimmed) return
    onChange([...safe, trimmed])
    setDraft('')
  }

  return (
    <div className="space-y-2">
      <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#555550] block">
        {label}
      </span>
      {safe.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {safe.map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141812] text-[#D2FF00] text-xs font-semibold"
            >
              <span>{item}</span>
              <button
                type="button"
                onClick={() => onChange(safe.filter((_, idx) => idx !== i))}
                className="text-white/70 hover:text-white"
                aria-label="Remove"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </span>
          ))}
        </div>
      )}
      <div className="flex gap-2">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault()
              addItem()
            }
          }}
          placeholder={placeholder}
          className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#F5F5F0] border border-[#141812]/15 text-sm text-[#141812] focus:border-[#141812] focus:bg-white focus:outline-none"
        />
        <button
          type="button"
          onClick={addItem}
          className="px-4 py-2.5 rounded-xl bg-[#D2FF00] hover:bg-[#C4EE00] text-[#141812] text-xs font-extrabold uppercase tracking-[0.08em] inline-flex items-center gap-1"
        >
          <Plus className="w-3.5 h-3.5" />
          Add
        </button>
      </div>
    </div>
  )
}

export function MediaUrlUpload({
  label,
  value,
  onChange,
  resourceType = 'image',
  allowDataUrl = true,
  previewClass = 'h-36',
}: {
  label: string
  value: string
  onChange: (url: string) => void
  resourceType?: 'image' | 'video'
  allowDataUrl?: boolean
  previewClass?: string
}) {
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setBusy(true)
    setErr('')
    try {
      if (resourceType === 'video') {
        const url = await uploadToCloudinary(file, 'video')
        onChange(url)
      } else {
        try {
          const url = await uploadToCloudinary(file, 'image')
          onChange(url)
        } catch {
          if (allowDataUrl) {
            const dataUrl = await readFileAsDataUrl(file)
            onChange(dataUrl)
          } else {
            throw new Error('Image upload failed')
          }
        }
      }
    } catch (error: any) {
      setErr(error?.message || 'Upload failed')
    } finally {
      setBusy(false)
      e.target.value = ''
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#555550]">
          {label}
        </span>
        <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141812] hover:bg-[#D2FF00] text-[#D2FF00] hover:text-[#141812] text-[10px] font-extrabold uppercase tracking-[0.1em] transition-colors">
          {busy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
          <span>{busy ? 'Uploading...' : `Upload ${resourceType}`}</span>
          <input
            type="file"
            accept={resourceType === 'video' ? 'video/*' : 'image/*'}
            onChange={handleFile}
            className="hidden"
          />
        </label>
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder={`Paste ${resourceType} URL or upload above`}
          className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#F5F5F0] border border-[#141812]/15 text-xs text-[#141812] focus:border-[#141812] focus:bg-white focus:outline-none"
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            className="px-3 rounded-xl border border-red-200 bg-red-50 text-red-600 hover:bg-red-100"
            title="Clear"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>
      {err && <p className="text-xs text-red-600">{err}</p>}
      {value && (
        <div className={`relative rounded-xl overflow-hidden bg-[#141812] border border-[#141812]/10 ${previewClass}`}>
          {resourceType === 'video' ? (
            <video src={value} controls muted playsInline className="w-full h-full object-contain" />
          ) : (
            <img src={value} alt={label} className="w-full h-full object-cover" />
          )}
        </div>
      )}
    </div>
  )
}
