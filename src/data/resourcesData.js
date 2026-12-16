// resourcesData.js — Vencimientos clave en Tucumán, checklist mensual y preguntas frecuentes

export const DEADLINE_FILTERS = [
  { id: 'all', label: 'Todos' },
  { id: 'ARCA / AFIP', label: 'ARCA / AFIP' },
  { id: 'DGR Tucumán', label: 'DGR Tucumán' },
  { id: 'Municipal / Laboral', label: 'TEM y F.931' },
];

export const TAX_DEADLINES = [
  {
    id: 'iva-digital',
    windowLabel: 'Día 18 al 22',
    organism: 'ARCA / AFIP',
    category: 'ARCA / AFIP',
    title: 'IVA y Libro IVA Digital',
    description:
      'Según terminación de CUIT. Conciliamos tus comprobantes de ventas y compras antes del cierre para evitar saldos mal calculados.',
    plainSummary: 'Impuesto nacional mensual sobre ventas y compras.',
    whoPaysIt: 'Responsables Inscriptos y Sociedades',
    urgency: 'alta',
    consultArea: 'Impuestos',
  },
  {
    id: 'iibb-dgr',
    windowLabel: 'Día 15 al 19',
    organism: 'DGR Tucumán · CM',
    category: 'DGR Tucumán',
    title: 'Ingresos Brutos y Salud Pública',
    description:
      'Liquidación provincial en Rentas de Tucumán, control de padrón de riesgo y descuento de retenciones bancarias ya aplicadas.',
    plainSummary: 'Impuesto provincial de Tucumán sobre la facturación del mes.',
    whoPaysIt: 'Comercios, profesionales no exentos y empresas',
    urgency: 'alta',
    consultArea: 'Impuestos',
  },
  {
    id: 'monotributo',
    windowLabel: 'Hasta el día 20',
    organism: 'ARCA / AFIP',
    category: 'ARCA / AFIP',
    title: 'Monotributo (Cuota Mensual)',
    description:
      'Cuota fija mensual que unifica impuesto, jubilación y obra social. Controlamos tu facturación acumulada para evitar recargos o exclusión.',
    plainSummary: 'Cuota mensual simplificada para pequeños contribuyentes.',
    whoPaysIt: 'Emprendedores, comercios chicos, oficios y profesionales',
    urgency: 'normal',
    consultArea: 'Impuestos',
  },
  {
    id: 'f931-tem',
    windowLabel: 'Día 07 al 11',
    organism: 'F.931 · TEM Municipal',
    category: 'Municipal / Laboral',
    title: 'Cargas Sociales y Tributo Municipal',
    description:
      'Aportes y contribuciones de empleados (F.931 / Libro de Sueldos Digital) y Tributo Económico Municipal (TEM) en San Miguel de Tucumán.',
    plainSummary: 'Aportes de empleados registrados y tributo comercial municipal.',
    whoPaysIt: 'Comercios con local habilitado y empleadores',
    urgency: 'normal',
    consultArea: 'Impuestos',
  },
];

export const MONTHLY_CHECKLIST_ITEMS = [
  {
    id: 'c1',
    label: 'Enviar facturas de compras, ventas y notas de crédito del mes cerrado',
    timing: 'Día 1 al 5',
  },
  {
    id: 'c2',
    label: 'Descargar resúmenes de bancos, tarjetas y billeteras virtuales',
    timing: 'Día 1 al 5',
  },
  {
    id: 'c3',
    label: 'Informar novedades de personal (altas, licencias, faltas u horas extras)',
    timing: 'Antes del día 4',
  },
  {
    id: 'c4',
    label: 'Revisar retenciones y percepciones descontadas en DGR Tucumán',
    timing: 'Día 10 al 12',
  },
  {
    id: 'c5',
    label: 'Confirmar proyección de IVA, Ingresos Brutos o tope de Monotributo',
    timing: 'Día 12 al 15',
  },
];

export const FAQ_ITEMS = [
  {
    question: '¿Me sirven si recién empiezo con un comercio chico, oficio o emprendimiento?',
    answer:
      'Sí, totalmente. Acompañamos desde quienes sacan su primer Monotributo o abren un comercio inicial hasta empresas consolidadas con decenas de empleados. Explicamos cada paso en palabras claras, sin tecnicismos innecesarios.',
  },
  {
    question: '¿Cómo es el traspaso si hoy ya trabajo con otro contador o estudio?',
    answer:
      'Coordinamos toda la transición de forma ordenada y sin fricciones. Revisamos claves fiscales, presentaciones previas y saldos a favor en ARCA/AFIP y DGR Tucumán para que tu negocio no pierda ningún vencimiento ni historial.',
  },
  {
    question: '¿Trabajan con personas y empresas fuera de San Miguel de Tucumán?',
    answer:
      'Sí. Atendemos presencialmente en nuestras oficinas de San Luis 309 (con turno previo) y trabajamos de forma 100% digital por WhatsApp y videollamada con comercios y empresas de toda la provincia, el NOA y el resto del país.',
  },
  {
    question: '¿Cómo funciona el servicio de búsqueda y selección de personal?',
    answer:
      'Definimos junto a vos el perfil exacto que necesitás (cajero, vendedor, administrativo, encargado, etc.), publicamos, filtramos currículums, realizamos entrevistas y te presentamos una terna finalista con informe claro. También gestionamos el alta laboral.',
  },
  {
    question: '¿Qué necesito tener listo para la primera consulta?',
    answer:
      'Solo tu número de CUIT (si ya contás con uno) y contarnos con tus palabras qué hacés y qué necesitás ordenar. Si completás el Termómetro de Gestión PyME en esta misma web, Nicolás o Sebastián reciben tu caso estructurado desde el primer minuto.',
  },
];
