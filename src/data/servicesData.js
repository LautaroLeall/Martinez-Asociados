// servicesData.js — Servicios estructurados en 3 pestañas: Monotributistas, RI/Empresas y Trámites Puntuales

export const SERVICE_CATEGORY_TABS = [
  {
    id: 'monotributistas',
    order: '01',
    label: 'Monotributistas',
    shortLabel: 'Monotributo',
    eyebrow: 'Emprendedores, Oficios y Comercios Iniciales',
    headline: 'Acompañamiento mensual para operar en regla y sin sorpresas',
    description:
      'Controlamos tu facturación acumulada, tus vencimientos en ARCA/AFIP y DGR Tucumán, y te avisamos con tiempo antes de cualquier recategorización o cambio de régimen.',
    defaultArea: 'Monotributistas / Impuestos',
    leadName: 'CPN Nicolás Martínez · CPN María Lucía Dibi',
    items: [
      {
        id: 'mono-altas',
        iconKey: 'impuestos',
        title: 'Altas, encuadre inicial y facturación electrónica',
        summary:
          'Dejamos tu actividad formalizada desde el día uno con la categoría correcta y facturación lista.',
        bullets: [
          'Inscripción en Monotributo (ARCA/AFIP) y habilitación de punto de venta.',
          'Alta en Ingresos Brutos (DGR Tucumán) y Tributo Económico Municipal (TEM).',
          'Guía práctica para emitir facturas electrónicas sin errores.',
        ],
        targetArea: 'Monotributistas / Impuestos',
        defaultTopic: 'Alta de Monotributo e inicio de actividad',
        leadName: 'CPN María Lucía Dibi',
        leadRole: 'Contadora Pública Nacional · Gestión Tributaria',
        leadPhoto: '/images/team/maria-lucia-dibi.jpg',
      },
      {
        id: 'mono-control',
        iconKey: 'contabilidad',
        title: 'Control mensual de facturación, topes y recategorización',
        summary:
          'Seguimiento mes a mes para que nunca te excluyan de oficio por pasarte de categoría.',
        bullets: [
          'Monitoreo acumulado de los últimos 12 meses de ventas y compras.',
          'Recategorización semestral planificada con estimación de cuota.',
          'Control de cuenta corriente en ARCA y débitos/credenciales de obra social.',
        ],
        targetArea: 'Monotributistas / Impuestos',
        defaultTopic: 'Control de topes y recategorización',
        leadName: 'CPN María Lucía Dibi',
        leadRole: 'Contadora Pública Nacional · Gestión Tributaria',
        leadPhoto: '/images/team/maria-lucia-dibi.jpg',
      },
      {
        id: 'mono-pase-ri',
        iconKey: 'procesos',
        title: 'Acompañamiento para pasar a Responsable Inscripto',
        summary:
          'Si tu negocio creció y estás cerca del tope, proyectamos los números antes de dar el salto.',
        bullets: [
          'Simulación comparativa de IVA, Ganancias e Ingresos Brutos.',
          'Ordenamiento de compras con factura A para aprovechar crédito fiscal.',
          'Traspaso prolijo y sin multas ni períodos descubiertos.',
        ],
        targetArea: 'Monotributistas / Impuestos',
        defaultTopic: 'Planificación de pase a Responsable Inscripto',
        leadName: 'CPN Nicolás Martínez',
        leadRole: 'Contador Público Nacional · Impuestos y Auditoría',
        leadPhoto: '/images/team/nicolas-martinez.jpg',
      },
    ],
  },
  {
    id: 'empresas',
    order: '02',
    label: 'Responsables Inscriptos y Empresas',
    shortLabel: 'RI y Empresas',
    eyebrow: 'PyMEs, Comercios Consolidados y Sociedades (SRL / SA)',
    headline: 'Gestión integral impositiva, contable, laboral y operativa',
    description:
      'Coordinamos todas las áreas clave bajo un mismo equipo: impuestos mensuales, balances certificados ante el CGCET, sueldos, auditoría y procesos para escalar con orden.',
    defaultArea: 'Responsables Inscriptos / Empresas',
    leadName: 'CPN Nicolás Martínez · CPN Hebe Guerrero · Lic. Sebastián Martínez',
    items: [
      {
        id: 'emp-impuestos',
        iconKey: 'impuestos',
        title: 'Impuestos mensuales y planificación tributaria',
        summary:
          'Liquidaciones anticipadas para prever tu caja mes a mes en nación, provincia y municipio.',
        bullets: [
          'IVA, Libro IVA Digital, Ganancias y Bienes Personales.',
          'Ingresos Brutos (DGR Tucumán y Convenio Multilateral) + TEM.',
          'Control de saldos a favor, retenciones bancarias y calendario preventivo.',
        ],
        targetArea: 'Responsables Inscriptos / Empresas',
        defaultTopic: 'IVA, Ganancias, DGR Tucumán / Convenio Multilateral',
        leadName: 'CPN Nicolás Martínez',
        leadRole: 'Contador Público Nacional · Impuestos y Auditoría',
        leadPhoto: '/images/team/nicolas-martinez.jpg',
      },
      {
        id: 'emp-balances',
        iconKey: 'contabilidad',
        title: 'Estados Contables certificados (CGCET) y Auditoría',
        summary:
          'Balances claros listos para bancos, licitaciones y socios, junto con control de caja y stock.',
        bullets: [
          'Confección y certificación de balances anuales e intermedios ante el CGCET.',
          'Auditoría externa con dictamen profesional e informes de gestión.',
          'Auditoría interna de caja diaria, stock y cuentas corrientes.',
        ],
        targetArea: 'Balances y Auditoría',
        defaultTopic: 'Balance anual / intermedio certificado CGCET',
        leadName: 'CPN Hebe Guerrero',
        leadRole: 'Contadora Pública Nacional · Contabilidad y Balances',
        leadPhoto: '/images/team/hebe-guerrero.jpg',
      },
      {
        id: 'emp-sueldos-rrhh',
        iconKey: 'rrhh',
        title: 'Sueldos, F.931, Reclutamiento y Diseño de Procesos',
        summary:
          'Liquidación laboral sin errores, selección de personal confiable y circuitos ordenados.',
        bullets: [
          'Liquidación mensual de haberes, aguinaldos, F.931 y Libro de Sueldos Digital.',
          'Búsqueda, entrevistas y presentación de terna finalista de candidatos.',
          'Diseño de procedimientos de caja, compras, costos y tableros de control.',
        ],
        targetArea: 'Procesos y RR.HH.',
        defaultTopic: 'Liquidación de sueldos F.931 y procesos/RR.HH.',
        leadName: 'Lic. Sebastián Martínez',
        leadRole: 'Lic. en Administración · RR.HH. y Procesos',
        leadPhoto: '/images/team/sebastian-martinez.jpg',
      },
    ],
  },
  {
    id: 'tramites',
    order: '03',
    label: 'Trámites y Gestiones Puntuales',
    shortLabel: 'Trámites',
    eyebrow: 'Servicios del Día · Puerta de Entrada al Estudio',
    headline: 'Resoluciones concretas sin necesidad de abono mensual previo',
    description:
      'Si necesitás destrabar una gestión puntual, presentar una certificación o regularizar tu situación fiscal en Tucumán, intervenimos con alcance claro y respuesta ágil.',
    defaultArea: 'Trámites Puntuales',
    leadName: 'CPN Nicolás Martínez · CPN Hebe Guerrero',
    items: [
      {
        id: 'tram-certificaciones',
        iconKey: 'contabilidad',
        title: 'Certificaciones de ingresos y contables ante el CGCET',
        summary:
          'Documentación legalizada para bancos, alquileres, créditos, licitaciones o garantías.',
        bullets: [
          'Certificación de ingresos personales o de actividad comercial.',
          'Manifestación de bienes y origen lícito de fondos.',
          'Legalización directa ante el Colegio de Graduados (CGCET).',
        ],
        targetArea: 'Trámites Puntuales',
        defaultTopic: 'Certificación de ingresos / contable CGCET',
        leadName: 'CPN Hebe Guerrero',
        leadRole: 'Contadora Pública Nacional · Contabilidad y Balances',
        leadPhoto: '/images/team/hebe-guerrero.jpg',
      },
      {
        id: 'tram-sircreb',
        iconKey: 'auditoria',
        title: 'Recupero de retenciones bancarias (SIRCREB / DGR)',
        summary:
          'Frenamos descuentos excesivos en tu cuenta bancaria y gestionamos devoluciones o exclusiones.',
        bullets: [
          'Revisión de padrón de riesgo fiscal en DGR Tucumán.',
          'Trámite de exclusión, reducción de alícuotas o compensación de saldos.',
          'Regularización de declaraciones juradas omitidas que disparan retenciones.',
        ],
        targetArea: 'Trámites Puntuales',
        defaultTopic: 'Recupero de retenciones bancarias (SIRCREB / DGR)',
        leadName: 'CPN Nicolás Martínez',
        leadRole: 'Contador Público Nacional · Impuestos y Auditoría',
        leadPhoto: '/images/team/nicolas-martinez.jpg',
      },
      {
        id: 'tram-regularizacion',
        iconKey: 'impuestos',
        title: 'Altas rápidas, trámites ARCA/DGR y regularizaciones',
        summary:
          'Soluciones puntuales para deudas, intimaciones, planes de facilidades y segundas opiniones.',
        bullets: [
          'Relevamiento completo de deuda y planes de pago en ARCA/AFIP y DGR.',
          'Respuestas técnicas a intimaciones, requerimientos o inspecciones.',
          'Consulta puntual de diagnóstico o segunda opinión profesional.',
        ],
        targetArea: 'Trámites Puntuales',
        defaultTopic: 'Trámite puntual ARCA/DGR o regularización de deuda',
        leadName: 'CPN Gustavo Gabriel Recupero',
        leadRole: 'Contador Público Nacional · Asesoramiento y Auditoría',
        leadPhoto: '/images/team/gustavo-recupero.jpg',
      },
    ],
  },
];

// Catálogo plano compatible con SEO / JSON-LD (OfferCatalog) y llms.txt
export const SERVICE_MODULES = SERVICE_CATEGORY_TABS.flatMap((tab) =>
  tab.items.map((item) => ({
    id: item.id,
    categoryId: tab.id,
    categoryLabel: tab.label,
    title: item.title,
    summary: item.summary,
    targetArea: item.targetArea,
  }))
);
