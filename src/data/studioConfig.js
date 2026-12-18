// studioConfig.js — Configuración institucional única de Martínez & Asociados (Asesores de Negocio)

const env = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env : {};

export const STUDIO_INFO = {
  name: 'Martínez & Asociados — Asesores de Negocio',
  shortName: 'Martínez & Asociados',
  subtitle: 'Asesores de Negocio',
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

export const CONSULTATION_POLICY = {
  feeAmount: 20000,
  feeDisplay: '$20.000',
  currency: 'ARS',
  paymentMethod: 'Transferencia bancaria anticipada',
  responseWindow: '24 a 48 hs hábiles',
  summary:
    'La consulta profesional tiene un valor de $20.000 (pago anticipado por transferencia bancaria). Una vez confirmado el pago, coordinamos la atención en un plazo de 24 a 48 hs hábiles.',
  bankDetails: {
    bankName: env.VITE_PAYMENT_BANK || 'Banco a confirmar (configurar en studioConfig.js)',
    accountHolder: env.VITE_PAYMENT_HOLDER || 'Martínez & Asociados — Asesores de Negocio',
    alias: env.VITE_PAYMENT_ALIAS || 'MARTINEZ.ASOC.TUC',
    cbu: env.VITE_PAYMENT_CBU || '0000000000000000000000',
    cuit: env.VITE_PAYMENT_CUIT || '30-00000000-0',
  },
};

export const SERVICE_AREAS = [
  'Monotributistas / Impuestos',
  'Responsables Inscriptos / Empresas',
  'Balances y Auditoría',
  'Procesos y RR.HH.',
  'Trámites Puntuales',
];

export const CONSULTATION_CHANNELS = [
  {
    value: 'WhatsApp',
    label: 'WhatsApp',
    hint: 'Respuesta y seguimiento por chat/audio',
  },
  {
    value: 'Mail',
    label: 'Mail',
    hint: 'Devolución escrita y documentación por correo',
  },
  {
    value: 'Google Meet',
    label: 'Google Meet',
    hint: 'Videollamada agendada con un profesional',
  },
];

// 4 rutas principales limpias (Equipo y Preguntas Frecuentes viven dentro de Inicio)
export const NAV_LINKS = [
  {
    id: 'inicio',
    label: 'Inicio',
    hint: 'Quiénes somos, equipo y preguntas frecuentes',
  },
  {
    id: 'servicios',
    label: 'Servicios',
    hint: 'Monotributistas, Empresas y Trámites puntuales',
  },
  {
    id: 'termometro',
    label: 'Diagnóstico PyME',
    hint: 'Detectá puntos débiles y riesgos operativos',
  },
  {
    id: 'contacto',
    label: 'Consulta / Contacto',
    hint: 'Turnos ($20.000), transferencia y San Luis 309',
  },
];
