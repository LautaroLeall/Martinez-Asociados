// faqData.js — Preguntas frecuentes segmentadas por perfil (consumidas por FaqSection y JSON-LD FAQPage)

export const FAQ_CATEGORIES = [
  { id: 'todas', label: 'Todas' },
  { id: 'monotributistas', label: 'Monotributistas' },
  { id: 'empresas', label: 'RI y Empresas' },
  { id: 'tramites', label: 'Trámites Puntuales' },
  { id: 'consultas', label: 'Consultas y Honorarios' },
];

export const FAQ_ITEMS = [
  // ── Monotributistas ────────────────────────────────────────────────────────
  {
    id: 'mono-alta-cero',
    category: 'monotributistas',
    categoryLabel: 'Monotributistas',
    question: '¿Me ayudan a darme de alta en Monotributo desde cero y habilitar la facturación electrónica?',
    answer:
      'Sí. Te acompañamos desde la inscripción inicial en ARCA/AFIP, la elección de la categoría correcta, la habilitación de punto de venta para factura electrónica y las altas locales en Ingresos Brutos (DGR Tucumán) y Tributo Económico Municipal (TEM) si corresponde a tu actividad.',
  },
  {
    id: 'mono-topes-recategorizacion',
    category: 'monotributistas',
    categoryLabel: 'Monotributistas',
    question: '¿Cómo controlan los topes de facturación y las recategorizaciones para evitar exclusiones?',
    answer:
      'Llevamos un seguimiento mensual de tus últimos 12 meses de ventas y parámetros operativos. Antes de cada recategorización semestral proyectamos tu nueva cuota y te avisamos con margen si te acercás al límite máximo para evitar una exclusión de oficio con deudas retroactivas.',
  },
  {
    id: 'mono-pase-ri',
    category: 'monotributistas',
    categoryLabel: 'Monotributistas',
    question: 'Si mi negocio creció y tengo que pasar a Responsable Inscripto, ¿cómo se planifica el cambio?',
    answer:
      'Antes de cambiar de régimen armamos una proyección comparativa de IVA, Ganancias e Ingresos Brutos. Te indicamos cómo ordenar tus compras con factura A para aprovechar crédito fiscal y hacemos el traspaso de manera ordenada para que no queden períodos descubiertos ni multas.',
  },

  // ── Responsables Inscriptos y Empresas ─────────────────────────────────────
  {
    id: 'emp-impuestos-mensuales',
    category: 'empresas',
    categoryLabel: 'RI y Empresas',
    question: '¿Qué incluye el seguimiento impositivo mensual para Responsables Inscriptos y Sociedades?',
    answer:
      'Liquidamos mensualmente IVA, Libro IVA Digital, Ingresos Brutos (DGR Tucumán o Convenio Multilateral), Salud Pública y TEM, junto con la proyección anual de Ganancias y Bienes Personales. Trabajamos con corte previo de comprobantes para que sepas con anticipación cuánto reservar cada mes.',
  },
  {
    id: 'emp-traspaso-contador',
    category: 'empresas',
    categoryLabel: 'RI y Empresas',
    question: '¿Cómo es el traspaso si hoy ya trabajamos con otro contador o estudio?',
    answer:
      'El traspaso es prolijo, confidencial y no frena tu operación diaria. Revisamos tus cuentas tributarias en ARCA/AFIP y DGR Tucumán, verificamos presentaciones y saldos a favor pendientes, ordenamos la documentación base y asumimos la gestión desde el período acordado.',
  },
  {
    id: 'emp-balances-auditoria',
    category: 'empresas',
    categoryLabel: 'RI y Empresas',
    question: '¿Confeccionan balances certificados ante el CGCET y auditorías de caja o stock?',
    answer:
      'Sí. Preparamos Estados Contables anuales e intermedios ajustados por inflación y legalizados ante el Colegio de Graduados (CGCET), listos para bancos, socios o licitaciones. También realizamos auditorías externas e internas sobre cajas, depósitos, compras y cuentas corrientes.',
  },
  {
    id: 'emp-sueldos-procesos-rrhh',
    category: 'empresas',
    categoryLabel: 'RI y Empresas',
    question: '¿Además de lo contable manejan sueldos (F.931), procesos administrativos y selección de personal?',
    answer:
      'Sí. Nuestro equipo integra contadores y especialistas en Administración y RR.HH.: liquidamos haberes, aguinaldos, F.931 y Libro de Sueldos Digital, diseñamos circuitos escritos de caja/compras/costos y llevamos adelante procesos de búsqueda y selección de personal con terna finalista.',
  },

  // ── Trámites y Gestiones Puntuales ─────────────────────────────────────────
  {
    id: 'tram-sin-abono',
    category: 'tramites',
    categoryLabel: 'Trámites Puntuales',
    question: '¿Puedo pedir una certificación de ingresos o un trámite puntual sin contratar un abono mensual?',
    answer:
      'Sí. El eje de Trámites y Gestiones Puntuales está pensado justamente como puerta de entrada al estudio: resolvemos certificaciones de ingresos o contables ante el CGCET, manifestaciones de bienes, altas rápidas, habilitaciones o consultas puntuales con alcance cerrado.',
  },
  {
    id: 'tram-sircreb-regularizacion',
    category: 'tramites',
    categoryLabel: 'Trámites Puntuales',
    question: '¿Pueden ayudarme a frenar retenciones bancarias (SIRCREB / DGR) o regularizar deudas atrasadas?',
    answer:
      'Sí. Auditamos el motivo por el cual el banco está aplicando retenciones (padrón de riesgo, declaraciones omitidas o saldos acumulados), tramitamos pedidos de exclusión o reducción de alícuotas ante DGR Tucumán y armamos planes de regularización en ARCA/DGR.',
  },

  // ── Consultas y Honorarios ─────────────────────────────────────────────────
  {
    id: 'con-arancel-proceso',
    category: 'consultas',
    categoryLabel: 'Consultas y Honorarios',
    question: '¿Cómo funciona la primera consulta profesional y cuál es su valor?',
    answer:
      'La consulta profesional tiene un valor de $20.000 y se abona con anticipación por transferencia bancaria. Primero registrás tus datos y el motivo en la sección Consulta / Contacto (Paso 1), luego confirmás la transferencia (Paso 2) y automáticamente se habilita WhatsApp (Paso 3). Coordinamos la atención en un plazo de 24 a 48 hs hábiles por WhatsApp, Mail o Google Meet.',
  },
  {
    id: 'con-modalidad-ubicacion',
    category: 'consultas',
    categoryLabel: 'Consultas y Honorarios',
    question: '¿Atienden de forma presencial en Tucumán o también trabajan a distancia?',
    answer:
      'Trabajamos en modalidad híbrida: tenemos oficina en San Luis 309 (entre Crisóstomo Álvarez y San Lorenzo), San Miguel de Tucumán, de lunes a viernes de 08:30 a 13:00 y de 16:30 a 20:00 hs con turno previo, y también acompañamos de forma 100% digital a clientes de toda la provincia y el NOA.',
  },
  {
    id: 'con-que-tener-a-mano',
    category: 'consultas',
    categoryLabel: 'Consultas y Honorarios',
    question: '¿Qué conviene tener a mano antes de nuestra primera conversación?',
    answer:
      'Con tu número de CUIT, tu situación actual (Monotributo, Responsable Inscripto, Sociedad o proyecto por iniciar) y una idea clara de qué querés resolver o destrabar ya es suficiente. Si realizaste el Diagnóstico PyME en la web, el resumen de puntos débiles llega precargado automáticamente.',
  },
];

export function filterFaqItems(items = FAQ_ITEMS, category = 'todas') {
  if (!Array.isArray(items)) return [];
  if (!category || category === 'todas') return items;
  return items.filter((item) => item.category === category);
}
