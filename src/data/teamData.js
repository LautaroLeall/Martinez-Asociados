// teamData.js — Integrantes del equipo multidisciplinario de Martínez & Asociados

export const TEAM_FILTERS = [
  { id: 'all', label: 'Todos (7)' },
  { id: 'contable', label: 'Contable e Impositivo' },
  { id: 'admin', label: 'Administración y RR.HH.' },
];

export const TEAM_MEMBERS = [
  {
    id: 'nicolas-martinez',
    name: 'CPN Nicolás Martínez',
    shortName: 'Nicolás',
    title: 'Contador Público Nacional',
    focus: 'Especialista en área impositiva, planificación tributaria y auditoría.',
    specialty: 'Impuestos y Auditoría',
    area: 'contable',
    targetServiceArea: 'Responsables Inscriptos / Empresas',
    plainBio:
      'Lidera el área impositiva y de auditoría del estudio. Acompaña a dueños de comercios, profesionales y sociedades para pagar lo justo dentro de la ley y prevenir intimaciones.',
    helpsWith: [
      'Planificación de IVA, Ganancias, Ingresos Brutos (DGR Tucumán) y Convenio Multilateral.',
      'Recupero de retenciones bancarias acumuladas y gestión ante organismos fiscales.',
      'Auditorías de control para resguardar el patrimonio de tu negocio.',
    ],
    idealFor:
      'Desde emprendedores que pasan a Responsable Inscripto hasta empresas con operación impositiva compleja.',
    photo: '/images/team/nicolas-martinez.jpg',
    initials: 'NM',
  },
  {
    id: 'sebastian-martinez',
    name: 'Lic. Sebastián Martínez',
    shortName: 'Sebastián',
    title: 'Lic. en Administración de Empresas',
    focus: 'Especialista en RR.HH., reclutamiento de personal y diseño de procesos.',
    specialty: 'RR.HH. y Procesos',
    area: 'admin',
    targetServiceArea: 'Procesos y RR.HH.',
    plainBio:
      'Dirige el área de gestión empresarial, diseño de circuitos y selección de personal. Ayuda a los dueños a formar equipos confiables y ordenar las tareas diarias para crecer sin agotarse.',
    helpsWith: [
      'Búsqueda, entrevistas y selección de personal administrativo, comercial y operativo.',
      'Definición de roles, horarios y manuales simples de trabajo.',
      'Ordenamiento integral de negocios familiares y PyMEs en expansión.',
    ],
    idealFor:
      'Comercios y empresas que necesitan contratar bien o profesionalizar su estructura interna.',
    photo: '/images/team/sebastian-martinez.jpg',
    initials: 'SM',
  },
  {
    id: 'gustavo-recupero',
    name: 'CPN Gustavo Gabriel Recupero',
    shortName: 'Gustavo',
    title: 'Contador Público Nacional',
    focus: 'Asesoramiento contable e impositivo integral para PyMEs y comercios.',
    specialty: 'Contable e Impositivo',
    area: 'contable',
    targetServiceArea: 'Balances y Auditoría',
    plainBio:
      'Acompaña de cerca el día a día contable y fiscal de comercios y empresas en Tucumán, asegurando orden en los números, control de saldos y cumplimiento continuo.',
    helpsWith: [
      'Seguimiento contable e impositivo continuo para comercios y PyMEs.',
      'Auditoría interna de caja, cuentas corrientes y mercadería.',
      'Armado de carpetas claras para bancos y organismos.',
    ],
    idealFor:
      'Comercios consolidados, distribuidoras y sociedades que buscan respaldo técnico permanente.',
    photo: '/images/team/gustavo-recupero.jpg',
    initials: 'GR',
  },
  {
    id: 'maria-lucia-dibi',
    name: 'CPN María Lucía Dibi',
    shortName: 'María Lucía',
    title: 'Contadora Pública Nacional',
    focus: 'Gestión contable continua y liquidación tributaria mensual.',
    specialty: 'Gestión Tributaria',
    area: 'contable',
    targetServiceArea: 'Responsables Inscriptos / Empresas',
    plainBio:
      'Se encarga del seguimiento mensual de liquidaciones impositivas y del control prolijo de comprobantes para que cada vencimiento llegue resuelto con tiempo.',
    helpsWith: [
      'Control mensual de facturas de compras y ventas y Libro IVA Digital.',
      'Liquidación en término de Monotributo, IVA, DGR Tucumán y TEM.',
      'Asesoramiento cercano para resolver dudas cotidianas de facturación.',
    ],
    idealFor:
      'Emprendedores, profesionales, comercios y PyMEs que priorizan prolijidad todos los meses.',
    photo: '/images/team/maria-lucia-dibi.jpg',
    initials: 'MD',
  },
  {
    id: 'hebe-guerrero',
    name: 'CPN Hebe Guerrero',
    shortName: 'Hebe',
    title: 'Contadora Pública Nacional',
    focus: 'Contabilidad, confección de balances y asesoramiento integral.',
    specialty: 'Contabilidad y Balances',
    area: 'contable',
    targetServiceArea: 'Balances y Auditoría',
    plainBio:
      'Especializada en contabilidad formal, confección de Estados Contables certificados y traducción de balances a explicaciones claras para dueños y socios.',
    helpsWith: [
      'Confección y certificación de Balances anuales e intermedios ante el CGCET.',
      'Certificaciones de ingresos para personas humanas, créditos y garantías.',
      'Lectura clara de rentabilidad y costos fijos del negocio.',
    ],
    idealFor:
      'Empresas, sociedades y comerciantes que necesitan balances en regla y claridad financiera.',
    photo: '/images/team/hebe-guerrero.jpg',
    initials: 'HG',
  },
  {
    id: 'maria-laura-ugarte',
    name: 'María Laura Ugarte',
    shortName: 'María Laura',
    title: 'Administración de Empresas',
    focus: 'Análisis y obtención de datos para toma de decisiones comerciales.',
    specialty: 'Análisis de Datos',
    area: 'admin',
    targetServiceArea: 'Procesos y RR.HH.',
    plainBio:
      'Transforma planillas sueltas y datos dispersos en tableros claros para que cada dueño vea rápidamente cómo evolucionan sus ventas, gastos y cobranzas.',
    helpsWith: [
      'Armado de tableros de ventas, costos y márgenes por producto.',
      'Detección de gastos hormiga y oportunidades concretas de mejora comercial.',
      'Ordenamiento de datos para tomar decisiones basadas en hechos reales.',
    ],
    idealFor:
      'Comercios y PyMEs que quieren dejar de decidir a ojo y visualizar sus números con claridad.',
    photo: '/images/team/maria-laura-ugarte.jpg',
    initials: 'MU',
  },
  {
    id: 'rocio-paz',
    name: 'Rocío Paz',
    shortName: 'Rocío',
    title: 'Gestión y Soporte Administrativo',
    focus: 'Atención cercana a clientes y seguimiento operativo cotidiano.',
    specialty: 'Soporte Operativo',
    area: 'admin',
    targetServiceArea: 'Procesos y RR.HH.',
    plainBio:
      'Es el nexo ágil entre cada cliente y el equipo profesional del estudio. Coordina documentación, recordatorios, turnos y consultas rápidas para que siempre tengas respuesta.',
    helpsWith: [
      'Recepción ordenada de comprobantes y seguimiento de trámites pendientes.',
      'Coordinación de turnos presenciales en San Luis 309 o videollamadas.',
      'Acompañamiento amable y claro paso a paso, sin importar tu experiencia previa.',
    ],
    idealFor:
      'Todo cliente que valora una atención humana, rápida y siempre dispuesta a explicar.',
    photo: null,
    initials: 'RP',
  },
];
