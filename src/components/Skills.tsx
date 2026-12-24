'use client'
import React, { useState } from 'react'

const pillars = [
  {
    code: 'I',
    title: 'Brand Architecture',
    items: ['Positioning & POV', 'Narrative Systems', 'Launch Playbooks', 'Cultural Relevance'],
  },
  {
    code: 'II',
    title: 'Revenue & Media',
    items: ['Meta Ads Manager', 'Full-Funnel CAC / ROAS', 'Hyper-Local Demand', 'Conversion Testing'],
  },
  {
    code: 'III',
    title: 'AI Creative Ops',
    items: ['Agentic Workflows', 'Rapid Prototyping', 'Insight Mining', 'Automated Reporting'],
  },
  {
    code: 'IV',
    title: 'Ecosystem & Culture',
    items: ['High-Retention Reels', 'Creator Networks', 'Community Flywheels', 'Retail Footfall'],
  },
]

export default function Skills() {
  const [rot, setRot] = useState({ x: -18, y: 28 })
  const [dragging, setDragging] = useState(false)
  const [origin, setOrigin] = useState({ x: 0, y: 0 })

  const startDrag = (clientX: number, clientY: number) => {
    setDragging(true)
    setOrigin({ x: clientX, y: clientY })
  }

  const moveDrag = (clientX: number, clientY: number) => {
    if (!dragging) return
    const dx = clientX - origin.x
    const dy = clientY - origin.y
    setOrigin({ x: clientX, y: clientY })
    setRot((r) => ({ x: r.x - dy * 0.45, y: r.y + dx * 0.45 }))
  }

  const faceSize = 190
  const half = faceSize / 2

  return (
    <section
      className="relative w-full py-24 md:py-36 px-5 sm:px-8 lg:px-14 z-10 topo-dark text-white overflow-hidden select-none"
      onMouseMove={(e) => moveDrag(e.clientX, e.clientY)}
      onMouseUp={() => setDragging(false)}
      onMouseLeave={() => setDragging(false)}
      onTouchMove={(e) => {
        if (dragging) moveDrag(e.touches[0].clientX, e.touches[0].clientY)
      }}
      onTouchEnd={() => setDragging(false)}
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-14 border-b border-white/12 text-[11px] font-mono uppercase tracking-[0.22em] text-white/50">
          <span>04 / Strategic Operating System</span>
          <span className="text-[#D2FF00]">Drag the 3D Cube to Rotate</span>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left: Real Interactive Draggable 3D Cube */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center py-10 scene-3d">
            <div
              onMouseDown={(e) => startDrag(e.clientX, e.clientY)}
              onTouchStart={(e) => startDrag(e.touches[0].clientX, e.touches[0].clientY)}
              style={{
                width: `${faceSize}px`,
                height: `${faceSize}px`,
                transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)`,
              }}
              className={`cube-3d relative ${dragging ? 'cursor-grabbing' : 'cursor-grab'}`}
            >
              <div
                style={{ transform: `translateZ(${half}px)` }}
                className="cube-face bg-[#1A1F18]/90 backdrop-blur-md text-white"
              >
                <span className="font-mono text-[10px] text-[#D2FF00] tracking-widest mb-1">01</span>
                <span className="font-display uppercase text-2xl">BRAND</span>
              </div>
              <div
                style={{ transform: `rotateY(180deg) translateZ(${half}px)` }}
                className="cube-face bg-[#D2FF00] text-[#111111]"
              >
                <span className="font-mono text-[10px] text-black/60 tracking-widest mb-1">02</span>
                <span className="font-display uppercase text-2xl">GROWTH</span>
              </div>
              <div
                style={{ transform: `rotateY(90deg) translateZ(${half}px)` }}
                className="cube-face bg-[#141812]/90 text-white"
              >
                <span className="font-mono text-[10px] text-[#D2FF00] tracking-widest mb-1">03</span>
                <span className="font-display uppercase text-2xl">REELS</span>
              </div>
              <div
                style={{ transform: `rotateY(-90deg) translateZ(${half}px)` }}
                className="cube-face bg-[#1F251C]/90 text-white"
              >
                <span className="font-mono text-[10px] text-[#D2FF00] tracking-widest mb-1">04</span>
                <span className="font-display uppercase text-2xl">AI OPS</span>
              </div>
              <div
                style={{ transform: `rotateX(90deg) translateZ(${half}px)` }}
                className="cube-face bg-white text-[#111111]"
              >
                <span className="font-display uppercase text-2xl">ROAS</span>
              </div>
              <div
                style={{ transform: `rotateX(-90deg) translateZ(${half}px)` }}
                className="cube-face bg-[#10130E] text-[#D2FF00]"
              >
                <span className="font-display uppercase text-2xl">SCALE</span>
              </div>
            </div>

            <span className="mt-14 text-[11px] font-mono uppercase tracking-[0.22em] text-white/45">
              ↺ Interactive 3D Core • Drag Freely
            </span>
          </div>

          {/* Right: 2×2 Clean Editorial Pillar Matrix (Zero Fake Progress Bars!) */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-x-10 gap-y-10">
            {pillars.map((pillar) => (
              <div key={pillar.code} className="border-t border-white/20 pt-5 space-y-4">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-display uppercase text-2xl sm:text-3xl tracking-tight">
                    {pillar.title}
                  </h3>
                  <span className="font-editorial text-2xl text-[#D2FF00]">{pillar.code}</span>
                </div>
                <ul className="space-y-1.5 text-sm text-white/65">
                  {pillar.items.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D2FF00]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
