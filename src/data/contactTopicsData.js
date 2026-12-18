// contactTopicsData.js — Motivos sugeridos y responsable asignado según las 5 áreas de contacto

export const CONTACT_TOPICS_BY_AREA = {
  'Monotributistas / Impuestos': {
    lead: 'CPN Nicolás Martínez · CPN María Lucía Dibi',
    prompt: '¿Qué necesitás resolver como Monotributista?',
    placeholderReason:
      'Ej: Quiero controlar mi facturación acumulada antes de la recategorización o darme de alta en DGR Tucumán.',
    topics: [
      { id: 'alta-mono', label: 'Alta de Monotributo e inicio de actividad' },
      { id: 'recategorizacion', label: 'Control de topes y recategorización' },
      { id: 'dgr-tem-mono', label: 'DGR Tucumán, TEM y facturación electrónica' },
      { id: 'pase-ri', label: 'Planificación de pase a Responsable Inscripto' },
    ],
  },
  'Responsables Inscriptos / Empresas': {
    lead: 'CPN Nicolás Martínez · CPN Gustavo Recupero',
    prompt: '¿Qué tema impositivo o societario querés abordar?',
    placeholderReason:
      'Ej: Buscamos estudio para IVA, DGR Tucumán, Convenio Multilateral y planificación anual de Ganancias.',
    topics: [
      { id: 'iva-dgr-cm', label: 'IVA, Ganancias, DGR Tucumán / Convenio Multilateral' },
      { id: 'traspaso-estudio', label: 'Traspaso contable desde otro estudio' },
      { id: 'planificacion-fiscal', label: 'Planificación tributaria y calendario preventivo' },
      { id: 'sociedad-srl-sa', label: 'Asesoramiento mensual para SRL / SA' },
    ],
  },
  'Balances y Auditoría': {
    lead: 'CPN Hebe Guerrero · CPN Gustavo Recupero',
    prompt: '¿Qué documentación o control contable necesitás hoy?',
    placeholderReason:
      'Ej: Necesitamos balance anual certificado ante el CGCET para banco o auditar caja diaria y stock.',
    topics: [
      { id: 'balance-cgcet', label: 'Balance anual / intermedio certificado CGCET' },
      { id: 'auditoria-caja-stock', label: 'Auditoría interna de caja, stock y cuentas' },
      { id: 'carpeta-bancaria', label: 'Carpeta contable para banco o licitación' },
      { id: 'costos-margenes', label: 'Control de rentabilidad y costos mensuales' },
    ],
  },
  'Procesos y RR.HH.': {
    lead: 'Lic. Sebastián Martínez · María Laura Ugarte',
    prompt: '¿Qué aspecto del equipo o procesos querés ordenar?',
    placeholderReason:
      'Ej: Necesitamos tercerizar liquidación de sueldos F.931, buscar personal o diseñar procesos de caja.',
    topics: [
      { id: 'sueldos-f931', label: 'Liquidación de sueldos F.931 y procesos/RR.HH.' },
      { id: 'busqueda-personal', label: 'Búsqueda y selección de personal' },
      { id: 'diseno-procesos', label: 'Diseño de circuitos de caja, compras y roles' },
      { id: 'tableros-datos', label: 'Tableros de control e indicadores PyME' },
    ],
  },
  'Trámites Puntuales': {
    lead: 'CPN Nicolás Martínez · CPN Hebe Guerrero',
    prompt: '¿Qué trámite o gestión puntual necesitás destrabar?',
    placeholderReason:
      'Ej: Necesito una certificación de ingresos ante el CGCET o destrabar retenciones SIRCREB en mi banco.',
    topics: [
      { id: 'certificacion-cgcet', label: 'Certificación de ingresos / contable CGCET' },
      { id: 'sircreb-dgr', label: 'Recupero de retenciones bancarias (SIRCREB / DGR)' },
      { id: 'tramite-arca-dgr', label: 'Trámite puntual ARCA/DGR o regularización de deuda' },
      { id: 'consulta-puntual', label: 'Segunda opinión profesional o consulta puntual' },
    ],
  },
};

export function getContactAreaConfig(area) {
  return (
    CONTACT_TOPICS_BY_AREA[area] ?? CONTACT_TOPICS_BY_AREA['Monotributistas / Impuestos']
  );
}
