// studioConfig.js — Configuración institucional única de Martínez & Asociados

export const STUDIO_INFO = {
  name: 'Martínez & Asociados — Asesores Contables',
  shortName: 'Martínez & Asociados',
  subtitle: 'Asesores Contables',
  streetAddress: 'San Luis 309',
  crossStreets: 'entre Crisóstomo Álvarez y San Lorenzo',
  city: 'San Miguel de Tucumán',
  province: 'Tucumán',
  postalCode: 'T4000',
  country: 'AR',
  fullAddress: 'San Luis 309, San Miguel de Tucumán, Tucumán',
  coordinates: {
    lat: -26.8322,
    lng: -65.2072,
  },
  hoursLabel: 'Lunes a Viernes de 08:30 a 13:00 y 16:30 a 20:00 hs',
  hoursShort: 'Lun a Vie · 08:30–13:00 y 16:30–20:00 hs',
  openingHoursSchema: 'Mo-Fr 08:30-13:00, Mo-Fr 16:30-20:00',
  whatsappNumber: '5493815865561',
  whatsappDisplay: '+54 9 3815 86-5561',
  whatsappFallbackUrl: 'https://wa.link/9y9nn4',
  whatsappOwner: 'CPN Nicolás Martínez',
  instagramHandle: '@asesores_martinezyasociados',
  instagramUrl: 'https://instagram.com/asesores_martinezyasociados',
  mapsUrl:
    'https://maps.google.com/?q=San+Luis+309,+San+Miguel+de+Tucuman,+Tucuman,+Argentina',
};

export const SERVICE_AREAS = [
  'Impuestos',
  'Balances/Auditoría',
  'Asesoramiento PyME',
  'Reclutamiento RR.HH.',
];

export const CONSULTATION_MODALITIES = [
  {
    value: 'Reunión presencial en San Luis 309',
    shortLabel: 'Presencial (San Luis 309)',
  },
  {
    value: 'Videollamada',
    shortLabel: 'Videollamada',
  },
  {
    value: 'Chat por WhatsApp',
    shortLabel: 'Chat por WhatsApp',
  },
];

export const CONSULTATION_URGENCIES = [
  {
    value: 'Urgente (esta semana)',
    shortLabel: 'Esta semana',
  },
  {
    value: 'Próximos días',
    shortLabel: 'Próximos días',
  },
  {
    value: 'Planificando a futuro',
    shortLabel: 'Planificación',
  },
];

export const ALERT_CHANNELS = [
  {
    value: 'WhatsApp',
    label: 'Solo WhatsApp',
    hint: 'Aviso directo al celular',
  },
  {
    value: 'Email',
    label: 'Solo Correo',
    hint: 'Recordatorio por email',
  },
  {
    value: 'WhatsApp y Email',
    label: 'WhatsApp y Email',
    hint: 'Doble aviso preventivo',
  },
];

export const CUIT_ENDINGS = ['Todos', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

export const NAV_LINKS = [
  {
    id: 'etapas',
    label: 'Soluciones',
    hint: 'Planes según la etapa de tu negocio',
  },
  {
    id: 'termometro',
    label: 'Diagnóstico',
    hint: 'Termómetro PyME de 4 preguntas (1 min)',
  },
  {
    id: 'equipo',
    label: 'Equipo',
    hint: 'Contadores y especialistas en Tucumán',
  },
  {
    id: 'vencimientos',
    label: 'Vencimientos',
    hint: 'Fechas clave, alertas y preguntas frecuentes',
  },
  {
    id: 'contacto',
    label: 'Ubicación',
    hint: 'Consulta calificada y oficinas en San Luis 309',
  },
];

export const QUICK_WHATSAPP_OPTIONS = [
  {
    id: 'impuestos',
    area: 'Impuestos',
    title: 'Impuestos, Monotributo y DGR',
    description: 'ARCA/AFIP, Rentas Tucumán, TEM y recupero de retenciones.',
    lead: 'CPN Nicolás Martínez',
    message:
      'Hola Martínez & Asociados, quiero hacer una consulta sobre impuestos (Monotributo, IVA, DGR Tucumán o TEM).',
  },
  {
    id: 'contable',
    area: 'Balances/Auditoría',
    title: 'Balances, Certificaciones y Auditoría',
    description: 'Estados contables certificados ante CGCET y control de caja/stock.',
    lead: 'CPN Hebe Guerrero · CPN Gustavo Recupero',
    message:
      'Hola Martínez & Asociados, necesito asesoramiento sobre balances, certificaciones contables o auditoría.',
  },
  {
    id: 'rrhh',
    area: 'Reclutamiento RR.HH.',
    title: 'Búsqueda de Personal, Sueldos y Procesos',
    description: 'Selección de empleados, F.931 y orden administrativo PyME.',
    lead: 'Lic. Sebastián Martínez',
    message:
      'Hola Martínez & Asociados, quiero consultar por búsqueda de personal, sueldos o diseño de procesos para mi negocio.',
  },
];
