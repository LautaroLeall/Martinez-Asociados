// servicesData.js — Cinco áreas integradas del estudio con metodología y referentes

export const SERVICE_MODULES = [
  {
    id: 'impuestos',
    order: '01',
    shortLabel: 'Impuestos',
    eyebrow: 'Área Fiscal y Tributaria',
    title: 'Asesoría Integral de Impuestos',
    summary:
      'Presentamos tus impuestos en término (Monotributo, IVA, DGR Tucumán y TEM) con planificación preventiva.',
    plainLanguageIntro:
      'Calculamos y presentamos tus impuestos nacionales, provinciales y municipales avisándote siempre con anticipación cuánto vas a pagar y recuperando retenciones bancarias a tu favor.',
    everydayExample:
      'Acompañamos desde un comercio o profesional en Monotributo hasta empresas Responsables Inscriptas que operan en varias provincias.',
    bullets: [
      'Monotributo, IVA, Ganancias y Bienes Personales',
      'Ingresos Brutos (DGR Tucumán) y Convenio Multilateral',
      'Tributo Municipal (TEM) y recupero de retenciones',
    ],
    detailedBullets: [
      'Liquidación mensual de IVA, Libro IVA Digital e Ingresos Brutos (DGR Tucumán y Convenio Multilateral) con control previo de comprobantes.',
      'Gestión de Tributo Económico Municipal (TEM), Salud Pública y trámite de exclusión o devolución de retenciones bancarias.',
      'Altas, bajas y recategorizaciones de Monotributo con control mensual de facturación acumulada.',
      'Proyección anual de Ganancias y Bienes Personales para planificar pagos sin sobresaltos.',
    ],
    whatYouNeedToStart: [
      'Tu número de CUIT y Clave Fiscal (si todavía no los tenés, te guiamos paso a paso para tramitarlos).',
      'Contarnos tu encuadre actual (Monotributo, Responsable Inscripto, Sociedad) o el proyecto que vas a iniciar.',
    ],
    targetArea: 'Impuestos',
    idealStages: ['Emprendedores y Comercios', 'PyMEs en crecimiento', 'Empresas y Sociedades'],
    methodology: [
      {
        stepTitle: '01. Diagnóstico fiscal inicial',
        stepDesc:
          'Revisamos tu situación en ARCA/AFIP y DGR Tucumán para detectar deudas ocultas o saldos a favor sin aprovechar.',
      },
      {
        stepTitle: '02. Calendario mensual anticipado',
        stepDesc:
          'Cada mes te avisamos con tiempo qué comprobantes enviar y el monto estimado antes del vencimiento.',
      },
      {
        stepTitle: '03. Planificación tributaria continua',
        stepDesc:
          'Evaluamos recategorizaciones, deducciones y encuadre legal para proteger tu rentabilidad dentro de la ley.',
      },
    ],
    leadName: 'CPN Nicolás Martínez',
    leadRole: 'Contador Público Nacional · Impuestos y Auditoría',
    leadPhoto: '/images/team/nicolas-martinez.jpg',
    featured: true,
  },
  {
    id: 'contabilidad',
    order: '02',
    shortLabel: 'Balances',
    eyebrow: 'Contabilidad Estratégica',
    title: 'Contabilidad y Estados Contables',
    summary:
      'Ordenamos tus ingresos y gastos, preparamos balances certificados ante el CGCET y medimos tu ganancia real.',
    plainLanguageIntro:
      'Llevamos la contabilidad de tu negocio al día para que conozcas exactamente cuánto entra, cuánto sale y cuánto ganás, con estados contables listos para bancos, socios o licitaciones.',
    everydayExample:
      'Clave para comercios que necesitan controlar sus márgenes o sociedades que presentan balances certificados ante entidades financieras.',
    bullets: [
      'Balances anuales e intermedios certificados',
      'Certificaciones de ingresos y contables ante el CGCET',
      'Informes claros de costos y rentabilidad mensual',
    ],
    detailedBullets: [
      'Confección de Estados Contables anuales e intermedios ajustados por inflación, claros y auditables.',
      'Certificaciones de ingresos y certificaciones contables legalizadas ante el CGCET para bancos, garantías o licitaciones.',
      'Conciliaciones bancarias, de tarjetas y billeteras virtuales para evitar diferencias en caja.',
      'Reportes mensuales entendibles de márgenes, gastos fijos y punto de equilibrio.',
    ],
    whatYouNeedToStart: [
      'Últimos balances (si existen) o movimientos de compras, ventas y extractos bancarios.',
      'Si nunca llevaste contabilidad formal, estructuramos el plan de cuentas desde cero.',
    ],
    targetArea: 'Balances/Auditoría',
    idealStages: ['Comercios en crecimiento', 'Profesionales', 'Sociedades (SRL / SA)'],
    methodology: [
      {
        stepTitle: '01. Relevamiento y orden base',
        stepDesc:
          'Organizamos cuentas, comprobantes y resúmenes bancarios bajo un esquema claro y trazable.',
      },
      {
        stepTitle: '02. Registración mensual continua',
        stepDesc:
          'Cargamos y controlamos los movimientos mes a mes para evitar cierres apurados a fin de ejercicio.',
      },
      {
        stepTitle: '03. Entrega y lectura ejecutiva',
        stepDesc:
          'Te entregamos el balance o informe y te explicamos cada indicador en lenguaje cotidiano.',
      },
    ],
    leadName: 'CPN Hebe Guerrero',
    leadRole: 'Contadora Pública Nacional · Contabilidad y Balances',
    leadPhoto: '/images/team/hebe-guerrero.jpg',
    featured: true,
  },
  {
    id: 'auditoria',
    order: '03',
    shortLabel: 'Auditoría',
    eyebrow: 'Control y Transparencia',
    title: 'Auditoría Externa e Interna',
    summary:
      'Revisamos cajas, stock y circuitos operativos para detectar desvíos o errores y resguardar tu patrimonio.',
    plainLanguageIntro:
      'Realizamos un control técnico independiente sobre el flujo de dinero, mercadería y cuentas corrientes para confirmar que todo coincida y corregir puntos vulnerables.',
    everydayExample:
      'Recomendado en comercios con varios turnos de caja, depósitos de alto movimiento o sociedades que requieren transparencia entre socios.',
    bullets: [
      'Auditoría externa con dictamen profesional',
      'Control de arqueos de caja, stock y cuentas corrientes',
      'Detección temprana de fugas o fallas administrativas',
    ],
    detailedBullets: [
      'Auditoría externa de Estados Contables con informe independiente válido ante bancos, inversores y organismos.',
      'Arqueos de caja, inventarios de depósito y conciliación de cuentas corrientes de clientes y proveedores.',
      'Revisión de circuitos de autorización de compras, pagos y descuentos.',
      'Plan práctico de mejoras internas aplicable al ritmo real de tu empresa.',
    ],
    whatYouNeedToStart: [
      'Una reunión breve para priorizar qué área auditar primero (caja, stock, compras o balance).',
      'Acceso a los registros actuales, ya sea un sistema de gestión o planillas de control.',
    ],
    targetArea: 'Balances/Auditoría',
    idealStages: ['Comercios con depósito o sucursales', 'PyMEs con socios', 'Empresas Consolidadas'],
    methodology: [
      {
        stepTitle: '01. Mapa de riesgos críticos',
        stepDesc:
          'Identificamos los puntos sensibles en caja, compras, facturación y movimiento de stock.',
      },
      {
        stepTitle: '02. Verificación y pruebas de campo',
        stepDesc:
          'Ejecutamos muestreos y cruces documentales concretos sin interrumpir tu operación.',
      },
      {
        stepTitle: '03. Informe y plan de blindaje',
        stepDesc:
          'Presentamos hallazgos claros junto con controles simples para evitar recurrencias.',
      },
    ],
    leadName: 'CPN Gustavo Gabriel Recupero',
    leadRole: 'Contador Público Nacional · Asesoramiento y Auditoría',
    leadPhoto: '/images/team/gustavo-recupero.jpg',
    featured: false,
  },
  {
    id: 'procesos',
    order: '04',
    shortLabel: 'Procesos',
    eyebrow: 'Gestión y Datos',
    title: 'Asesoramiento y Diseño de Procesos',
    summary:
      'Estructuramos compras, caja, cobranzas y tableros de datos para que tu negocio funcione sin depender solo de vos.',
    plainLanguageIntro:
      'Te ayudamos a pasar de la gestión informal a circuitos ordenados para comprar, cobrar, controlar costos y seguir la marcha del negocio en tableros claros.',
    everydayExample:
      'Ideal para dueños de comercios o PyMEs que dedican demasiadas horas a apagar incendios y quieren delegar con respaldo.',
    bullets: [
      'Orden de compras, caja diaria, cobranzas y pagos',
      'Estructura real de costos y márgenes por producto',
      'Tableros simples con datos clave para decidir',
    ],
    detailedBullets: [
      'Diseño de procedimientos claros y escritos para caja diaria, facturación, compras, cobranzas y pagos.',
      'Cálculo real de costos y márgenes por línea de producto o servicio.',
      'Armado de tableros visuales con indicadores de ventas, gastos y cuentas a cobrar.',
      'Acompañamiento práctico al equipo administrativo para sostener el nuevo orden.',
    ],
    whatYouNeedToStart: [
      'Contarnos cómo operás hoy en una semana típica y qué tareas generan más cuellos de botella.',
      'No necesitás cambiar de software: adaptamos los circuitos a las herramientas que ya usás.',
    ],
    targetArea: 'Asesoramiento PyME',
    idealStages: ['Comercios en expansión', 'PyMEs familiares', 'Empresas con varias áreas'],
    methodology: [
      {
        stepTitle: '01. Relevamiento operativo',
        stepDesc:
          'Detectamos duplicaciones, tiempos muertos y vacíos de información en la gestión cotidiana.',
      },
      {
        stepTitle: '02. Diseño de circuitos simples',
        stepDesc:
          'Definimos responsables, pasos y controles sin burocracia innecesaria.',
      },
      {
        stepTitle: '03. Tablero de seguimiento',
        stepDesc:
          'Implementamos indicadores claros para evaluar el negocio en pocos minutos.',
      },
    ],
    leadName: 'María Laura Ugarte',
    leadRole: 'Administración de Empresas · Análisis de Datos y Procesos',
    leadPhoto: '/images/team/maria-laura-ugarte.jpg',
    featured: false,
  },
  {
    id: 'rrhh',
    order: '05',
    shortLabel: 'RR.HH.',
    eyebrow: 'Talento y Organización',
    title: 'Reclutamiento de Personal y RR.HH.',
    summary:
      'Seleccionamos perfiles confiables para tu equipo y liquidamos sueldos y cargas sociales sin errores.',
    plainLanguageIntro:
      'Nos encargamos de definir el puesto, filtrar currículums, entrevistar candidatos y presentarte una terna finalista, junto con la liquidación mensual de sueldos y aportes.',
    everydayExample:
      'Sirve tanto para incorporar a tu primer empleado en un comercio como para profesionalizar áreas clave en una empresa.',
    bullets: [
      'Búsqueda, entrevistas y terna de finalistas',
      'Liquidación de sueldos, F.931 y Libro Digital',
      'Definición de roles y acompañamiento al ingreso',
    ],
    detailedBullets: [
      'Publicación, filtrado de perfiles, entrevistas estructuradas y presentación de terna finalista con informe comparativo.',
      'Liquidación mensual de haberes, aguinaldos, vacaciones, licencias y cargas sociales (F.931).',
      'Altas y bajas laborales en ARCA/AFIP y encuadre correcto en el convenio colectivo aplicable.',
      'Definición de tareas, horarios y seguimiento durante los primeros meses de incorporación.',
    ],
    whatYouNeedToStart: [
      'Contarnos qué puesto necesitás cubrir (tareas, horario, perfil) o el tamaño actual de tu nómina.',
      'Te asesoramos sobre el costo laboral real antes de tomar la decisión de contratar.',
    ],
    targetArea: 'Reclutamiento RR.HH.',
    idealStages: ['Primer empleado en comercio', 'PyMEs en crecimiento', 'Empresas Consolidadas'],
    methodology: [
      {
        stepTitle: '01. Perfil y alcance del puesto',
        stepDesc:
          'Acordamos tareas concretas, competencias clave y condiciones de trabajo.',
      },
      {
        stepTitle: '02. Filtrado y entrevistas',
        stepDesc:
          'Evaluamos experiencia, referencias y ajuste cultural para ahorrarte decenas de entrevistas.',
      },
      {
        stepTitle: '03. Terna final y alta laboral',
        stepDesc:
          'Elegís entre los mejores candidatos y dejamos toda la documentación laboral en regla.',
      },
    ],
    leadName: 'Lic. Sebastián Martínez',
    leadRole: 'Lic. en Administración · RR.HH. y Procesos',
    leadPhoto: '/images/team/sebastian-martinez.jpg',
    featured: false,
  },
];
