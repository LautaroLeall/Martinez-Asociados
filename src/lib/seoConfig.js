// seoConfig.js — Fuente única de SEO/GEO local en San Miguel de Tucumán (testeable en Node y usada por Vite)
import { STUDIO_INFO } from '../data/studioConfig.js';
import { SERVICE_MODULES } from '../data/servicesData.js';
import { TEAM_MEMBERS } from '../data/teamData.js';
import { FAQ_ITEMS } from '../data/faqData.js';

const rawEnvUrl =
  typeof import.meta !== 'undefined' && import.meta.env
    ? import.meta.env.VITE_APP_URL
    : typeof process !== 'undefined'
      ? process.env?.VITE_APP_URL
      : '';

export const DEFAULT_SITE_URL = 'https://martinez-asociadoss.vercel.app';

export const SITE_URL = (
  rawEnvUrl && /^https:\/\/(?!localhost\b)/i.test(rawEnvUrl) ? rawEnvUrl : DEFAULT_SITE_URL
).replace(/\/+$/, '');

export const SITE_HOSTNAME = SITE_URL.replace(/^https?:\/\//i, '').split('/')[0];

export const SEO_IMAGES = {
  ogBanner: '/og-banner.png',
  ogWidth: 1200,
  ogHeight: 630,
  ogType: 'image/png',
  ogAlt:
    'Martínez & Asociados — Estudio Contable, Impositivo y de Gestión PyME en San Luis 309, San Miguel de Tucumán',
  appleTouchIcon: '/apple-touch-icon.png',
  faviconIco: '/favicon.ico',
  faviconSvg: '/favicon.svg',
  favicon32: '/favicon-32x32.png',
  favicon16: '/favicon-16x16.png',
  icon192: '/icon-192.png',
  icon512: '/icon-512.png',
  iconMaskable512: '/icon-maskable-512.png',
};

export const SEO_META = {
  title: 'Martínez & Asociados — Asesores Contables | San Miguel de Tucumán',
  shortTitle: 'Martínez & Asociados — Asesores Contables',
  ogTitle: 'Martínez & Asociados — Asesores Contables | Tucumán',
  description:
    'Estudio contable e impositivo en San Luis 309, San Miguel de Tucumán. Impuestos (ARCA/AFIP, DGR Tucumán, TEM), balances CGCET, auditoría, procesos y RR.HH. para PyMEs.',
  ogDescription:
    'Contabilidad estratégica, planificación impositiva (ARCA, DGR Tucumán, TEM), balances CGCET, auditoría, procesos y selección de personal en San Luis 309, Tucumán.',
  twitterDescription:
    'Impuestos (ARCA, DGR, TEM), balances certificados CGCET, auditoría, procesos PyME y RR.HH. en San Luis 309, San Miguel de Tucumán.',
  keywords: [
    'estudio contable en Tucumán',
    'estudio contable San Miguel de Tucumán',
    'asesores contables Tucumán',
    'asesores de negocio Tucumán',
    'contadores públicos Tucumán',
    'Martínez & Asociados',
    'Martínez & Asoc.',
    'Martínez y Asociados Tucumán',
    'contador para PyMEs Tucumán',
    'impuestos ARCA AFIP Tucumán',
    'Ingresos Brutos DGR Tucumán',
    'Tributo Económico Municipal TEM Tucumán',
    'recupero retenciones SIRCREB Tucumán',
    'Monotributo y recategorización Tucumán',
    'estados contables certificados CGCET',
    'certificación de ingresos CGCET',
    'auditoría externa e interna PyME',
    'diseño de procesos administrativos PyME',
    'reclutamiento de personal Tucumán',
    'liquidación de sueldos F.931 Tucumán',
    'asesoramiento contable NOA',
    'San Luis 309 San Miguel de Tucumán',
  ],
  locale: 'es_AR',
  language: 'es-AR',
  themeColor: '#08565E',
  backgroundColor: '#F4F3EB',
  robots: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
};

export const GEO_META = {
  region: 'AR-T',
  placename: `${STUDIO_INFO.city}, ${STUDIO_INFO.province}, Argentina`,
  position: `${STUDIO_INFO.coordinates.lat};${STUDIO_INFO.coordinates.lng}`,
  icbm: `${STUDIO_INFO.coordinates.lat}, ${STUDIO_INFO.coordinates.lng}`,
};

export function buildStructuredData(baseUrl = SITE_URL) {
  const cleanBase = String(baseUrl || SITE_URL).replace(/\/+$/, '');

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AccountingService',
        '@id': `${cleanBase}/#organization`,
        name: STUDIO_INFO.name,
        alternateName: [
          'Martínez & Asociados',
          'Martínez & Asoc. — Asesores de Negocio',
          'Martínez y Asociados Asesores Contables',
          'Estudio Contable Martínez y Asociados Tucumán',
        ],
        url: `${cleanBase}/`,
        logo: {
          '@type': 'ImageObject',
          url: `${cleanBase}${SEO_IMAGES.icon512}`,
          width: 512,
          height: 512,
        },
        image: {
          '@type': 'ImageObject',
          url: `${cleanBase}${SEO_IMAGES.ogBanner}`,
          width: SEO_IMAGES.ogWidth,
          height: SEO_IMAGES.ogHeight,
          caption: SEO_IMAGES.ogAlt,
        },
        description: SEO_META.description,
        telephone: `+${STUDIO_INFO.whatsappNumber}`,
        priceRange: '$$',
        hasMap: STUDIO_INFO.mapsUrl,
        address: {
          '@type': 'PostalAddress',
          streetAddress: STUDIO_INFO.streetAddress,
          addressLocality: STUDIO_INFO.city,
          addressRegion: STUDIO_INFO.province,
          postalCode: STUDIO_INFO.postalCode,
          addressCountry: STUDIO_INFO.country,
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: STUDIO_INFO.coordinates.lat,
          longitude: STUDIO_INFO.coordinates.lng,
        },
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: `+${STUDIO_INFO.whatsappNumber}`,
            contactType: 'customer service',
            areaServed: 'AR',
            availableLanguage: ['Spanish'],
          },
        ],
        areaServed: [
          { '@type': 'City', name: 'San Miguel de Tucumán' },
          { '@type': 'City', name: 'Yerba Buena' },
          { '@type': 'City', name: 'Tafí Viejo' },
          { '@type': 'AdministrativeArea', name: 'Tucumán' },
          { '@type': 'AdministrativeArea', name: 'Noroeste Argentino (NOA)' },
          { '@type': 'Country', name: 'Argentina' },
        ],
        openingHours: STUDIO_INFO.openingHoursSchema,
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '08:30',
            closes: '13:00',
          },
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '16:30',
            closes: '20:00',
          },
        ],
        sameAs: [STUDIO_INFO.instagramUrl, `https://wa.me/${STUDIO_INFO.whatsappNumber}`],
        employee: TEAM_MEMBERS.map((member) => ({
          '@type': 'Person',
          name: member.name,
          jobTitle: `${member.title} — ${member.specialty}`,
        })),
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Servicios Contables, Impositivos, Auditoría, Procesos y RR.HH.',
          itemListElement: SERVICE_MODULES.map((service) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: service.title,
              description: service.summary,
              areaServed: 'Tucumán, Argentina',
            },
          })),
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${cleanBase}/#website`,
        url: `${cleanBase}/`,
        name: STUDIO_INFO.name,
        inLanguage: SEO_META.language,
        publisher: { '@id': `${cleanBase}/#organization` },
      },
      {
        '@type': 'FAQPage',
        '@id': `${cleanBase}/#faq`,
        mainEntity: FAQ_ITEMS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };
}

