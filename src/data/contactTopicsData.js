// contactTopicsData.js — Motivos y sugerencias dinámicas según el área elegida en el formulario

export const CONTACT_TOPICS_BY_AREA = {
  Impuestos: {
    lead: 'CPN Nicolás Martínez',
    prompt: '¿Qué querés consultar o resolver en el área impositiva?',
    placeholderNotes:
      'Ej: Quiero revisar retenciones de DGR Tucumán, recategorizar Monotributo o hacer traspaso desde otro estudio.',
    topics: [
      { id: 'monotributo', label: 'Monotributo / recategorización' },
      { id: 'iva-dgr-tem', label: 'IVA, DGR Tucumán y TEM' },
      { id: 'retenciones-sircreb', label: 'Retenciones bancarias (SIRCREB)' },
      { id: 'traspaso-estudio', label: 'Traspaso desde otro contador' },
    ],
  },
  'Balances/Auditoría': {
    lead: 'CPN Hebe Guerrero · CPN Gustavo Recupero',
    prompt: '¿Qué documentación o control contable necesitás hoy?',
    placeholderNotes:
      'Ej: Necesitamos balance anual certificado ante el CGCET para presentar en el banco o auditar caja y stock.',
    topics: [
      { id: 'balance-anual', label: 'Balance anual o intermedio' },
      { id: 'certificacion-cgcet', label: 'Certificación ante el CGCET' },
      { id: 'auditoria-caja-stock', label: 'Auditoría de caja y stock' },
      { id: 'carpeta-bancaria', label: 'Carpeta para banco o licitación' },
    ],
  },
  'Asesoramiento PyME': {
    lead: 'Lic. Sebastián Martínez · María Laura Ugarte',
    prompt: '¿Qué aspecto de la gestión diaria querés ordenar primero?',
    placeholderNotes:
      'Ej: Queremos ordenar circuitos de compras/caja diaria, calcular costos reales o armar tableros de gestión.',
    topics: [
      { id: 'circuitos-caja', label: 'Orden de circuitos y caja diaria' },
      { id: 'costos-margenes', label: 'Estructura de costos y márgenes' },
      { id: 'tableros-datos', label: 'Tableros y toma de decisiones' },
      { id: 'proyeccion-escala', label: 'Proyección y crecimiento PyME' },
    ],
  },
  'Reclutamiento RR.HH.': {
    lead: 'Lic. Sebastián Martínez',
    prompt: '¿Qué necesidad tenés hoy con tu equipo o búsquedas laborales?',
    placeholderNotes:
      'Ej: Buscamos incorporar un perfil administrativo/comercial o tercerizar la liquidación de sueldos y F.931.',
    topics: [
      { id: 'busqueda-seleccion', label: 'Búsqueda y selección de personal' },
      { id: 'sueldos-f931', label: 'Liquidación de sueldos y F.931' },
      { id: 'encuadre-laboral', label: 'Encuadre laboral y convenio' },
      { id: 'roles-equipo', label: 'Definición de roles y equipo' },
    ],
  },
};

export function getContactAreaConfig(area) {
  return CONTACT_TOPICS_BY_AREA[area] ?? CONTACT_TOPICS_BY_AREA.Impuestos;
}
