import type { Metadata, Viewport } from 'next'
import { DM_Sans, IBM_Plex_Mono } from 'next/font/google'
import { headers } from 'next/headers'
import { Preloader }    from '@/components/motion/Preloader'
import { CustomCursor } from '@/components/motion/CustomCursor'
import { PageTransition } from '@/components/motion/PageTransition'
import { SmoothScrollProvider } from '@/components/motion/SmoothScrollProvider'
import { Analytics }     from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import './globals.css'

const dmSans = DM_Sans({
  subsets:  ['latin'],
  variable: '--font-body',
  display:  'swap',
})

const ibmPlexMono = IBM_Plex_Mono({
  subsets:  ['latin'],
  weight:   ['400', '500'],
  variable: '--font-mono',
  display:  'swap',
})

import { SITE_URL, NOINDEX, PERSON_ID, STUDIO_ID } from '@/lib/seo'
import {
  SITE_NAME, SITE_ROLE, STUDIO_NAME, STUDIO_URL,
  SOCIAL_INSTAGRAM, SOCIAL_BEHANCE, SOCIAL_LINKEDIN, SOCIAL_YOUTUBE,
} from '@/lib/constants'

const DEFAULT_TITLE       = `${SITE_NAME} — ${SITE_ROLE}`
const DEFAULT_DESCRIPTION =
  'Diseñador digital y creative technologist en Bogotá. UX/UI, sitios web, productos SaaS e inteligencia artificial aplicada al diseño y los negocios.'

export const metadata: Metadata = {
  title: {
    default:  DEFAULT_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description:     DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  authors:         [{ name: SITE_NAME, url: SITE_URL }],
  creator:         SITE_NAME,
  metadataBase:    new URL(SITE_URL),
  // Inherited by every page — none of them override `robots`.
  ...(NOINDEX && {
    robots: {
      index: false, follow: false,
      googleBot: { index: false, follow: false },
    },
  }),
  openGraph: {
    type:        'website',
    siteName:    SITE_NAME,
    locale:      'es_CO',
    title:       DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images:      [{ url: '/opengraph-image', width: 1200, height: 630, alt: DEFAULT_TITLE }],
  },
  twitter: {
    card:    'summary_large_image',
    creator: '@alexmorenop',
    images:  ['/opengraph-image'],
  },
}

// The person is the site's main entity; the studio is the trade name he works
// under, so it points back at him as founder instead of the other way round.
const personJsonLd = {
  '@context':  'https://schema.org',
  '@type':     'Person',
  '@id':       PERSON_ID,
  name:        SITE_NAME,
  givenName:   'Alexander',
  familyName:  'Moreno',
  jobTitle:    SITE_ROLE,
  description: DEFAULT_DESCRIPTION,
  url:         SITE_URL,
  address:     { '@type': 'PostalAddress', addressLocality: 'Bogotá', addressCountry: 'CO' },
  alumniOf:    { '@type': 'CollegeOrUniversity', name: 'Universidad Pontificia Bolivariana' },
  worksFor:    { '@id': STUDIO_ID },
  knowsAbout: [
    'Diseño digital', 'UX/UI', 'Diseño de producto', 'Diseño y desarrollo web',
    'Productos SaaS', 'Inteligencia artificial aplicada', 'Automatización de procesos',
    'Next.js', 'Creative coding',
  ],
  sameAs: [SOCIAL_LINKEDIN, SOCIAL_BEHANCE, SOCIAL_INSTAGRAM, SOCIAL_YOUTUBE],
}

const studioJsonLd = {
  '@context':  'https://schema.org',
  '@type':     ['Organization', 'ProfessionalService'],
  '@id':       STUDIO_ID,
  name:        STUDIO_NAME,
  url:         STUDIO_URL,
  founder:     { '@id': PERSON_ID },
  description: `Estudio digital independiente de ${SITE_NAME}: diseño de producto, sitios web, inteligencia artificial aplicada y automatización.`,
  address:     { '@type': 'PostalAddress', addressLocality: 'Bogotá', addressCountry: 'CO' },
  areaServed:  ['CO', 'LATAM', 'US', 'ES'],
  contactPoint: {
    '@type':           'ContactPoint',
    telephone:         '+573183795352',
    contactType:       'customer service',
    availableLanguage: ['Spanish', 'English'],
  },
}

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type':    'WebSite',
  '@id':      `${SITE_URL}/#website`,
  name:       SITE_NAME,
  url:        SITE_URL,
  inLanguage: 'es',
  publisher:  { '@id': PERSON_ID },
}

const servicesJsonLd = {
  '@context': 'https://schema.org',
  '@type':    'OfferCatalog',
  name:       `Servicios de ${SITE_NAME}`,
  itemListElement: [
    ['Producto digital y SaaS',            'Diseño de productos y aplicaciones: flujos, design system y UI de alta fidelidad.'],
    ['Sitios web, del diseño al código',   'Diseño y desarrollo en Next.js, Framer o Shopify, con SEO técnico desde la base.'],
    ['IA aplicada al diseño y al negocio', 'Funciones con modelos de lenguaje, asistentes y herramientas internas.'],
    ['Automatización de procesos',         'Integraciones entre formularios, CRM, email, WhatsApp y analítica.'],
  ].map(([name, description]) => ({
    '@type': 'Offer',
    itemOffered: { '@type': 'Service', name, description, provider: { '@id': PERSON_ID } },
  })),
}

export const viewport: Viewport = {
  themeColor: '#0E0E0E',
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const headersList = await headers()
  const locale      = headersList.get('x-locale') ?? 'es'

  return (
    <html
      lang={locale}
      className={`${dmSans.variable} ${ibmPlexMono.variable}`}
    >
      <body>
        {/* Clash Display is the display face — every H1 is set in it, so it is
            an LCP dependency — and it comes from Fontshare over two hosts: the
            @font-face rules from api, the .woff2 files from cdn. Opening both
            connections here overlaps two DNS+TLS handshakes with the CSS parse
            instead of paying for them serially afterwards.

            These stay inside <body>: as siblings of <body> they are not valid
            document structure, and React then emitted a head that dropped the
            app's own stylesheet — the whole site rendered unstyled. React
            hoists them to <head> from here.

            DM Sans and IBM Plex Mono go through next/font and are served from
            this origin, so they need none of this. */}
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="anonymous" />
        {/* Runs before the curtain markup below is parsed, so a returning
            visitor never sees it flash. Deciding this after hydration would
            mean showing the hero and then covering it. */}
        <script
          dangerouslySetInnerHTML={{ __html: `(function(){try{
            var seen=sessionStorage.getItem('nexxo:intro');
            var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
            var studio=location.pathname.indexOf('/studio')===0;
            if(seen||still||studio)document.documentElement.dataset.intro='skip';
          }catch(e){}})();` }}
        />

        <Preloader />
        <CustomCursor />
        <PageTransition />

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(studioJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }} />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>

        {/* Both serve their script and post their beacons from this same
            origin under /_vercel, so the strict CSP in middleware.ts needs
            no third-party allowance — and an ad blocker has nothing
            cross-origin to block. */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