export function buildRobotsTxt(baseUrl = SITE_URL) {
  const cleanBase = String(baseUrl || SITE_URL).replace(/\/+$/, '');
  return [
    '# Martínez & Asociados — robots.txt generado automáticamente',
    'User-agent: *',
    'Allow: /',
    'Allow: /og-banner.png',
    'Allow: /icon-512.png',
    'Allow: /apple-touch-icon.png',
    'Allow: /favicon.ico',
    'Allow: /llms.txt',
    'Allow: /manifest.json',
    'Allow: /.well-known/security.txt',
    '',
    `Sitemap: ${cleanBase}/sitemap.xml`,
    '',
  ].join('\n');
}

function escapeXml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function buildSitemapXml(
  baseUrl = SITE_URL,
  lastmod = new Date().toISOString().slice(0, 10)
) {
  const cleanBase = String(baseUrl || SITE_URL).replace(/\/+$/, '');
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset',
    '  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '  xmlns:xhtml="http://www.w3.org/1999/xhtml"',
    '  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"',
    '>',
    '  <url>',
    `    <loc>${cleanBase}/</loc>`,
    `    <lastmod>${lastmod}</lastmod>`,
    '    <changefreq>weekly</changefreq>',
    '    <priority>1.0</priority>',
    `    <xhtml:link rel="alternate" hreflang="es-AR" href="${cleanBase}/" />`,
    `    <xhtml:link rel="alternate" hreflang="es" href="${cleanBase}/" />`,
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${cleanBase}/" />`,
    '    <image:image>',
    `      <image:loc>${cleanBase}${SEO_IMAGES.ogBanner}</image:loc>`,
    `      <image:title>${escapeXml(STUDIO_INFO.name)}</image:title>`,
    `      <image:caption>${escapeXml(SEO_IMAGES.ogAlt)}</image:caption>`,
    '    </image:image>',
    '  </url>',
    '</urlset>',
    '',
  ].join('\n');
}

