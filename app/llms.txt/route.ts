import {
  SITE_URL,
  SITE_NAME,
  STUDIO_NAME,
  STUDIO_URL,
  CONTACT_EMAIL,
  CONTACT_CALENDLY,
  SOCIAL_BEHANCE,
  SOCIAL_INSTAGRAM,
  SOCIAL_LINKEDIN,
  SOCIAL_YOUTUBE,
} from '@/lib/constants'
import { getProjectCards } from '@/sanity/lib/project-data'
import { getAllPostSlugs } from '@/sanity/lib/post-data'
import { NOINDEX } from '@/lib/seo'

/**
 * `/llms.txt` — a plain-text map of the site for anything reading it as text
 * rather than rendering it.
 *
 * What this is and is not: it is a convention some answer engines have
 * announced support for, not a ranking signal and not a guarantee that any
 * model will read it. Nothing here is unavailable elsewhere — every claim and
 * every figure is already on the page it links to, and the structured data in
 * the root layout says the same things in JSON-LD. It exists because it is
 * cheap and because a model that *does* fetch it gets the shape of the site in
 * one request instead of crawling fifteen.
 *
 * Generated, not written by hand, so the case-study list cannot drift from the
 * one the site actually renders.
 */
export const dynamic = 'force-static'
export const revalidate = 86400

export async function GET() {
  // Soft launch: if crawlers are being kept out, this is a crawler aid.
  if (NOINDEX) {
    return new Response('Not found', { status: 404 })
  }

  const [projects, postSlugs] = await Promise.all([
    getProjectCards(),
    getAllPostSlugs(),
  ])

  const casos = (projects ?? [])
    .map(p => {
      const url = `${SITE_URL}/proyectos/${p.slug.current}`
      // `metric` is the one-line outcome the card already shows; it is the most
      // useful thing to carry here and it is not a number we made up.
      const cola = [p.client, p.year, p.metric].filter(Boolean).join(' · ')
      return `- [${p.title}](${url})${cola ? `: ${cola}` : ''}`
    })
    .join('\n')

  const body = `# ${SITE_NAME}

> ${SITE_NAME} es diseñador digital y creative technologist, con base en
> Bogotá, Colombia. Diseña, construye y automatiza productos digitales: UX/UI,
> sitios web, productos SaaS e inteligencia artificial aplicada al diseño y a
> los negocios.

Es un profesional independiente, no una agencia. ${STUDIO_NAME} (${STUDIO_URL})
es su estudio: la marca comercial desde la que desarrolla proyectos y presta
servicios digitales. No hay un equipo detrás.

- Sitio: ${SITE_URL}
- Idioma: español (es). Es la única versión del sitio; no hay árbol en inglés.
- Trabaja en remoto, en español e inglés, con clientes de Latinoamérica y de otros mercados.
- Contacto: ${SITE_URL}/contact · ${CONTACT_EMAIL}
- Agendar una llamada de 15 minutos: ${CONTACT_CALENDLY}

## Qué hace

- **Producto digital y SaaS** — diseño de productos y aplicaciones: flujos,
  arquitectura de información, design system y UI de alta fidelidad.
- **Sitios web, del diseño al código** — diseño y desarrollo en Next.js, Framer
  o Shopify, con dirección de arte propia y SEO técnico desde la base.
- **IA aplicada al diseño y al negocio** — funciones con modelos de lenguaje,
  asistentes que responden o califican y herramientas internas.
- **Automatización de procesos** — integraciones entre formularios, CRM, email,
  WhatsApp y analítica.

Formas de colaborar: proyecto completo, diseño para un equipo de producto,
colaboración con estudios y agencias, y conversaciones sobre roles de diseño de
producto o creative technology.

## Cifras

Las que el sitio publica, verificables en las páginas que las muestran:

- 40+ proyectos entregados
- 8 casos documentados en este sitio
- 11 clientes con testimonio atribuido (nombre, cargo y empresa) en ${SITE_URL}/#testimonios
- 6 disciplinas, del concepto al despliegue
- 24 h de tiempo de respuesta máximo

No hay premios, rankings ni certificaciones que reportar.

## Casos de estudio

Cada uno con contexto, proceso, decisiones de diseño y resultado:

${casos || '- (sin casos publicados en este momento)'}

## Páginas

- [Inicio](${SITE_URL}/) — presentación, cifras, proyectos seleccionados y testimonios.
- [Proyectos](${SITE_URL}/proyectos) — índice completo de casos.
- [Exploraciones](${SITE_URL}/exploraciones) — productos propios, experimentos 3D e IA aplicada.
- [Sobre mí](${SITE_URL}/sobre-mi) — trayectoria, capacidades, proceso y herramientas.
- [Journal](${SITE_URL}/journal) — ${postSlugs.length} artículo(s) sobre diseño de producto, IA aplicada y SaaS.
- [Tienda](${SITE_URL}/tienda) — componentes y plantillas para Framer.
- [Galería 3D](${SITE_URL}/galeria) — las portadas de los casos en una escena navegable.
- [Contacto](${SITE_URL}/contact) — formulario, WhatsApp y preguntas frecuentes.
- [Soporte](${SITE_URL}/soporte)
- [Privacidad](${SITE_URL}/privacidad)

## Perfiles

- LinkedIn: ${SOCIAL_LINKEDIN}
- Behance: ${SOCIAL_BEHANCE}
- Instagram: ${SOCIAL_INSTAGRAM}
- YouTube: ${SOCIAL_YOUTUBE}

## Datos estructurados

El sitio publica JSON-LD en todas sus páginas: Person como entidad principal,
Organization y ProfessionalService para ${STUDIO_NAME} con ${SITE_NAME} como
fundador, WebSite, OfferCatalog con los cuatro servicios, FAQPage en /contact,
BreadcrumbList y Article en los artículos, y Product en la tienda.
`

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=86400, stale-while-revalidate=604800',
    },
  })
}
