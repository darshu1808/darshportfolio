'use client'
import React from 'react'

export default function GlobalCanvas() {
  // Lightweight editorial topographic background replacing the heavy starfield WebGL canvas
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden topo-light" aria-hidden="true">
      <svg
        className="w-full h-full opacity-[0.045]"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <path d="M-80 180C180 60 420 260 690 150C960 40 1190 220 1520 120" stroke="#111111" strokeWidth="1.2" />
        <path d="M-80 340C210 210 470 420 760 280C1050 140 1240 360 1520 260" stroke="#111111" strokeWidth="1.2" />
        <path d="M-80 540C240 410 490 640 820 490C1150 340 1280 550 1520 460" stroke="#111111" strokeWidth="1.2" />
        <path d="M-80 740C220 620 510 820 840 690C1170 560 1300 760 1520 680" stroke="#111111" strokeWidth="1.2" />
      </svg>
    </div>
  )
}
