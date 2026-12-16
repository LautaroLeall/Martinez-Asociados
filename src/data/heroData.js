// heroData.js — Métricas institucionales y pestañas de la Vista Rápida de Gestión

export const HERO_METRICS = [
  {
    value: '5 Áreas',
    label: 'Impuestos, balances, auditoría, procesos y RR.HH.',
  },
  {
    value: '100% PyME',
    label: 'De emprendedores y comercios a empresas consolidadas',
  },
  {
    value: 'Híbrida',
    label: 'Presencial en San Luis 309 y digital en todo el NOA',
  },
];

export const HERO_TABS = [
  {
    key: 'impuestos',
    label: 'Impuestos al día',
    reactiveTitle: 'Sin planificación previa',
    reactivePoints: [
      'Te enterás cuánto pagar de IVA o Rentas (DGR Tucumán) un día antes del vencimiento.',
      'El banco te descuenta retenciones todos los meses y nadie las recupera a tu favor.',
      'Riesgo de multas o exclusión del Monotributo por pasarte del tope sin aviso.',
    ],
    managedTitle: 'Con Martínez & Asociados',
    managedPoints: [
      'Sabés con anticipación cuánto vas a pagar cada mes para organizar tu caja.',
      'Coordinamos ARCA/AFIP, Rentas de Tucumán (DGR) y Municipalidad (TEM) en conjunto.',
      'Calendario preventivo de vencimientos para evitar intereses y recargos.',
    ],
    metricLabel: 'Previsibilidad en pagos mensuales',
    metricValue: '100% vencimientos en término',
    metricAccent: 'success',
  },
  {
    key: 'contables',
    label: 'Estados Contables',
    reactiveTitle: 'Cuentas desordenadas',
    reactivePoints: [
      'Anotaciones sueltas que no permiten ver cuánta ganancia real queda en mano.',
      'Balances atrasados que traban créditos bancarios o licitaciones.',
      'Dinero personal mezclado con la caja diaria del local o comercio.',
    ],
    managedTitle: 'Con Martínez & Asociados',
    managedPoints: [
      'Registro ordenado de ingresos y gastos para conocer tu rentabilidad mes a mes.',
      'Balances firmados y certificados ante el CGCET listos para bancos y socios.',
      'Lectura clara, sin tecnicismos innecesarios, para decidir con respaldo.',
    ],
    metricLabel: 'Claridad real sobre tus números',
    metricValue: 'Reportes claros cada mes',
    metricAccent: 'primary',
  },
  {
    key: 'rrhh',
    label: 'Equipo y RR.HH.',
    reactiveTitle: 'Contratar a las apuradas',
    reactivePoints: [
      'Perdés horas filtrando currículums y terminás contratando perfiles que duran poco.',
      'Roles poco claros que generan errores repetidos en caja, ventas o depósito.',
      'Riesgo de errores en recibos de sueldo, cargas sociales (F.931) o altas laborales.',
    ],
    managedTitle: 'Con Martínez & Asociados',
    managedPoints: [
      'Buscamos, entrevistamos y filtramos candidatos para que elijas entre los mejores.',
      'Definimos tareas, horarios y circuitos claros para sostener el crecimiento.',
      'Liquidación de sueldos y aportes exacta, en fecha y bajo convenio.',
    ],
    metricLabel: 'Gestión integral de talento',
    metricValue: 'Selección · Procesos · Sueldos',
    metricAccent: 'primary',
  },
];
