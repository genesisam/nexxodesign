'use client'

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { aRgb, legibleSobre } from '@/lib/color'

export type Muestra = {
  _key: string
  hex: string
  name: string
  note?: string
  textura?: string | null
}

/**
 * La carta de color de un caso.
 *
 * En escritorio cada muestra es una ficha cuadrada con su nombre, su valor y
 * —al pasar por encima— su nota y la textura del material.
 *
 * En el teléfono la nota no cabe. Estaba puesta con `opacity: 0`, que la
 * esconde pero no la saca del flujo: con `aspect-ratio: 1/1` el contenido
 * manda sobre la proporción, así que una nota larga estiraba su muestra y la
 * carta quedaba con cuadros de alturas distintas. Aquí la nota sale del
 * cuadro y pasa a una hoja que sube desde abajo al tocar el color, de modo
 * que todas las muestras miden exactamente lo mismo en todos los proyectos.
 */
export function PaletteGrid({ colors }: { colors: Muestra[] }) {
  const [abierta, setAbierta] = useState<Muestra | null>(null)
  // La hoja se dibuja en el `body`, y el `body` no existe en el servidor.
  const [montado, setMontado] = useState(false)
  useEffect(() => setMontado(true), [])

  // Mientras la hoja está arriba, la página de debajo no se mueve.
  useEffect(() => {
    if (!abierta) return
    const previo = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const salir = (e: KeyboardEvent) => { if (e.key === 'Escape') setAbierta(null) }
    window.addEventListener('keydown', salir)
    return () => {
      document.body.style.overflow = previo
      window.removeEventListener('keydown', salir)
    }
  }, [abierta])

  const columnas = colors.length % 4 === 0 ? 'md:grid-cols-4'
    : colors.length % 3 === 0 ? 'md:grid-cols-3'
    : 'md:grid-cols-4'

  return (
    <>
      {/* Los fotogramas van aquí y no en la hoja global: son de esta lámina y
          de nada más, y así el componente se lleva consigo todo lo que
          necesita para funcionar. */}
      <style>{`
        @keyframes hoja-sube { from { transform: translateY(100%) } to { transform: none } }
        @keyframes hoja-velo { from { opacity: 0 } to { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) {
          @keyframes hoja-sube { from { transform: none } to { transform: none } }
        }
      `}</style>

      {/* Una lista y no un <dl>.
          Cada muestra es un <button> (abre la nota en táctil y por teclado), y
          dentro de un <dl> solo caben <dt>, <dd> y <div>: un <button> suelto
          ahí invalida la lista entera, y <dt>/<dd>/<p> dentro de un <button>
          tampoco son válidos — un botón solo admite contenido de frase.
          El par nombre/valor no se pierde: lo lleva el `aria-label` del botón,
          que es además lo único que anuncia un lector de pantalla al llegar. */}
      <ul role="list" className={`grid grid-cols-2 gap-2 md:gap-3 ${columnas}`}>
        {colors.map((c, i) => {
          const tinta = legibleSobre(c.hex)
          return (
            <li key={c._key} className="contents">
            <button
              type="button"
              // En escritorio la nota ya se ve al pasar por encima, así que
              // la hoja es cosa del táctil; el botón se queda igualmente por
              // teclado.
              onClick={() => c.note && setAbierta(c)}
              aria-label={c.note ? `${c.name}, ${c.hex}. Ver la nota` : `${c.name}, ${c.hex}`}
              className="revelado group relative overflow-hidden rounded-pieza border border-paper/10
                         flex flex-col justify-end p-5 md:p-6 text-left
                         focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paper/60"
              style={{
                background: c.hex,
                aspectRatio: '1 / 1',
                // Escalonado dentro de la fila: el ojo recorre de izquierda a
                // derecha en vez de ver aparecer los cuatro de golpe.
                animationDelay: `${(i % 4) * 90}ms`,
                ['--retraso' as string]: `${(i % 4) * 2}%`,
              }}
            >
              {/* La textura del material, al pasar por encima. El color es el
                  dato; esto solo dice de qué está hecho. */}
              {c.textura && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={c.textura}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover
                             opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  loading="lazy"
                  draggable={false}
                />
              )}
              <span className="relative block font-mono text-[12px] md:text-[14px] uppercase tracking-[0.16em]"
                    style={{ color: tinta }}>
                {c.name}
              </span>
              <span className="relative block font-mono text-[12px] md:text-[14px] tracking-[0.1em] mt-2 space-y-0.5"
                    style={{ color: tinta, opacity: 0.72 }}>
                <span className="block">{c.hex.toUpperCase()}</span>
                <span className="block">RGB {aRgb(c.hex).join(' ')}</span>
              </span>

              {/* La nota, solo de lg para arriba y solo al pasar por encima.
                  `absolute` para que no empuje el cuadrado.
                  Arriba y no abajo: abajo caía justo encima del nombre, el
                  hex y el RGB, y las dos capas de texto se leían una sobre
                  otra. Arriba no se tocan mientras la muestra mida 220 px o
                  más, que es lo que mide desde lg; entre md y lg, con cuatro
                  columnas, quedan unos 170 y no cabe ni una nota de dos
                  líneas, así que ahí la nota se lee pulsando el color, en la
                  hoja. El recorte a cuatro líneas es la red por si una nota
                  crece. */}
              {c.note && (
                <span
                  className="hidden lg:block absolute inset-x-6 top-6 font-sans text-[13px] leading-snug
                             text-pretty line-clamp-4 opacity-0 -translate-y-1 transition-all duration-300
                             group-hover:opacity-90 group-hover:translate-y-0"
                  style={{ color: tinta }}
                >
                  {c.note}
                </span>
              )}
            </button>
            </li>
          )
        })}
      </ul>

      {/*
        * ── La hoja ───────────────────────────────────────────────────────
        *
        * Va al `body` y no donde está escrita. La lámina vive dentro de una
        * sección con `z-10`, y eso es un contexto de apilado: el `z-[80]` de
        * la hoja solo competía con sus hermanas dentro de esa sección, de
        * modo que el menú de capítulos —`z-40`, pero fijo y colgando de la
        * raíz— le pasaba por encima. Fuera de la sección, el 80 cuenta
        * contra el 40 de verdad.
        */}
      {montado && abierta && createPortal(
        <div
          className="fixed inset-0 z-[80] flex items-end md:items-center md:justify-center"
          onMouseDown={e => { if (e.target === e.currentTarget) setAbierta(null) }}
        >
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-[hoja-velo_.25s_ease-out]" />
          <div
            role="dialog"
            aria-modal="true"
            aria-label={abierta.name}
            className="relative w-full md:max-w-md rounded-t-pieza md:rounded-pieza
                       overflow-hidden animate-[hoja-sube_.32s_cubic-bezier(.2,.7,.3,1)]"
            style={{ background: abierta.hex }}
          >
            {abierta.textura && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={abierta.textura} alt="" aria-hidden
                   className="absolute inset-0 w-full h-full object-cover opacity-35" draggable={false} />
            )}
            {/* El tirador, que es lo que dice que esto se arrastra. */}
            <span aria-hidden className="relative mx-auto mt-3 mb-1 block h-1 w-10 rounded-full"
                  style={{ background: legibleSobre(abierta.hex), opacity: 0.35 }} />

            {/* Cerrar, arriba a la derecha. Estaba abajo, de botón ancho, y
                eso obligaba a bajar la vista hasta el final de la nota para
                salir de una hoja que ya se había leído. El área táctil son
                44 píxeles aunque el aspa dibuje 16: es el mínimo con el que
                se acierta con el pulgar. */}
            <button
              type="button"
              onClick={() => setAbierta(null)}
              aria-label="Cerrar"
              className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center
                         rounded-full focus-visible:outline-none focus-visible:ring-2"
              style={{ color: legibleSobre(abierta.hex) }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden focusable="false">
                <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="1.6"
                      strokeLinecap="round" fill="none" />
              </svg>
            </button>

            <div className="relative p-7 pt-4 pr-16">
              <p className="font-mono text-[12px] uppercase tracking-[0.16em]"
                 style={{ color: legibleSobre(abierta.hex) }}>
                {abierta.name}
              </p>
              <p className="font-mono text-[12px] tracking-[0.1em] mt-1.5 space-y-0.5"
                 style={{ color: legibleSobre(abierta.hex), opacity: 0.72 }}>
                <span className="block">{abierta.hex.toUpperCase()}</span>
                <span className="block">RGB {aRgb(abierta.hex).join(' ')}</span>
              </p>
              {abierta.note && (
                <p className="font-sans text-[15px] leading-[1.5] mt-5 text-pretty"
                   style={{ color: legibleSobre(abierta.hex) }}>
                  {abierta.note}
                </p>
              )}
            </div>
          </div>
        </div>,
        document.body,
      )}
    </>
  )
}
