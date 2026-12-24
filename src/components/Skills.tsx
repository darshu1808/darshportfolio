'use client'
import React, { useState } from 'react'

const pillars = [
  { code: 'I', title: 'Brand Architecture', items: ['Positioning & POV', 'Narrative Systems', 'Launch Playbooks', 'Cultural Relevance'] },
  { code: 'II', title: 'Revenue & Media', items: ['Meta Ads Manager', 'Full-Funnel CAC / ROAS', 'Hyper-Local Demand', 'Conversion Testing'] },
  { code: 'III', title: 'AI Creative Ops', items: ['Agentic Workflows', 'Rapid Prototyping', 'Insight Mining', 'Automated Reporting'] },
  { code: 'IV', title: 'Ecosystem & Culture', items: ['High-Retention Reels', 'Creator Networks', 'Community Flywheels', 'Retail Footfall'] },
]

export default function Skills() {
  const [rot, setRot] = useState({ x: -18, y: 28 })
  const [dragging, setDragging] = useState(false)
  const [origin, setOrigin] = useState({ x: 0, y: 0 })

  const startDrag = (x: number, y: number) => { setDragging(true); setOrigin({ x, y }) }
  const moveDrag = (x: number, y: number) => {
    if (!dragging) return
    setOrigin({ x, y })
    setRot((r) => ({ x: r.x - (y - origin.y) * 0.45, y: r.y + (x - origin.x) * 0.45 }))
  }

  const faceSize = 190
  const half = faceSize / 2

  return (
    <section
      id="os"
      className="relative w-full py-24 md:py-36 px-5 sm:px-8 lg:px-14 z-10 text-[#F2F0EB] overflow-hidden select-none"
      onMouseMove={(e) => moveDrag(e.clientX, e.clientY)}
      onMouseUp={() => setDragging(false)}
      onMouseLeave={() => setDragging(false)}
      onTouchMove={(e) => { if (dragging) moveDrag(e.touches[0].clientX, e.touches[0].clientY) }}
      onTouchEnd={() => setDragging(false)}
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-14 border-b border-white/12 text-[11px] font-mono uppercase tracking-[0.22em] text-[#E8E4DC]/50">
          <span>04 / Strategic Operating System</span>
          <span className="text-[#FF3B1F]">Drag the 3D Core Cube</span>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-center">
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
              <div style={{ transform: `translateZ(${half}px)` }} className="cube-face ti-glass-strong text-white">
                <span className="font-mono text-[10px] text-[#FF3B1F] tracking-widest mb-1">01</span>
                <span className="font-display font-bold uppercase text-2xl">BRAND</span>
              </div>
              <div style={{ transform: `rotateY(180deg) translateZ(${half}px)` }} className="cube-face bg-[#FF3B1F] text-white">
                <span className="font-mono text-[10px] text-white/75 tracking-widest mb-1">02</span>
                <span className="font-display font-bold uppercase text-2xl">GROWTH</span>
              </div>
              <div style={{ transform: `rotateY(90deg) translateZ(${half}px)` }} className="cube-face bg-[#0D0F14]/95 text-[#E8E4DC]">
                <span className="font-mono text-[10px] text-[#FF3B1F] tracking-widest mb-1">03</span>
                <span className="font-display font-bold uppercase text-2xl">REELS</span>
              </div>
              <div style={{ transform: `rotateY(-90deg) translateZ(${half}px)` }} className="cube-face bg-[#14171F]/95 text-white">
                <span className="font-mono text-[10px] text-[#8EA4C8] tracking-widest mb-1">04</span>
                <span className="font-display font-bold uppercase text-2xl">AI OPS</span>
              </div>
              <div style={{ transform: `rotateX(90deg) translateZ(${half}px)` }} className="cube-face bg-[#E8E4DC] text-[#060709]">
                <span className="font-display font-bold uppercase text-2xl">ROAS</span>
              </div>
              <div style={{ transform: `rotateX(-90deg) translateZ(${half}px)` }} className="cube-face bg-[#060709] text-[#FF3B1F]">
                <span className="font-display font-bold uppercase text-2xl">SCALE</span>
              </div>
            </div>

            <span className="mt-14 text-[10px] font-mono uppercase tracking-[0.22em] text-white/40">
              ↺ Interactive 3D Core • Drag Freely
            </span>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-x-10 gap-y-10">
            {pillars.map((pillar) => (
              <div key={pillar.code} className="border-t border-white/20 pt-5 space-y-4">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-display font-bold uppercase text-xl sm:text-2xl tracking-tight text-white">
                    {pillar.title}
                  </h3>
                  <span className="font-mono text-sm text-[#FF3B1F]">{pillar.code}</span>
                </div>
                <ul className="space-y-2 text-sm text-[#E8E4DC]/68">
                  {pillar.items.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF3B1F]" />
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
