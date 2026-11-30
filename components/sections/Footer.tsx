'use client'

import { useTranslations } from 'next-intl'
import { Link } from '@/lib/navigation'
import { useActionState, useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { subscribeNewsletter } from '@/app/[locale]/(site)/journal/actions'
import { SOCIAL_INSTAGRAM, SOCIAL_BEHANCE, SOCIAL_LINKEDIN, SOCIAL_YOUTUBE, STUDIO_URL } from '@/lib/constants'
import { NexxoLogo } from '@/components/ui/NexxoLogo'

function IconInstagram() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5"/>
      <circle cx="12" cy="12" r="5"/>
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
    </svg>
  )
}

function IconBehance() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M1.5 4.5H9c2.5 0 4 1.5 4 3.5 0 1.3-.7 2.4-1.8 3 1.5.5 2.5 1.8 2.5 3.5 0 2.5-1.8 4.5-5 4.5H1.5V4.5zm3 3V10h4c.8 0 1.5-.7 1.5-1.5S9.3 7.5 8.5 7.5H4.5zm0 6v3H8c1.1 0 2-.9 2-2s-.9-2-2-2H4.5z"/>
      <path d="M17.5 8c-2.8 0-5 2.2-5 5s2.2 5 5 5c2.2 0 4.2-1.5 4.8-3.5h-2.6c-.4.9-1.2 1.5-2.2 1.5-1.4 0-2.4-1-2.7-2.3H23c0-.2.1-.5.1-.7 0-2.8-2.3-5-5.6-5zm-2.7 4c.3-1.2 1.3-2 2.7-2s2.4.8 2.7 2h-5.4z"/>
      <rect x="14" y="5.5" width="6" height="1.5" rx=".75"/>
    </svg>
  )
}

function IconLinkedIn() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect x="2" y="9" width="4" height="12"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  )
}

function IconYouTube() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23 12s0-3.9-.5-5.8a3 3 0 0 0-2.1-2.1C18.5 3.6 12 3.6 12 3.6s-6.5 0-8.4.5a3 3 0 0 0-2.1 2.1C1 8.1 1 12 1 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 8.4.5 8.4.5s6.5 0 8.4-.5a3 3 0 0 0 2.1-2.1C23 15.9 23 12 23 12z"/>
      <path d="M9.9 15.4V8.6l5.8 3.4-5.8 3.4z" fill="#0E0E0E"/>
    </svg>
  )
}

const SOCIALS = [
  { label: 'Instagram', href: SOCIAL_INSTAGRAM, Icon: IconInstagram },
  { label: 'Behance',   href: SOCIAL_BEHANCE,   Icon: IconBehance },
  { label: 'LinkedIn',  href: SOCIAL_LINKEDIN,  Icon: IconLinkedIn },
  { label: 'YouTube',   href: SOCIAL_YOUTUBE,   Icon: IconYouTube },
]

function FooterNewsletter() {
  const t = useTranslations('footer')
  const [state, formAction, isPending] = useActionState(subscribeNewsletter, { status: 'idle' as const })

  return (
    <div className="max-w-[240px]">
      <span className="block font-mono text-smoke/70 text-[9px] uppercase tracking-[0.25em] mb-6">
        {t('newsletterLabel')}
      </span>
      <p className="font-sans text-paper/60 text-[12px] leading-relaxed mb-5 max-w-[22ch]">
        {t('newsletterText')}
      </p>

      {state.status === 'success' ? (
        <p role="status" className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent-soft">
          {t('exito')}
        </p>
      ) : (
        <>
          <form action={formAction} className="flex items-center border-b border-smoke/20 pb-2.5">
            <input
              name="email"
              type="email"
              required
              placeholder={t('emailPlaceholder')}
              aria-label={t('ariaEmail')}
              disabled={isPending}
              className="flex-1 min-w-0 bg-transparent font-mono text-paper text-[11px] placeholder:text-smoke/70 outline-none disabled:opacity-50"
            />
            {/* WCAG 2.2 / 2.5.8: the arrow alone measured 16×18 px and sat 12px
                from the input, so neither the size nor the spacing exception
                applied. The glyph is unchanged — the hit area around it is not. */}
            <button
              type="submit"
              disabled={isPending}
              aria-label={t('ariaSuscribirse')}
              className="ml-2 shrink-0 inline-flex h-6 w-6 items-center justify-center
                         font-mono text-paper/65 text-[12px] hover:text-accent-soft
                         transition-colors duration-200 disabled:opacity-50"
            >
              {isPending ? '…' : '→'}
            </button>
          </form>
          {state.status === 'error' && (
            <p role="status" className="font-mono text-[8px] uppercase tracking-[0.18em] text-red-400 mt-2">
              {state.message}
            </p>
          )}
        </>
      )}
    </div>
  )
}

