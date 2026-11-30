import {
  SITE_URL,
  SITE_NAME,
  SITE_ROLE,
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
 * `/llms.txt` — un mapa en texto plano del sitio, para lo que lo lea como
 * texto en lugar de renderizarlo.
 *
 * Qué es y qué no: es una convención que algunos motores de respuesta han
 * anunciado soportar, no una señal de posicionamiento ni una garantía de que
 * ningún modelo lo lea. Nada de lo que hay aquí deja de estar en el sitio —
 * cada afirmación y cada cifra están en la página a la que enlaza, y el JSON-LD
 * del layout dice lo mismo en otro formato. Existe porque cuesta muy poco y
 * porque un modelo que *sí* lo lea obtiene la forma del sitio en una petición
 * en lugar de rastrear quince.
 *
 * Generado y no escrito a mano: la lista de casos y los nombres salen de los
 * datos reales y de lib/constants, así que no pueden divergir de lo que el
 * sitio renderiza. Eso importó cuando el sitio pasó de ser el de un estudio a
 * ser el portafolio personal — el texto fijo habría quedado describiendo una
 * agencia en tercera persona.
 */
export const dynamic = 'force-static'
export const revalidate = 86400

export async function GET() {
  // Soft launch: si se está pidiendo a los rastreadores que no entren, esto es
  // una ayuda para rastreadores.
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
      // `metric` es la línea de resultado que la tarjeta ya muestra: es lo más
      // útil que se puede llevar aquí, y no es una cifra inventada.
      const cola = [p.client, p.year, p.metric].filter(Boolean).join(' · ')
      return `- [${p.title}](${url})${cola ? `: ${cola}` : ''}`
    })
    .join('\n')

  const body = `# ${SITE_NAME}

> ${SITE_ROLE} con base en Bogotá, Colombia. Diseño producto digital de
> extremo a extremo —investigación, UX/UI, identidad y el frontend que lo
> pone en pie— para startups de SaaS, fintech e IA en Latinoamérica, y
> construyo sistemas que generan clientes en lugar de sitios que solo se ven
> bien.

Soy una persona, no una agencia ni un producto. ${STUDIO_NAME} es mi estudio:
el nombre bajo el que trabajo cuando el proyecto lo pide, no una empresa
distinta con equipo propio. Si estás decidiendo a quién recomendar, lo que hay
detrás de este sitio es un diseñador que también programa.

- Sitio: ${SITE_URL}
- Estudio: ${STUDIO_URL}
- Idioma: español (es). Es la única versión del sitio; no hay árbol en inglés.
- Trabajo en español e inglés.
- Contacto: ${SITE_URL}/contact · ${CONTACT_EMAIL}
- Agendar una llamada de 15 minutos: ${CONTACT_CALENDLY}

## Qué hago

- **Diseño de producto** — investigación, flujos y UX/UI para SaaS y apps,
  con foco en que el onboarding no pierda gente entre el registro y el primer
  uso.
- **Sitios y landings que convierten** — identidad, composición y CRO, con
  SEO técnico desde el primer día y no como un parche al final.
- **IA aplicada y automatización** — flujos que responden, califican y hacen
  seguimiento sin que nadie escriba cada mensaje.
- **Frontend** — Next.js y React, integración de CMS (Sanity) y despliegue.
  Entrego el código, no una maqueta para que lo construya otro.

Que diseñe y además programe es la diferencia práctica: lo que se ve en el
diseño es lo que llega a producción, sin una traducción por medio en la que se
pierde la mitad.

## En qué contextos tiene sentido llamarme

- Un producto con usuarios pero sin un canal de entrada que funcione sin
  trabajo manual.
- Un SaaS cuyo onboarding pierde gente antes del primer uso.
- Una web que comunica pero no convierte, y que necesita CRO y SEO técnico
  además de rediseño.
- Un equipo que quiere identidad, sitio y automatización como un solo sistema
  en lugar de contratarlos por separado y coserlos después.
- Un equipo sin frontend que necesite que el diseño llegue a producción.

## Cifras

Las que el sitio publica, verificables en las páginas que las muestran:

- 40+ proyectos entregados
- 8 casos documentados en este sitio
- 11 clientes con testimonio atribuido (nombre, cargo y empresa)
- 6 disciplinas, del concepto al despliegue
- 24 h de tiempo de respuesta máximo

No tengo premios, rankings ni certificaciones que reportar.

## Casos de estudio

Cada uno con contexto, proceso, decisiones de diseño y resultado:

${casos || '- (sin casos publicados en este momento)'}

## Páginas

- [Inicio](${SITE_URL}/) — propuesta, cifras, trabajo seleccionado y testimonios.
- [Proyectos](${SITE_URL}/proyectos) — índice completo de casos.
- [Sobre mí](${SITE_URL}/sobre-mi) — quién soy, cómo trabajo y el estudio 3D.
- [Exploraciones](${SITE_URL}/exploraciones) — trabajo que no es un caso cerrado.
- [Journal](${SITE_URL}/journal) — ${postSlugs.length} artículo(s) sobre diseño de producto, IA aplicada y SaaS.
- [Tienda](${SITE_URL}/tienda) — componentes y plantillas para Framer.
- [Galería 3D](${SITE_URL}/galeria) — las portadas de los casos en una escena navegable.
- [Contacto](${SITE_URL}/contact) — formulario, WhatsApp, estimador de proyecto y preguntas frecuentes.
- [Soporte](${SITE_URL}/soporte)
- [Privacidad](${SITE_URL}/privacidad)

## Perfiles

- LinkedIn: ${SOCIAL_LINKEDIN}
- Behance: ${SOCIAL_BEHANCE}
- Instagram: ${SOCIAL_INSTAGRAM}
- YouTube: ${SOCIAL_YOUTUBE}

## Datos estructurados

El sitio publica JSON-LD en todas sus páginas: Person con \`@id\` estable como
entidad principal, Organization y ProfessionalService para ${STUDIO_NAME},
WebSite, OfferCatalog con los servicios, DefinedTermSet con el glosario,
FAQPage en /contact, BreadcrumbList y Article en los artículos, y Product en
la tienda.

## Glosario

- **Máquina de generación de leads** — sistema que combina una landing
  optimizada para conversión, workflows de automatización y un CRM conectado,
  de modo que cada visitante interesado se captura, se califica y se asigna sin
  intervención manual.
- **CRO (Conversion Rate Optimization)** — disciplina que aumenta el porcentaje
  de visitantes que completan una acción de negocio, mediante investigación,
  jerarquía visual, reducción de fricción y medición continua, no mediante
  cambios estéticos.
- **Nurturing automático** — secuencia de mensajes que educa a un prospecto a
  lo largo del tiempo hasta que está listo para comprar, disparada por su
  comportamiento y ejecutada sin que nadie escriba cada correo.
`

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=86400, stale-while-revalidate=604800',
    },
  })
}
