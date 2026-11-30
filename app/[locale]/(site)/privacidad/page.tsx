import type { Metadata } from 'next'
import Link from 'next/link'
import { buildAlternates } from '@/lib/seo'
import { CONTACT_EMAIL } from '@/lib/constants'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return {
    title:       'Política de privacidad',
    description: 'Cómo recopilo, uso y protejo tu información personal en alexdesain.com, el sitio de Alexander Moreno.',
    alternates:  buildAlternates(locale, '/privacidad'),
  }
}

export default function PrivacidadPage() {
  return (
    <main className="bg-ink min-h-screen gutter-x pt-32 md:pt-44 pb-24 md:pb-32">

      <Link
        href="/"
        className="font-mono text-[9px] uppercase tracking-[0.22em] text-paper/60 hover:text-accent-soft transition-colors duration-200 inline-flex items-center gap-2 mb-12 md:mb-16"
      >
        ← Volver al inicio
      </Link>

      <div className="max-w-[72ch]">
        <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-accent-soft mb-6">
          Legal
        </p>
        <h1
          className="font-display font-semibold text-paper leading-[0.92] tracking-[-0.04em] mb-12"
          style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
        >
          Política de privacidad
        </h1>

        <div className="font-sans text-paper/65 text-[15px] leading-relaxed space-y-8">

          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-paper/60">
            Última actualización: noviembre 2026
          </p>

          <section>
            <h2 className="font-display font-semibold text-paper text-xl tracking-[-0.02em] mb-3">
              1. Quién soy
            </h2>
            <p>
              Este sitio pertenece a Alexander Moreno, diseñador digital independiente con
              base en Bogotá, Colombia, que presta sus servicios también bajo la marca
              NexxoDesign. Esta política describe cómo manejo la información que recopilo
              cuando visitas este sitio o me contactas.
            </p>
          </section>

          <section>
            <h2 className="font-display font-semibold text-paper text-xl tracking-[-0.02em] mb-3">
              2. Información que recopilo
            </h2>
            <ul className="space-y-2 list-none">
              {[
                'Nombre y correo electrónico cuando llenas el formulario de contacto.',
                'Correo electrónico cuando te suscribes al newsletter.',
                'Datos de navegación anónimos (páginas visitadas, tiempo en sitio) a través de analíticas de privacidad.',
                'Información del proyecto que compartes voluntariamente al solicitar una cotización.',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-accent-soft mt-1 shrink-0">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-display font-semibold text-paper text-xl tracking-[-0.02em] mb-3">
              3. Cómo uso tu información
            </h2>
            <ul className="space-y-2 list-none">
              {[
                'Responder a tu consulta o solicitud de cotización.',
                'Enviarte el newsletter si te suscribiste (puedes darte de baja en cualquier momento).',
                'Mejorar este sitio y mis servicios.',
                'No vendo, alquilo ni comparto tu información con terceros con fines comerciales.',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-accent-soft mt-1 shrink-0">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-display font-semibold text-paper text-xl tracking-[-0.02em] mb-3">
              4. Cookies
            </h2>
            <p>
              Este sitio puede usar cookies técnicas esenciales para el funcionamiento
              correcto de la web. No uso cookies de seguimiento de terceros ni publicidad
              comportamental.
            </p>
          </section>

          <section>
            <h2 className="font-display font-semibold text-paper text-xl tracking-[-0.02em] mb-3">
              5. Tus derechos
            </h2>
            <p>
              Tienes derecho a acceder, corregir o eliminar tu información personal.
              Para cualquier solicitud, escríbeme a{' '}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-accent-soft hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="font-display font-semibold text-paper text-xl tracking-[-0.02em] mb-3">
              6. Cambios a esta política
            </h2>
            <p>
              Puedo actualizar esta política ocasionalmente. Te lo notificaré por email si
              eres suscriptor del newsletter. El uso continuado del sitio después de los
              cambios implica aceptación de la nueva política.
            </p>
          </section>

          <section>
            <h2 className="font-display font-semibold text-paper text-xl tracking-[-0.02em] mb-3">
              7. Contacto
            </h2>
            <p>
              Para preguntas sobre privacidad:{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-accent-soft hover:underline">
                {CONTACT_EMAIL}
              </a>
            </p>
          </section>

        </div>
      </div>
    </main>
  )
}