gsap.registerPlugin(ScrollTrigger)

export function Footer() {
  const t = useTranslations('footer')

  const rootRef  = useRef<HTMLElement>(null)
  const gridRef  = useRef<HTMLDivElement>(null)
  const markRef  = useRef<HTMLParagraphElement>(null)
  const legalRef = useRef<HTMLDivElement>(null)

  /**
   * The footer arrives instead of just being there: the columns come in from
   * the sides they sit on, the wordmark wipes across, and the legal line
   * settles last.
   *
   * The hidden state is applied from JS, never from CSS. If this effect never
   * runs — no JS, an exception, a plugin that failed to register — the footer
   * is simply visible, which is the only acceptable failure for the block that
   * holds the contact details.
   *
   * ScrollTrigger is already synced to Lenis in SmoothScrollProvider, so this
   * fires against the smoothed scroll position rather than the native one.
   */
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const columns = gridRef.current ? Array.from(gridRef.current.children) : []

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          // Early enough that the movement is over by the time the footer is
          // settled in view, late enough that it is not wasted off screen.
          start: 'top 85%',
          once:  true,
        },
      })

      columns.forEach((column, i) => {
        // Each column enters from its own side of the page, so the footer
        // closes in on itself rather than sliding as one slab.
        const fromLeft = i < columns.length / 2
        /*
         * `immediateRender: false` es lo que impide el scroll horizontal.
         *
         * Por defecto GSAP aplica el estado de partida en cuanto monta, no
         * cuando el disparador llega: las columnas quedaban desplazadas 56 px
         * mientras el pie estaba fuera de pantalla, y eso sacaba la página 28
         * píxeles por la derecha en todo el sitio.
         */
        tl.fromTo(column,
          { x: fromLeft ? -56 : 56, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.75, ease: 'power3.out', immediateRender: false },
          i * 0.08)
      })

      if (markRef.current) {
        tl.fromTo(markRef.current,
          { clipPath: 'inset(0 100% 0 0)' },
          { clipPath: 'inset(0 0% 0 0)', duration: 0.9, ease: 'power4.inOut' },
          0.18)
      }

      if (legalRef.current) {
        tl.fromTo(legalRef.current,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
          0.5)
      }

      /**
       * The failsafe, and the reason it exists.
       *
       * These are `fromTo` tweens inside a timeline, so the hidden state is
       * applied the moment the timeline is built — before anyone scrolls. The
       * elements become visible only when ScrollTrigger fires. If it never
       * does — a refresh that lands wrong, a plugin that failed to sync with
       * Lenis, a throttled rAF — the footer stays invisible, taking the phone
       * number, the address and the legal links with it.
       *
       * So: once the footer is actually on screen, it has a second and a half
       * to animate itself in. After that, whatever happened, it is shown.
       *
       * It writes the finished values rather than clearing properties.
       * `clearProps: 'all'` looks like the obvious way to undo an animation,
       * but it wipes the element's whole inline style — and the wordmark keeps
       * its `font-size: clamp(80px, 27vw, 480px)` there, so the rescue was
       * shrinking the logo to the 16px body default. Naming the end state
       * touches nothing the animation did not set.
       */
      let timer = 0

      const show = () => {
        gsap.set(columns, { x: 0, opacity: 1 })
        if (markRef.current)  gsap.set(markRef.current,  { clipPath: 'inset(0 0% 0 0)' })
        if (legalRef.current) gsap.set(legalRef.current, { y: 0, opacity: 1 })
      }

      const io = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return
        timer = window.setTimeout(() => {
          if (!tl.scrollTrigger || tl.scrollTrigger.progress === 0) show()
        }, 1500)
        io.disconnect()
      // A sliver of the footer is not "on screen": the trigger fires at
      // `top 85%`, so a 1px threshold would start the clock before the
      // animation was ever due and call a working footer broken.
      }, { threshold: 0.2 })

      io.observe(root)

      return () => {
        io.disconnect()
        window.clearTimeout(timer)
      }
    }, root)

    return () => ctx.revert()
  }, [])

  const FOOTER_NAV = [
    { href: '/proyectos' as const,     label: t('navProyectos')     },
    { href: '/exploraciones' as const, label: t('navExploraciones') },
    { href: '/sobre-mi' as const,      label: t('navSobreMi')       },
    { href: '/journal' as const,       label: t('navJournal')       },
    { href: '/tienda' as const,        label: t('navTienda')        },
    { href: '/contact' as const,       label: t('navContacto')      },
  ]

  return (
    <footer ref={rootRef} aria-label="Footer" className="bg-ink overflow-x-clip">

      <div ref={gridRef} /* `min-w-0` en las columnas: por defecto una celda de rejilla mide
         `min-width: auto`, así que un texto largo sin punto de corte la
         ensancha y con ella la rejilla entera. En móvil eso sacaba el pie 28
         píxeles fuera de la ventana y dejaba todo el sitio con scroll
         horizontal. */
      className="gutter-x pt-20 md:pt-28 grid grid-cols-2 md:grid-cols-4 gap-y-14 gap-x-10 md:gap-x-14 lg:gap-x-20 [&>*]:min-w-0">

        <div>
          <span className="block font-mono text-smoke/70 text-[9px] uppercase tracking-[0.25em] mb-6">
            {t('menuLabel')}
          </span>
          <nav aria-label="Navegación del footer">
            <ul className="flex flex-col gap-3">
              {FOOTER_NAV.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="font-sans text-paper/70 text-sm leading-tight hover:text-paper transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div>
          <span className="block font-mono text-smoke/70 text-[9px] uppercase tracking-[0.25em] mb-6">
            {t('ubicacionLabel')}
          </span>
          <p className="font-sans text-paper/70 text-sm leading-relaxed">
            {t('ciudad')}<br />{t('pais')}
          </p>
        </div>

        <FooterNewsletter />

        <div>
          <span className="block font-mono text-smoke/70 text-[9px] uppercase tracking-[0.25em] mb-6">
            {t('socialsLabel')}
          </span>
          <ul className="flex flex-col gap-3.5">
            {SOCIALS.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 font-sans text-paper/70 text-sm hover:text-paper transition-colors duration-200 group"
                >
                  <span className="text-smoke/70 group-hover:text-paper/70 transition-colors duration-200">
                    <Icon />
                  </span>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* Size and tracking live in globals.css, not here: the word has to
          measure itself against this box to stay inside the gutters, and a
          container query cannot be expressed as a React inline style. */}
      <div className="footer-wordmark-box gutter-x mt-16 md:mt-24 overflow-hidden">
        <p
          ref={markRef}
          aria-hidden
          className="footer-wordmark font-display font-semibold text-paper leading-none whitespace-nowrap select-none"
        >
          ALEXANDER MORENO
        </p>
      </div>

      <div ref={legalRef} className="gutter-x mt-5 pt-5 pb-8 border-t border-line flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <div className="flex items-center gap-6">
          <Link
            href="/privacidad"
            className="font-mono text-smoke/70 text-[9px] uppercase tracking-[0.2em] hover:text-paper/80 transition-colors duration-200"
          >
            {t('privacidad')}
          </Link>
          <Link
            href="/soporte"
            className="font-mono text-smoke/70 text-[9px] uppercase tracking-[0.2em] hover:text-paper/80 transition-colors duration-200"
          >
            {t('soporte')}
          </Link>
        </div>
        <p className="font-mono text-smoke/70 text-[9px] uppercase tracking-[0.2em] leading-relaxed md:text-center">
          {t('estudioIntro')}{' '}
          <a
            href={STUDIO_URL}
            target="_blank"
            rel="noopener"
            className="whitespace-nowrap text-paper/70 hover:text-paper transition-colors duration-200"
          >
            <NexxoLogo markOnly className="inline-block h-[1.1em] w-auto align-[-0.2em] mr-1.5" />
            <span className="whitespace-normal">{t('estudioLink')}</span>
            <span aria-hidden> ↗</span>
          </a>
        </p>
        <span className="font-mono text-smoke/70 text-[9px] uppercase tracking-[0.2em]">
          {t('copyright')}
        </span>
      </div>

    </footer>
  )
}
