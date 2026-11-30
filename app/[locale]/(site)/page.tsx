import type { Metadata }  from 'next'
import { buildAlternates } from '@/lib/seo'
import { SITE_NAME, SITE_ROLE } from '@/lib/constants'
import { HeroText }       from '@/components/sections/HeroText'
import { StatsBar }       from '@/components/sections/StatsBar'
import { SelectedWork }   from '@/components/sections/SelectedWork'
import { Testimonios }    from '@/components/sections/Testimonios'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return {
    // `absolute` skips the root `%s | Alexander Moreno` template — without it
    // the name lands twice and the tail of the title gets truncated in the SERP.
    title:       { absolute: `${SITE_NAME} — ${SITE_ROLE}` },
    description: 'Diseño, construyo y automatizo productos digitales: UX/UI, sitios web, SaaS e inteligencia artificial aplicada. Portafolio de Alexander Moreno, Bogotá.',
    alternates:  buildAlternates(locale, ''),
  }
}

/**
 * The home, cut to five things: hero, the figures, the work, the clients and
 * the footer the layout already supplies.
 *
 * Process and the FAQ live on their own pages (/sobre-mi, /contact)
 * rather than here.
 */
export default function HomePage() {
  return (
    <main>
      {/* The hero has its own entrance. Everything after it settles in as it
          is scrolled to, handled for the whole site by RevealSections in the
          layout — no wrappers here, and no section left out by accident. */}
      <HeroText />
      <StatsBar />
      <SelectedWork />
      <Testimonios />
    </main>
  )
}
