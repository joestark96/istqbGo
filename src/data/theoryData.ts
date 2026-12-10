import { KLevel } from '../types/istqb';

export interface TheoryExample {
  title: string;
  detail: string;
}

export interface TheorySection {
  id: string;
  title: string;
  category: 'Conceptos' | 'Proceso' | 'Técnicas' | 'Gestión';
  kLevel: KLevel;
  summary: string;
  keyPoints: string[];
  examples?: TheoryExample[];
  examTip?: string;
}

export interface UnitTheory {
  unitId: string;
  unitNumber: number;
  title: string;
  chapterLabel: string;
  description: string;
  themeColor: string;
  sections: TheorySection[];
}

export const ISTQB_THEORY_UNITS: UnitTheory[] = [
  {
    unitId: 'unit-1',
    unitNumber: 1,
    title: 'Fundamentos de Pruebas de Software',
    chapterLabel: 'Capítulo 1 • CTFL v4.0',
    description: 'Conceptos esenciales, cadena Error → Defecto → Fallo, los 7 principios universales y el proceso de prueba.',
    themeColor: '#58CC02',
    sections: [
      {
        id: 'th-1-1',
        title: '¿Qué es el Testing y cuáles son sus objetivos?',
        category: 'Conceptos',
        kLevel: 'K1',
        summary: 'Las pruebas de software son un conjunto de actividades para descubrir defectos y evaluar la calidad de los productos de trabajo.',
        keyPoints: [
          'Incluye pruebas dinámicas (ejecutando el código) y estáticas (revisando documentos o código sin ejecutar).',
          'Objetivos principales: evaluar productos de trabajo, verificar requisitos, validar si el sistema satisface a los usuarios, prevenir defectos y reducir riesgos.',
          'Proporciona información objetiva a los stakeholders para decidir si liberar el software a producción.'
        ],
        examTip: 'Nunca elijas opciones que digan "demostrar que el software no tiene defectos". Eso es imposible según ISTQB.'
      },
      {
        id: 'th-1-2',
        title: 'Testing vs Depuración (Debugging) y QA vs QC',
        category: 'Conceptos',
        kLevel: 'K2',
        summary: 'Probar y depurar son actividades complementarias pero diferentes. Igual ocurre con Aseguramiento de Calidad (QA) y Control de Calidad (QC).',
        keyPoints: [
          'Testing: muestra fallos causados por defectos (actividad del tester).',
          'Debugging (Depuración): localiza la causa raíz en el código, la analiza y la corrige (actividad del desarrollador).',
          'QA (Quality Assurance): orientado a PROCESOS y prevención de defectos.',
          'QC (Quality Control): orientado al PRODUCTO y detección de defectos (incluye el testing).'
        ],
        examples: [
          {
            title: 'Flujo tras encontrar un bug',
            detail: '1. Tester ejecuta prueba y ve fallo → 2. Dev depura y corrige → 3. Tester hace prueba de confirmación (retest).'
          }
        ]
      },
      {
        id: 'th-1-3',
        title: 'Cadena: Error → Defecto → Fallo',
        category: 'Conceptos',
        kLevel: 'K2',
        summary: 'Comprender la relación causa-efecto entre error humano, defecto en el producto y fallo en ejecución.',
        keyPoints: [
          'Error (Mistake): acción humana incorrecta (por cansancio, prisa o malentendido).',
          'Defecto (Defect / Bug / Fault): imperfección en un producto de trabajo (código, requisito, diseño).',
          'Fallo (Failure): evento en el que el sistema no realiza la función requerida al ejecutarse.',
          'Un defecto puede permanecer latente y nunca causar fallo si esa ruta no se ejecuta.'
        ],
        examTip: 'Si la pregunta habla de una persona equivocándose = Error. Si está escrito en el código = Defecto. Si ocurre al correr la app = Fallo.'
      },
      {
        id: 'th-1-4',
        title: 'Los 7 Principios de Prueba',
        category: 'Conceptos',
        kLevel: 'K2',
        summary: 'Siete reglas fundamentales aceptadas en toda la industria del testing desde hace décadas.',
        keyPoints: [
          '1. Las pruebas muestran la presencia de defectos, no su ausencia.',
          '2. Las pruebas exhaustivas son imposibles (salvo casos triviales; usar riesgos y técnicas).',
          '3. Pruebas tempranas (Shift-Left) ahorran tiempo y dinero.',
          '4. Agrupamiento de defectos (Pareto): la mayoría de bugs suelen concentrarse en pocos módulos.',
          '5. Paradoja del pesticida: repetir siempre las mismas pruebas deja de encontrar bugs nuevos.',
          '6. Las pruebas dependen del contexto (ej. app médica vs juego móvil).',
          '7. Falacia de ausencia de errores: un sistema sin bugs pero que no sirve al usuario es un fracaso.'
        ]
      },
      {
        id: 'th-1-5',
        title: 'Actividades del Proceso de Prueba',
        category: 'Proceso',
        kLevel: 'K2',
        summary: 'Secuencia lógica de actividades que conforman el proceso de pruebas.',
        keyPoints: [
          'Planificación: definir objetivos, alcance, enfoque y recursos (Plan de Pruebas).',
          'Monitoreo y Control: comparar progreso real vs planificado y tomar acciones.',
          'Análisis: determinar QUÉ probar (Condiciones de prueba).',
          'Diseño: elaborar CÓMO probar (Casos de prueba y datos).',
          'Implementación: preparar scripts, suites y entornos.',
          'Ejecución: correr pruebas y reportar defectos.',
          'Cierre: archivar activos, métricas y lecciones aprendidas (Informe de Cierre).'
        ]
      }
    ]
  },
  {
    unitId: 'unit-2',
    unitNumber: 2,
    title: 'Pruebas a lo largo del SDLC',
    chapterLabel: 'Capítulo 2 • CTFL v4.0',
    description: 'Modelos de ciclo de vida, niveles de prueba, tipos funcionales/no funcionales y pruebas asociadas al cambio.',
    themeColor: '#1CB0F6',
    sections: [
      {
        id: 'th-2-1',
        title: 'Niveles de Prueba',
        category: 'Proceso',
        kLevel: 'K2',
        summary: 'Los 4 niveles tradicionales de prueba agrupados según el alcance y objetivo del sistema.',
        keyPoints: [
          'Pruebas de Componente (Unitarias): prueban módulos/clases aislados (suelen hacerlas devs con mocks/stubs).',
          'Pruebas de Integración: validan interfaces e interacciones entre componentes o sistemas externos (APIs, BD).',
          'Pruebas de Sistema: evalúan el comportamiento global del sistema completo de extremo a extremo.',
          'Pruebas de Aceptación (UAT): validan si el sistema está listo para negocio/usuario. Incluye Alpha (en casa del dev) y Beta (en entorno del cliente).'
        ]
      },
      {
        id: 'th-2-2',
        title: 'Tipos de Prueba: Funcionales vs No Funcionales',
        category: 'Conceptos',
        kLevel: 'K2',
        summary: 'Diferencia entre evaluar QUÉ hace el sistema y CÓMO se comporta.',
        keyPoints: [
          'Funcionales: verifican reglas de negocio, cálculos y flujos ("¿qué hace el sistema?").',
          'No Funcionales (ISO/IEC 25010): evalúan rendimiento, carga, seguridad, usabilidad, portabilidad y fiabilidad ("¿qué tan bien lo hace?").',
          'Caja Blanca (Estructural): se basan en la arquitectura o código interno.'
        ]
      },
      {
        id: 'th-2-3',
        title: 'Confirmación (Retest) vs Regresión',
        category: 'Proceso',
        kLevel: 'K2',
        summary: 'Qué ejecutar inmediatamente después de que un desarrollador corrige un defecto o agrega un cambio.',
        keyPoints: [
          'Prueba de Confirmación (Retest): volver a ejecutar el caso de prueba exacto que falló para confirmar que el bug fue corregido.',
          'Prueba de Regresión: ejecutar pruebas sobre áreas no modificadas para verificar que el cambio no rompió nada colateralmente.',
          'Las pruebas de regresión son las candidatas #1 para automatización.'
        ],
        examTip: 'Retest = verificar el fix puntual. Regresión = verificar que el resto sigue funcionando.'
      }
    ]
  },
  {
    unitId: 'unit-3',
    unitNumber: 3,
    title: 'Pruebas Estáticas y Revisiones',
    chapterLabel: 'Capítulo 3 • CTFL v4.0',
    description: 'Evaluación de productos de trabajo sin ejecutar el código: revisiones formales, roles y análisis estático.',
    themeColor: '#FF9600',
    sections: [
      {
        id: 'th-3-1',
        title: 'Beneficios de las Pruebas Estáticas',
        category: 'Conceptos',
        kLevel: 'K2',
        summary: 'Examinar requisitos, historias de usuario, diagramas y código sin ejecutarlos.',
        keyPoints: [
          'Encuentran defectos directamente (en lugar de esperar a un fallo en ejecución).',
          'Detectan defectos que las pruebas dinámicas difícilmente encuentran: requisitos ambiguos, código muerto o incumplimiento de estándares.',
          'Mejoran la comunicación temprana entre negocio, desarrollo y QA.'
        ]
      },
      {
        id: 'th-3-2',
        title: 'Tipos de Revisión (De Informal a Inspección)',
        category: 'Proceso',
        kLevel: 'K2',
        summary: 'Escala de formalidad de las revisiones en ISTQB.',
        keyPoints: [
          'Revisión Informal: sin proceso formal documentado (ej. pedirle a un compañero que revise rápido tu PR).',
          'Paseo Guiado (Walkthrough): dirigido por el AUTOR para explicar el producto y recoger feedback.',
          'Revisión Técnica: realizada por pares expertos para evaluar viabilidad técnica.',
          'Inspección: la más FORMAL; usa reglas, listas de comprobación, métricas, roles definidos y es liderada por un Moderador.'
        ]
      },
      {
        id: 'th-3-3',
        title: 'Roles en una Revisión Formal',
        category: 'Proceso',
        kLevel: 'K1',
        summary: 'Responsabilidades claras para que la revisión sea objetiva y productiva.',
        keyPoints: [
          'Autor: crea el producto revisado y corrige los defectos aprobados.',
          'Moderador / Facilitador: lidera la reunión, controla el tiempo y media discusiones.',
          'Escriba (Scribe): documenta cada anomalía y acuerdo de la sesión.',
          'Revisor: analiza el producto buscando defectos e inconsistencias.'
        ]
      }
    ]
  },
  {
    unitId: 'unit-4',
    unitNumber: 4,
    title: 'Técnicas de Análisis y Diseño',
    chapterLabel: 'Capítulo 4 • CTFL v4.0',
    description: 'Caja negra (EP, BVA, Tablas de Decisión, Estados), Caja blanca (Sentencias/Ramas) y Técnicas basadas en experiencia.',
    themeColor: '#CE82FF',
    sections: [
      {
        id: 'th-4-1',
        title: 'Partición de Equivalencia (EP)',
        category: 'Técnicas',
        kLevel: 'K3',
        summary: 'Dividir los datos de entrada en grupos (particiones) donde el sistema debería comportarse igual.',
        keyPoints: [
          'Se identifican particiones válidas e inválidas.',
          'Basta con probar 1 valor representativo de cada partición.',
          'Ejemplo: Edad permitida [18..65] → Inválida (<18), Válida (18..65), Inválida (>65) = 3 particiones.'
        ]
      },
      {
        id: 'th-4-2',
        title: 'Análisis de Valores Límite (BVA)',
        category: 'Técnicas',
        kLevel: 'K3',
        summary: 'Probar exactamente en las fronteras entre particiones, donde ocurren la mayoría de errores off-by-one (< vs <=).',
        keyPoints: [
          'BVA de 2 valores: por cada límite se prueba el límite exacto y su vecino externo. Ej. [10..50] → {9, 10, 50, 51}.',
          'BVA de 3 valores: se prueba vecino inferior, límite exacto y vecino superior. Ej. para límite 10 → {9, 10, 11}.'
        ],
        examTip: 'Siempre verifica si la pregunta pide BVA de 2 valores o de 3 valores antes de contar casos.'
      },
      {
        id: 'th-4-3',
        title: 'Tablas de Decisión y Transición de Estados',
        category: 'Técnicas',
        kLevel: 'K3',
        summary: 'Técnicas de caja negra para lógica combinatoria y sistemas con memoria de estado.',
        keyPoints: [
          'Tablas de Decisión: ideales para múltiples condiciones booleanas. Con N condiciones hay 2^N reglas posibles.',
          'Transición de Estados: modela Estado + Evento → Transición + Acción. Permite probar transiciones válidas e inválidas.'
        ]
      },
      {
        id: 'th-4-4',
        title: 'Caja Blanca: Cobertura de Sentencias vs Decisiones',
        category: 'Técnicas',
        kLevel: 'K3',
        summary: 'Métricas basadas en el código fuente.',
        keyPoints: [
          'Cobertura de Sentencias: % de líneas ejecutables ejecutadas.',
          'Cobertura de Decisiones (Ramas): % de resultados Verdadero/Falso ejecutados en puntos de decisión.',
          'REGLA DE ORO: 100% Cobertura de Decisiones GARANTIZA 100% Cobertura de Sentencias, pero lo contrario NO se cumple.'
        ]
      }
    ]
  },
  {
    unitId: 'unit-5',
    unitNumber: 5,
    title: 'Gestión de las Pruebas',
    chapterLabel: 'Capítulo 5 • CTFL v4.0',
    description: 'Planificación, criterios de entrada/salida, gestión de riesgos, estimación y ciclo de defectos.',
    themeColor: '#FF4B4B',
    sections: [
      {
        id: 'th-5-1',
        title: 'Riesgo de Producto vs Riesgo de Proyecto',
        category: 'Gestión',
        kLevel: 'K2',
        summary: 'Risk-Based Testing prioriza el esfuerzo según el nivel de riesgo (Probabilidad × Impacto).',
        keyPoints: [
          'Riesgo de Producto: afecta la calidad del software (cálculos erróneos, lentitud, brecha de seguridad).',
          'Riesgo de Proyecto: afecta la gestión, plazos, presupuesto, personal o disponibilidad de entornos.'
        ]
      },
      {
        id: 'th-5-2',
        title: 'Criterios de Entrada y Salida (DoR / DoD)',
        category: 'Gestión',
        kLevel: 'K2',
        summary: 'Compuertas de calidad para iniciar y concluir actividades de prueba.',
        keyPoints: [
          'Entrada (Definition of Ready): entorno listo, datos creados, historias claras.',
          'Salida (Definition of Done): % de cobertura alcanzado, 0 defectos críticos abiertos, informe aprobado.'
        ]
      },
      {
        id: 'th-5-3',
        title: 'Severidad vs Prioridad en Defectos',
        category: 'Gestión',
        kLevel: 'K2',
        summary: 'Cómo clasificar correctamente un bug reportado.',
        keyPoints: [
          'Severidad: impacto técnico sobre el sistema (ej. crash bloqueante vs detalle visual).',
          'Prioridad: urgencia comercial/de negocio para corregirlo (ej. logo mal escrito en portada = baja severidad, alta prioridad).'
        ]
      }
    ]
  },
  {
    unitId: 'unit-6',
    unitNumber: 6,
    title: 'Herramientas de Prueba y Automatización',
    chapterLabel: 'Capítulo 6 • CTFL v4.0',
    description: 'Tipos de herramientas de soporte, beneficios reales de automatizar y riesgos comunes.',
    themeColor: '#20BF6B',
    sections: [
      {
        id: 'th-6-1',
        title: 'Categorías y Riesgos de Automatización',
        category: 'Gestión',
        kLevel: 'K1',
        summary: 'Las herramientas potencian al equipo, pero requieren estrategia y mantenimiento.',
        keyPoints: [
          'Categorías: Gestión (Jira/Xray), Análisis estático (SonarQube), Ejecución (Playwright/Selenium), Rendimiento (JMeter).',
          'Riesgo #1: subestimar el esfuerzo continuo de mantenimiento de scripts cuando cambia la app.',
          'Buena práctica: realizar siempre una Prueba Piloto antes de adoptar una herramienta.'
        ]
      }
    ]
  },
  {
    unitId: 'unit-7',
    unitNumber: 7,
    title: 'Pruebas en Enfoques Ágiles y DevOps',
    chapterLabel: 'Novedad • CTFL v4.0',
    description: 'Whole-Team Approach, Pirámide de Pruebas, BDD con Gherkin y tuberías CI/CD.',
    themeColor: '#0984E3',
    sections: [
      {
        id: 'th-7-1',
        title: 'Whole-Team, Pirámide de Cohn y BDD',
        category: 'Conceptos',
        kLevel: 'K2',
        summary: 'Integración total de la calidad en equipos modernos Ágiles y DevOps.',
        keyPoints: [
          'Whole-Team Approach: la calidad es responsabilidad compartida de devs, testers y Product Owner.',
          'Pirámide de Cohn: muchas pruebas unitarias en la base, pruebas de API/integración en medio, y pocas pruebas E2E de UI en la cúspide.',
          'BDD (Gherkin): escenarios legibles con GIVEN (Dado), WHEN (Cuando), THEN (Entonces).',
          'CI/CD: pruebas automáticas en cada commit para obtener Fast Feedback.'
        ]
      }
    ]
  }
];
