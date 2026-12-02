'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

interface Props {
  before: string
  after: string
  alt: string
  priority?: boolean
}

export default function BeforeAfter({ before, after, alt, priority = false }: Props) {
  const [pos, setPos] = useState(50)
  const [touched, setTouched] = useState(false)
  const boxRef = useRef<HTMLDivElement>(null)

  // One gentle sweep the first time the slider scrolls into view, so visitors see it moves.
  useEffect(() => {
    const el = boxRef.current
    if (!el || touched) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / 1800)
        setPos(50 + Math.sin(p * Math.PI * 2) * 30 * (1 - p))
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }, { threshold: 0.6 })
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [touched])

  return (
    <div ref={boxRef} className="relative w-full aspect-[3/4] overflow-hidden rounded-2xl select-none" style={{ background: '#161616' }}>
      <Image src={after} alt={`After: ${alt}`} fill sizes="(max-width: 640px) 100vw, 400px" priority={priority} className="object-cover" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={before} alt={`Before: ${alt}`} fill sizes="(max-width: 640px) 100vw, 400px" priority={priority} className="object-cover" />
      </div>

      <span className="absolute top-3 left-3 text-[11px] font-bold uppercase tracking-wider px-2 py-1 rounded-md" style={{ background: 'rgba(0,0,0,0.7)', color: '#fca5a5' }}>Before</span>
      <span className="absolute top-3 right-3 text-[11px] font-bold uppercase tracking-wider px-2 py-1 rounded-md" style={{ background: 'rgba(0,0,0,0.7)', color: '#9cc23a' }}>After</span>

      <div className="absolute top-0 bottom-0 pointer-events-none" style={{ left: `${pos}%`, transform: 'translateX(-50%)' }}>
        <div className="h-full w-0.5 mx-auto" style={{ background: '#fff', boxShadow: '0 0 8px rgba(0,0,0,0.6)' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center shadow-xl" style={{ background: '#5f7d1f', border: '2px solid #fff' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 18-6-6 6-6" /><path d="m15 6 6 6-6 6" />
          </svg>
        </div>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={Math.round(pos)}
        onChange={(e) => { setTouched(true); setPos(Number(e.target.value)) }}
        onPointerDown={() => setTouched(true)}
        aria-label={`Before and after slider: ${alt}`}
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
      />
    </div>
  )
}
