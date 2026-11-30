import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { buildAlternates } from '@/lib/seo'
import { SITE_NAME } from '@/lib/constants'
import { GalleryClient } from '@/components/galeria/GalleryClient'

type Props = { params: Promise<{ locale: string }> }

const TITLE = `Galería 3D de proyectos — ${SITE_NAME}`
const DESCRIPTION =
  'Una galería construida con bloques: recorre en 3D los proyectos de Alexander Moreno, abre cada caso y salta al portafolio completo.'

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return {
    title:       { absolute: TITLE },
    description: DESCRIPTION,
    alternates:  buildAlternates(locale, '/galeria'),
    openGraph: {
      type: 'website', siteName: SITE_NAME, locale: 'es_CO', url: '/galeria',
      title: TITLE, description: DESCRIPTION,
      images: [{ url: '/galeria/og.jpg', width: 1200, height: 627,
                 alt: 'Galería de ladrillos con los proyectos de Alexander Moreno colgados en la pared' }],
    },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: ['/galeria/og.jpg'] },
  }
}

/** Página para compartir: la galería 3D; cada caso se abre en el pop up de @modal. */
export default async function GaleriaPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  return <GalleryClient />
}
