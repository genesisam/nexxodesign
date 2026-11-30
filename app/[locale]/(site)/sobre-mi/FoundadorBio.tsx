'use client'

import { useRef, useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

// Retrato vertical 3:4. Mientras esté vacío, la bio se muestra sola, sin marco de relleno.
const PHOTO_SRC: string = ''

type Props = {
  bioText:  string
  photoAlt: string
}

export function FoundadorBio({ bioText, photoAlt }: Props) {
  const floatRef  = useRef<HTMLDivElement>(null)
  const rootRef   = useRef<HTMLDivElement | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // Dedicated portal root appended LAST in body — guarantees DOM paint order
    const root = document.createElement('div')
    root.setAttribute('aria-hidden', 'true')
    root.style.cssText = 'position:fixed;inset:0;z-index:100000;pointer-events:none;overflow:hidden'
    document.body.appendChild(root)
    rootRef.current = root
    setMounted(true)
    return () => { document.body.removeChild(root) }
  }, [])

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    const el = floatRef.current
    if (!el) return
    el.style.left      = `${e.clientX + 24}px`
    el.style.top       = `${e.clientY - 150}px`
    el.style.opacity   = '1'
    el.style.transform = 'scale(1)'
  }, [])

  const onMouseLeave = useCallback(() => {
    const el = floatRef.current
    if (!el) return
    el.style.opacity   = '0'
    el.style.transform = 'scale(0.93)'
  }, [])

  const floatingEl = (
    <div
      ref={floatRef}
      className="hidden md:block"
      style={{
        position:   'absolute',
        width:      'clamp(200px, 22vw, 340px)',
        opacity:    0,
        left:       0,
        top:        0,
        transform:  'scale(0.93)',
        transition: 'opacity 0.28s ease, transform 0.28s cubic-bezier(0.16,1,0.3,1)',
        overflow:   'hidden',
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={PHOTO_SRC}
        alt={photoAlt}
        className="w-full h-auto object-cover aspect-[3/4] block"
        draggable={false}
      />
    </div>
  )

  return (
    <div className="relative">

      {/* Bio — texto editorial grande */}
      <p
        className="font-display font-semibold text-paper leading-[1.08] tracking-[-0.03em] md:cursor-default"
        style={{ fontSize: 'clamp(1.7rem, 3.4vw, 4rem)' }}
        onMouseMove={PHOTO_SRC ? onMouseMove : undefined}
        onMouseLeave={PHOTO_SRC ? onMouseLeave : undefined}
      >
        {bioText}
      </p>

      {/* Portal en root dedicado z-index:100000 al final del body */}
      {PHOTO_SRC && mounted && rootRef.current && createPortal(floatingEl, rootRef.current)}

      {PHOTO_SRC && (
        <div aria-hidden className="md:hidden mt-10 overflow-hidden" style={{ maxWidth: '72vw' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={PHOTO_SRC}
            alt=""
            className="w-full h-auto object-cover aspect-[3/4] block"
            draggable={false}
          />
        </div>
      )}

    </div>
  )
}
