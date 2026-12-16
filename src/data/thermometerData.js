// thermometerData.js — Flujo condicional ramificado del Diagnóstico PyME (preguntas, ramas y acciones)

export const DIAGNOSTIC_STEPS = [
  {
    id: 'stage',
    kind: 'single',
    pillar: 'Escala de Operación',
    branchLabel: null,
    question: '¿Cuál describe mejor tu actividad o empresa hoy?',
    helper: 'Adaptamos las preguntas y el diagnóstico a tu escala real en Tucumán.',
    columns: 1,
    options: [
      {
        id: 'monotributo',
        title: 'Emprendedor, comercio chico o profesional independiente',
        description: 'Monotributo, inicio de actividad, habilitaciones o facturación personal.',
        answerText: 'Emprendedor / Monotributo / Independiente',
        score: 18,
        tag: 'Escala inicial',
        finding: null,
        actionStep:
          'Auditar encuadre de Monotributo, habilitaciones municipales (TEM) y facturación acumulada.',
      },
      {
        id: 'comercio_pyme',
        title: 'Comercio con personal o PyME en crecimiento (1 a 20 personas)',
        description: 'Operación diaria con empleados, IVA, Rentas (DGR) y necesidad de orden.',
        answerText: 'Comercio / PyME (1 a 20 personas)',
        score: 16,
        tag: 'PyME en crecimiento',
        finding: null,
        actionStep:
          'Coordinar calendario integral de IVA, DGR Tucumán, F.931 y flujo de caja mensual.',
      },
      {
        id: 'empresa',
        title: 'Empresa consolidada o sociedad (+20 personas / SRL / SA)',
        description: 'Múltiples áreas, balances certificados ante CGCET, auditoría o mandos medios.',
        answerText: 'Empresa consolidada / Sociedad (+20 personas)',
        score: 22,
        tag: 'Estructura societaria',
        finding: null,
        actionStep:
          'Alinear cierre de Estados Contables, controles de auditoría interna y estructura de mandos.',
      },
    ],
  },
  {
    id: 'fiscal',
    kind: 'single',
    pillar: 'Situación Fiscal',
    branchLabel: null,
    question: '¿Cómo manejás hoy ARCA/AFIP, Rentas (DGR Tucumán) y TEM municipal?',
    helper: 'Si detectamos fricción fiscal o Monotributo, abrimos un seguimiento específico.',
    columns: 1,
    options: [
      {
        id: 'reactivo',
        title: 'Pagamos sobre el vencimiento o arrastramos retenciones/deudas',
        description: 'Nos enteramos tarde cuánto pagar o el banco retiene sin recupero.',
        answerText: 'Gestión reactiva sobre el vencimiento',
        score: 8,
        tag: 'Prioridad alta',
        finding:
          'Liquidación reactiva sobre el vencimiento: expone a recargos, multas y falta de previsión de caja.',
        actionStep:
          'Relevar cuenta tributaria en ARCA/AFIP y DGR Tucumán para detectar deudas, padrón de riesgo y saldos a favor.',
      },
      {
        id: 'cumplimiento_basico',
        title: 'Presentamos al día, pero sin proyección ni alertas previas',
        description: 'Cumplimos cada mes, aunque no proyectamos Ganancias ni recategorizaciones.',
        answerText: 'Al día pero sin planificación tributaria',
        score: 17,
        tag: 'Base en orden',
        finding:
          'Cumplimiento mensual sin proyección trimestral: se pierden oportunidades legales de planificación.',
        actionStep:
          'Instalar calendario preventivo con aviso 72 hs antes y proyección trimestral de carga fiscal.',
      },
      {
        id: 'planificado',
        title: 'Tenemos calendario preventivo y planificación anual',
        description: 'Anticipamos vencimientos, compensamos saldos y evaluamos impuestos antes de decidir.',
        answerText: 'Calendario preventivo y planificación anual',
        score: 25,
        tag: 'Óptimo',
        finding: null,
        actionStep:
          'Mantener revisión periódica de encuadre tributario y optimización de saldos a favor.',
      },
    ],
  },
  {
    id: 'fiscal_detail',
    kind: 'multi',
    pillar: 'Detalle Fiscal Tucumán',
    branchLabel: 'Rama Fiscal ARCA / DGR',
    when: (answers) =>
      Boolean(answers.fiscal) &&
      (answers.fiscal.id !== 'planificado' || answers.stage?.id === 'monotributo'),
    question: '¿Qué puntos impositivos te generan hoy más fricción? (podés elegir varios)',
    helper: 'Seleccioná al menos 1 opción para detectar prioridades concretas.',
    columns: 2,
    options: [
      {
        id: 'retenciones_dgr',
        title: 'Retenciones bancarias (SIRCREB / DGR)',
        description: 'El banco descuenta todos los meses y no se compensa o recupera.',
        answerText: 'Retenciones SIRCREB / DGR sin recuperar',
        penalty: 4,
        finding:
          'Retenciones bancarias SIRCREB / DGR Tucumán inmovilizando capital de trabajo: requiere pedido de exclusión o compensación.',
        actionStep:
          'Revisar padrón de riesgo en DGR Tucumán y tramitar exclusión o recupero de retenciones bancarias.',
      },
      {
        id: 'tope_monotributo',
        title: 'Tope de Monotributo o pase a RI',
        description: 'Dudas sobre recategorización o riesgo de exclusión sorpresa.',
        answerText: 'Control de tope Monotributo / pase a RI',
        penalty: 3,
        finding:
          'Riesgo de exclusión o recategorización tardía de Monotributo: necesita control mensual de facturación acumulada.',
        actionStep:
          'Armar proyección de facturación de 12 meses y evaluar encuadre óptimo antes de la recategorización.',
      },
      {
        id: 'sorpresa_iva',
        title: 'Montos sorpresa de IVA, DGR o TEM',
        description: 'No sabés con anticipación cuánto reservar cada mes.',
        answerText: 'Falta de previsión mensual de IVA/DGR/TEM',
        penalty: 3,
        finding:
          'Falta de pre-liquidación mensual de IVA, Ingresos Brutos y TEM que desordena la caja.',
        actionStep:
          'Implementar corte de comprobantes al día 5 con estimación anticipada de pagos mensuales.',
      },
      {
        id: 'intimaciones',
        title: 'Deudas atrasadas o intimaciones',
        description: 'Planes de pago, regularización o presentaciones pendientes.',
        answerText: 'Regularización de deudas o intimaciones',
        penalty: 6,
        finding:
          'Deudas o presentaciones pendientes con riesgo de intereses acumulados o embargos.',
        actionStep:
          'Priorizar regularización inmediata y evaluación de planes de facilidades en ARCA/DGR.',
      },
    ],
  },
  {
    id: 'accounting',
    kind: 'single',
    pillar: 'Orden Contable',
    branchLabel: null,
    question: '¿Qué tan claros tenés los números, costos y ganancia real?',
    helper: 'Ingresos, gastos fijos, caja diaria, conciliación bancaria y balances.',
    columns: 1,
    options: [
      {
        id: 'desorden',
        title: 'Anotaciones sueltas y finanzas personales mezcladas con la caja',
        description: 'Cuesta saber cuánta ganancia real queda libre al cierre del mes.',
        answerText: 'Caja mezclada y anotaciones sueltas',
        score: 8,
        tag: 'Prioridad alta',
        finding:
          'Finanzas personales mezcladas con la caja del negocio: impide conocer rentabilidad real y márgenes.',
        actionStep:
          'Separar cuentas personales de la operación y definir registro semanal de caja, compras y cobranzas.',
      },
      {
        id: 'basico',
        title: 'Registramos movimientos, pero sin reportes mensuales claros',
        description: 'Hay un Excel o sistema básico, pero recién vemos resultados una vez al año.',
        answerText: 'Registro básico sin reportes gerenciales',
        score: 17,
        tag: 'En transición',
        finding:
          'Información contable registrada solo para cumplir: faltan reportes mensuales de márgenes y costos.',
        actionStep:
          'Convertir la registración mensual en un tablero simple de ingresos, costos fijos y margen real.',
      },
      {
        id: 'ordenado',
        title: 'Reportes mensuales claros y balances certificados al día',
        description: 'Conocemos márgenes por área y tenemos respaldo listo para bancos.',
        answerText: 'Reportes mensuales y balances al día',
        score: 25,
        tag: 'Óptimo',
        finding: null,
        actionStep:
          'Profundizar indicadores por unidad de negocio y respaldo ante bancos o licitaciones.',
      },
    ],
  },
  {
    id: 'focus',
    kind: 'single',
    pillar: 'Prioridad 6 Meses',
    branchLabel: null,
    question: '¿Qué objetivo querés resolver primero con el estudio?',
    helper: 'Esta elección activa las preguntas específicas de cierre y asigna referente.',
    columns: 2,
    options: [
      {
        id: 'impuestos',
        title: 'Tranquilidad impositiva',
        description: 'Ordenar ARCA/AFIP, DGR Tucumán, Monotributo o IVA sin multas.',
        answerText: 'Ordenar impuestos y evitar multas',
        score: 15,
        tag: 'Foco Fiscal',
        recommendedArea: 'Impuestos',
      },
      {
        id: 'balances',
        title: 'Balances, costos y auditoría',
        description: 'Ganancia real, certificaciones CGCET y control de caja o stock.',
        answerText: 'Ordenar balances, costos y auditoría',
        score: 20,
        tag: 'Foco Contable',
        recommendedArea: 'Balances/Auditoría',
      },
      {
        id: 'procesos',
        title: 'Procesos y tableros PyME',
        description: 'Estandarizar caja, compras, cobranzas y delegar con datos.',
        answerText: 'Diseñar procesos y tableros PyME',
        score: 22,
        tag: 'Foco Gestión',
        recommendedArea: 'Asesoramiento PyME',
      },
      {
        id: 'rrhh',
        title: 'Personal y sueldos (RR.HH.)',
        description: 'Seleccionar perfiles confiables y liquidar haberes y F.931.',
        answerText: 'Reclutamiento de personal y sueldos',
        score: 25,
        tag: 'Foco RR.HH.',
        recommendedArea: 'Reclutamiento RR.HH.',
      },
    ],
  },
  {
    id: 'team_detail',
    kind: 'single',
    pillar: 'Equipo y Procesos',
    branchLabel: 'Rama Equipo y Procesos',
    when: (answers) =>
      answers.focus?.id === 'rrhh' ||
      answers.focus?.id === 'procesos' ||
      answers.stage?.id === 'comercio_pyme' ||
      answers.stage?.id === 'empresa',
    question: 'En personal, sueldos y operación diaria, ¿qué necesitás ordenar primero?',
    helper: 'Rama activada por el tamaño de tu estructura o foco de gestión.',
    columns: 2,
    options: [
      {
        id: 'reclutamiento',
        title: 'Seleccionar personal confiable',
        description: 'Filtrar CV, entrevistar y elegir entre los 3 mejores candidatos.',
        answerText: 'Búsqueda y selección de personal',
        finding:
          'Desgaste en contrataciones sin filtro técnico: alta rotación o falta de perfiles adecuados.',
        actionStep:
          'Definir perfil de puesto y lanzar proceso de selección por competencias con terna finalista.',
      },
      {
        id: 'sueldos_f931',
        title: 'Liquidación de sueldos y F.931',
        description: 'Recibos en regla, Libro de Sueldos Digital y encuadre gremial.',
        answerText: 'Sueldos, F.931 y encuadre laboral',
        finding:
          'Exposición laboral por liquidaciones o encuadres sin seguimiento técnico continuo.',
        actionStep:
          'Auditar altas laborales, convenio colectivo y calendario mensual de sueldos y F.931.',
      },
      {
        id: 'procesos_caja',
        title: 'Ordenar circuitos y delegar',
        description: 'Pasos escritos para caja, compras, stock y roles claros.',
        answerText: 'Diseño de procesos, caja y roles',
        finding:
          'Dependencia operativa del dueño por falta de circuitos escritos de caja, compras y tareas.',
        actionStep:
          'Documentar circuitos clave (caja diaria, compras, pagos) y asignar responsables medibles.',
      },
      {
        id: 'auditoria_interna',
        title: 'Control de caja y depósito',
        description: 'Arqueos, cruce de cuentas corrientes y prevención de desvíos.',
        answerText: 'Auditoría interna de caja y stock',
        finding:
          'Falta de control independiente sobre cajas, stock y cuentas corrientes.',
        actionStep:
          'Programar arqueos sorpresivos, inventario cruzado y esquema de autorizaciones de pago.',
      },
    ],
  },
  {
    id: 'balances_detail',
    kind: 'single',
    pillar: 'Objetivo Contable',
    branchLabel: 'Rama Balances y Costos',
    when: (answers) =>
      answers.focus?.id === 'balances' || answers.accounting?.id === 'desorden',
    question: '¿Para qué necesitás ordenar hoy tus números o balances?',
    helper: 'Rama activada para precisar el tipo de entregable contable.',
    columns: 2,
    options: [
      {
        id: 'ganancia_real',
        title: 'Medir costos y ganancia real',
        description: 'Saber cuánto deja cada línea de producto o servicio.',
        answerText: 'Estructura de costos y ganancia real',
        finding:
          'Precios definidos sin estructura real de costos fijos y márgenes actualizados.',
        actionStep:
          'Levantar estructura de costos fijos/variables y calcular punto de equilibrio mensual.',
      },
      {
        id: 'bancos_licitaciones',
        title: 'Créditos bancarios o licitaciones',
        description: 'Balances y certificaciones legalizadas ante el CGCET.',
        answerText: 'Balances certificados CGCET para bancos/licitaciones',
        finding:
          'Falta de carpeta contable certificada que limita financiamiento bancario o licitaciones.',
        actionStep:
          'Preparar Estados Contables o certificaciones de ingresos legalizadas ante el CGCET.',
      },
      {
        id: 'separar_caja',
        title: 'Separar caja personal y comercial',
        description: 'Conciliar bancos, tarjetas y Mercado Pago sin diferencias.',
        answerText: 'Conciliación bancaria y orden de caja',
        finding:
          'Descalce entre ventas en efectivo, tarjetas y billeteras virtuales.',
        actionStep:
          'Implementar conciliación mensual de bancos, tarjetas y billeteras con retiro pautado.',
      },
      {
        id: 'auditoria_socios',
        title: 'Transparencia para socios / directorio',
        description: 'Informes auditados y tableros ejecutivos periódicos.',
        answerText: 'Reportes auditados para socios y directorio',
        finding:
          'Necesidad de reportes periódicos auditados para toma de decisiones entre socios.',
        actionStep:
          'Establecer cierre mensual con reporte ejecutivo y revisión de auditoría externa.',
      },
    ],
  },
  {
    id: 'profile',
    kind: 'profile',
    pillar: 'Tus Datos',
    branchLabel: null,
    question: 'Personalizá tu diagnóstico para recibir la respuesta completa',
    helper:
      'Validamos tus datos para armar el resumen dirigido al estudio. No enviamos spam.',
  },
];

export const MATURITY_LEVELS = {
  reactive: {
    label: 'Estado Reactivo',
    maxExclusive: 60,
    summary:
      'Tu operación hoy absorbe urgencias sobre la fecha. Ordenar el frente fiscal y la caja mensual te devuelve control y liquidez en las primeras semanas.',
  },
  transition: {
    label: 'En Transición',
    maxExclusive: 82,
    summary:
      'Tenés una base en marcha, pero las fricciones detectadas en las ramas activas frenan tu margen o capacidad de delegar.',
  },
  ready: {
    label: 'Listo para Escalar',
    maxExclusive: 101,
    summary:
      'Contás con estructura sólida. El próximo paso es consolidar auditoría preventiva, tableros de gestión y talento clave.',
  },
};
