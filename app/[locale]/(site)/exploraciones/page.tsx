import type { Metadata } from 'next'
import Image from 'next/image'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { buildAlternates } from '@/lib/seo'
import { Link } from '@/lib/navigation'
import { HeadlineReveal } from '@/components/motion/HeadlineReveal'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'exploraciones.meta' })
  return {
    title:       t('title'),
    description: t('description'),
    alternates:  buildAlternates(locale, '/exploraciones'),
  }
}

const eyebrow = 'font-mono text-[9px] uppercase tracking-[0.28em]'

type Exploracion = {
  tag:   string
  title: string
  href:  '/galeria' | '/tienda' | '/journal' | '/sobre-mi'
  image: string
  desc:  string
}

export default async function ExploracionesPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('exploraciones')
  const items = t.raw('items') as Exploracion[]

  return (
    <main className="bg-ink">
      <HeadlineReveal />

      <section className="gutter-x pt-32 md:pt-[18vh] pb-16 md:pb-20 border-b border-paper/10">
        <p className={`${eyebrow} text-paper/65 mb-5`} data-rise>
          {t('tophead.eyebrow')}
        </p>
        <h1
          className="font-display font-semibold text-paper leading-[1.05] tracking-[-0.04em] max-w-[18ch] mb-7"
          style={{ fontSize: 'clamp(2.4rem, 5.6vw, 6.5rem)' }}
          data-words
          data-delay="0.1"
        >
          {t('tophead.headline')}
        </h1>
        <p
          className="font-mono text-paper/70 leading-relaxed max-w-[52ch]"
          style={{ fontSize: 'clamp(0.8rem, 1.1vw, 1rem)' }}
          data-rise
          data-delay="0.55"
        >
          {t('tophead.subhead')}
        </p>
      </section>

      <section className="gutter-x py-16 md:py-24">
        <ul className="grid gap-x-[1.4vw] gap-y-14 md:grid-cols-2" role="list">
          {items.map((item, i) => (
            <li key={item.href}>
              <Link href={item.href} className="group block">
                <div className="relative aspect-[16/10] overflow-hidden bg-line">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-5 flex items-baseline justify-between gap-6">
                  <span className="font-mono text-[10px] tracking-[0.22em] text-accent-soft">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper/65">
                    {item.tag}
                  </span>
                </div>
                <h2
                  className="mt-3 font-display font-semibold text-paper leading-[0.95] tracking-[-0.03em]"
                  style={{ fontSize: 'clamp(1.8rem, 3vw, 3rem)' }}
                >
                  {item.title}
                </h2>
                <p className="mt-3 font-sans text-paper/70 text-[15px] leading-relaxed max-w-[52ch]">
                  {item.desc}
                </p>
                <span className="mt-5 inline-block font-mono text-[10px] uppercase tracking-[0.22em] text-paper/70 group-hover:text-paper transition-colors duration-200">
                  {t('ver')}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
