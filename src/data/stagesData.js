// stagesData.js — Perfiles por etapa de negocio para el selector interactivo

export const BUSINESS_STAGES = [
  {
    key: 'emprendedor',
    shortTitle: 'Emprendedor / Independiente',
    fullTitle: 'Emprendedores, Comercios Iniciales y Profesionales Independientes',
    subtitle: 'Monotributo, habilitaciones, facturación y orden desde el primer día.',
    examplesLabel: 'Ejemplos: kiosco, local comercial, oficio, estudio o profesional independiente.',
    targetArea: 'Impuestos',
    problems: [
      'No saber cómo darte de alta correctamente en ARCA/AFIP, Rentas (DGR Tucumán) y Municipalidad sin cometer errores.',
      'Riesgo de pasarte del tope anual del Monotributo y sufrir una exclusión o multa sorpresa.',
      'Dudas sobre cómo fijar precios o pasar a Responsable Inscripto sin perder margen.',
    ],
    deliverables: [
      'Altas completas en impuestos nacionales, provinciales (DGR) y municipales (TEM).',
      'Seguimiento mensual de facturación con aviso previo antes de cambiar de categoría.',
      'Recategorizaciones en fecha y guía clara para facturar sin complicaciones.',
    ],
    outcomeNote:
      'Explicamos cada paso en lenguaje simple, pensado para arrancar o regularizar tu actividad con tranquilidad.',
  },
  {
    key: 'pyme',
    shortTitle: 'Comercio / PyME',
    fullTitle: 'Comercios con Personal y PyMEs en Crecimiento',
    subtitle: 'Impuestos integrales, sueldos, recupero de retenciones y orden administrativo.',
    examplesLabel: 'Ejemplos: distribuidora, corralón, gastronomía, clínica, taller o comercio con equipo.',
    targetArea: 'Asesoramiento PyME',
    problems: [
      'Desorden financiero por liquidar IVA, DGR y sueldos sobre la fecha sin previsión de caja.',
      'Retenciones bancarias (SIRCREB / DGR Tucumán) acumuladas que inmovilizan capital de trabajo.',
      'Más empleados y movimiento diario sin circuitos escritos de caja, compras ni control.',
    ],
    deliverables: [
      'Liquidación coordinada de IVA, Ingresos Brutos (DGR), Salud Pública y TEM.',
      'Liquidación de sueldos, cargas sociales (F.931) y Libro de Sueldos Digital.',
      'Orden de costos, precios, caja diaria y procesos administrativos claros.',
    ],
    outcomeNote:
      'Diseñado para negocios de 2 a 25 personas que buscan escalar con control y previsibilidad.',
  },
  {
    key: 'empresa',
    shortTitle: 'Empresa Consolidada',
    fullTitle: 'Empresas Consolidadas, Sociedades y Directorios',
    subtitle: 'Balances certificados, auditoría de caja y stock, datos y selección de mandos clave.',
    examplesLabel: 'Ejemplos: SRL, SA, empresas multi-sucursal, constructoras o agroindustrias.',
    targetArea: 'Balances/Auditoría',
    problems: [
      'Demoras en el cierre de Estados Contables que frenan líneas bancarias o licitaciones.',
      'Necesidad de controlar cajas, stock y cuentas corrientes con mirada técnica independiente.',
      'Falta de tiempo para reclutar encargados, administrativos o mandos medios confiables.',
    ],
    deliverables: [
      'Estados Contables anuales e intermedios certificados ante el CGCET.',
      'Auditoría externa e interna de caja, inventarios y circuitos operativos.',
      'Tableros de indicadores y selección profesional de personal por competencias.',
    ],
    outcomeNote:
      'Respaldo técnico formal ante bancos, socios y organismos para expandirse con solidez.',
  },
];