export function buildManifestJson() {
  return JSON.stringify(
    {
      name: STUDIO_INFO.name,
      short_name: STUDIO_INFO.shortName,
      description: SEO_META.description,
      lang: SEO_META.language,
      start_url: '/',
      scope: '/',
      display: 'standalone',
      orientation: 'portrait-primary',
      background_color: SEO_META.backgroundColor,
      theme_color: SEO_META.themeColor,
      categories: ['business', 'finance'],
      icons: [
        {
          src: SEO_IMAGES.icon192,
          sizes: '192x192',
          type: 'image/png',
          purpose: 'any',
        },
        {
          src: SEO_IMAGES.icon512,
          sizes: '512x512',
          type: 'image/png',
          purpose: 'any',
        },
        {
          src: SEO_IMAGES.iconMaskable512,
          sizes: '512x512',
          type: 'image/png',
          purpose: 'maskable',
        },
        {
          src: SEO_IMAGES.faviconSvg,
          sizes: 'any',
          type: 'image/svg+xml',
        },
      ],
    },
    null,
    2
  );
}

export function buildLlmsTxt(baseUrl = SITE_URL) {
  const cleanBase = String(baseUrl || SITE_URL).replace(/\/+$/, '');
  const serviceLines = SERVICE_MODULES.map((s) => `- ${s.title}: ${s.summary}`);
  const teamLines = TEAM_MEMBERS.map((m) => `- ${m.name} (${m.title}) — ${m.specialty}`);

  return [
    `# ${STUDIO_INFO.name}`,
    '',
    `> ${SEO_META.description}`,
    '',
    '## Ubicación y Contacto',
    `- Dirección: ${STUDIO_INFO.streetAddress} (${STUDIO_INFO.crossStreets}), ${STUDIO_INFO.city}, ${STUDIO_INFO.province}, Argentina`,
    `- Coordenadas: ${STUDIO_INFO.coordinates.lat}, ${STUDIO_INFO.coordinates.lng} (AR-T)`,
    `- Horarios: ${STUDIO_INFO.hoursLabel}`,
    `- WhatsApp oficial: ${STUDIO_INFO.whatsappDisplay} (https://wa.me/${STUDIO_INFO.whatsappNumber})`,
    `- Instagram: ${STUDIO_INFO.instagramHandle} (${STUDIO_INFO.instagramUrl})`,
    `- Sitio web: ${cleanBase}/`,
    '',
    '## Cinco Áreas de Servicio',
    ...serviceLines,
    '',
    '## Equipo Multidisciplinario',
    ...teamLines,
    '',
  ].join('\n');
}

export function buildSecurityTxt(baseUrl = SITE_URL) {
  const cleanBase = String(baseUrl || SITE_URL).replace(/\/+$/, '');
  return [
    `Contact: https://wa.me/${STUDIO_INFO.whatsappNumber}`,
    `Canonical: ${cleanBase}/.well-known/security.txt`,
    'Preferred-Languages: es, en',
    '',
  ].join('\n');
}
