import { Unit } from '../types/istqb';

export const SYLLABUS_UNITS: Unit[] = [
  // ==========================================
  // UNIDAD 1: FUNDAMENTOS DE PRUEBAS (CTFL v4.0)
  // ==========================================
  {
    id: 'unit-1',
    number: 1,
    title: 'Fundamentos de Pruebas de Software',
    description: 'Aprende qué es el testing, testing vs depuración, error vs defecto vs fallo, los 7 principios de prueba, las actividades del proceso y las habilidades del tester.',
    color: '#58CC02',
    darkColor: '#46A302',
    lessons: [
      {
        id: 'unit-1-lesson-1',
        unitId: 'unit-1',
        title: '¿Qué es el Testing?',
        subtitle: 'Objetivos del testing y reducción de riesgos',
        icon: 'bulb',
        xpReward: 20,
        gemReward: 10,
        questions: [
          {
            id: 'u1-l1-q1',
            type: 'multiple-choice',
            prompt: '¿Cuál es uno de los objetivos principales de las pruebas de software según ISTQB CTFL v4.0?',
            context: 'ISTQB CTFL v4.0 - Sección 1.1',
            options: [
              'Evaluar productos de trabajo como requisitos, historias de usuario, diseño y código',
              'Demostrar que el software no tiene ningún defecto en ninguna condición',
              'Corregir los errores directamente en el código de producción',
              'Garantizar que no se requiera mantenimiento futuro en el software'
            ],
            correctIndex: 0,
            explanation: 'Según el ISTQB, las pruebas evalúan productos de trabajo, verifican que se cumplan los requisitos especificados, generan confianza en la calidad y reducen el riesgo de fallos.',
            kLevel: 'K1',
          },
          {
            id: 'u1-l1-q2',
            type: 'multiple-choice',
            prompt: '¿Cómo contribuyen las pruebas de software a la mitigación de riesgos?',
            options: [
              'Identificando defectos antes del despliegue para reducir la probabilidad de fallos costosos en producción',
              'Eliminando la necesidad de contratar ingenieros de soporte técnico',
              'Asegurando que el hardware del servidor nunca falle',
              'Evitando que los usuarios finales reporten sugerencias de mejora'
            ],
            correctIndex: 0,
            explanation: 'Las pruebas reducen el riesgo de que el software falle en operaciones reales, disminuyendo costes de soporte, pérdidas financieras y daños a la reputación.',
            kLevel: 'K2',
          },
          {
            id: 'u1-l1-q3',
            type: 'matching-pairs',
            prompt: 'Empareja cada objetivo de prueba con su descripción:',
            pairs: [
              { id: 'u1-ob1', left: 'Generar Confianza', right: 'Demostrar que el sistema cumple su propósito' },
              { id: 'u1-ob2', left: 'Prevenir Defectos', right: 'Revisar requisitos antes de codificar' },
              { id: 'u1-ob3', left: 'Encontrar Fallos', right: 'Ejecutar pruebas dinámicas sobre la app' },
              { id: 'u1-ob4', left: 'Facilitar Decisiones', right: 'Proporcionar métricas de cobertura y calidad' }
            ],
            explanation: 'Las pruebas no solo buscan bugs: previenen defectos, generan confianza en los interesados y proveen información clave para decidir salidas a producción.',
            kLevel: 'K2',
          }
        ]
      },
      {
        id: 'unit-1-lesson-2',
        unitId: 'unit-1',
        title: 'Testing vs Depuración (Debugging)',
        subtitle: 'Actividades de prueba vs Actividades de desarrollo',
        icon: 'construct',
        xpReward: 25,
        gemReward: 12,
        questions: [
          {
            id: 'u1-l2-q1',
            type: 'multiple-choice',
            prompt: '¿Cuál es la diferencia fundamental entre el Testing y la Depuración (Debugging)?',
            options: [
              'Las pruebas descubren fallos causados por defectos; la depuración localiza la causa raíz en el código y la corrige',
              'El testing lo hacen los desarrolladores; el debugging lo hacen los analistas de negocio',
              'El testing siempre modifica código; la depuración solo toma capturas de pantalla',
              'No hay diferencia, ambos términos son sinónimos absolutos en el ISTQB'
            ],
            correctIndex: 0,
            explanation: 'Testing = ejecutar pruebas para encontrar fallos o evaluar calidad. Debugging = actividad de desarrollo que busca la causa raíz del fallo y modifica el código para resolverlo.',
            kLevel: 'K2',
          },
          {
            id: 'u1-l2-q2',
            type: 'matching-pairs',
            prompt: 'Empareja los roles y actividades:',
            pairs: [
              { id: 'u1-dbg1', left: 'Tester de QA', right: 'Diseña y ejecuta pruebas para hallar fallos' },
              { id: 'u1-dbg2', left: 'Desarrollador (Dev)', right: 'Depura el código fuente y repara el defecto' },
              { id: 'u1-dbg3', left: 'Prueba de Confirmación', right: 'Tester verifica si el bug fue realmente resuelto' }
            ],
            explanation: 'Tras el reporte del tester, el desarrollador depura (debug) y corrige el código. Luego, el tester ejecuta una prueba de confirmación (retest).',
            kLevel: 'K2',
          },
          {
            id: 'u1-l2-q3',
            type: 'word-bank',
            prompt: 'Completa la diferencia entre QA y Control de Calidad (QC):',
            preText: 'El Control de Calidad (QC) está orientado al producto, mientras que QA está orientado',
            correctSequence: ['a', 'los', 'procesos', 'y', 'su', 'mejora'],
            bankOptions: ['a', 'los', 'procesos', 'y', 'su', 'mejora', 'al', 'hardware', 'servidor'],
            explanation: 'QA (Quality Assurance) asegura que los procesos sean correctos para prevenir defectos. QC (Quality Control) se enfoca en verificar el producto terminado mediante pruebas.',
            kLevel: 'K2',
          }
        ]
      },
      {
        id: 'unit-1-lesson-3',
        unitId: 'unit-1',
        title: 'Error, Defecto y Fallo',
        subtitle: 'La cadena de causa y efecto en software',
        icon: 'flash',
        xpReward: 25,
        gemReward: 12,
        questions: [
          {
            id: 'u1-l3-q1',
            type: 'multiple-choice',
            prompt: 'Una desarrolladora comete una equivocación al escribir una fórmula matemática debido al cansancio. ¿Qué ha ocurrido según la terminología ISTQB?',
            options: [
              'Un Error o Equivocación humana (Error / Mistake)',
              'Un Fallo (Failure)',
              'Una Anomalía de Hardware',
              'Un Caso de Prueba Fallido'
            ],
            correctIndex: 0,
            explanation: 'Un ERROR o equivocación es la acción humana incorrecta (distracción, fatiga, falta de conocimiento).',
            kLevel: 'K2',
          },
          {
            id: 'u1-l3-q2',
            type: 'matching-pairs',
            prompt: 'Conecta cada término de la tríada de calidad con su definición precisa:',
            pairs: [
              { id: 'u1-edf1', left: 'Error (Mistake)', right: 'Acción humana incorrecta' },
              { id: 'u1-edf2', left: 'Defecto (Bug/Fault)', right: 'Imperfección en código o documento' },
              { id: 'u1-edf3', left: 'Fallo (Failure)', right: 'Desviación en tiempo de ejecución' }
            ],
            explanation: 'El humano comete un ERROR -> introduce un DEFECTO en el código/diseño -> al ejecutarse, el sistema manifiesta un FALLO.',
            kLevel: 'K2',
          },
          {
            id: 'u1-l3-q3',
            type: 'true-false',
            prompt: '¿Todo defecto presente en el código fuente causará siempre un fallo visible?',
            options: [
              'Falso: El defecto puede permanecer latente si las condiciones necesarias para ejecutar esa línea nunca ocurren.',
              'Verdadero: Cualquier bug siempre hará caer la aplicación tarde o temprano.'
            ],
            correctIndex: 0,
            explanation: '¡Falso! Hay defectos latentes que solo se manifiestan como fallo si se ejecuta esa ruta específica con ciertas condiciones de datos o entorno.',
            kLevel: 'K2',
          }
        ]
      },
      {
        id: 'unit-1-lesson-4',
        unitId: 'unit-1',
        title: 'Los 7 Principios de Prueba',
        subtitle: 'Las leyes universales del testing según ISTQB',
        icon: 'star',
        xpReward: 30,
        gemReward: 15,
        questions: [
          {
            id: 'u1-l4-q1',
            type: 'multiple-choice',
            prompt: '¿Qué afirma el Principio 1: "Las pruebas muestran la presencia de defectos, no su ausencia"?',
            options: [
              'Las pruebas reducen la probabilidad de defectos residuales, pero no pueden demostrar que no quede ninguno',
              'Si todas las pruebas pasan en verde, se garantiza que el software es 100% perfecto',
              'Las pruebas solo sirven cuando el sistema está roto',
              'Los defectos solo aparecen si el tester los programa intencionalmente'
            ],
            correctIndex: 0,
            explanation: 'Principio vital: Las pruebas demuestran que hay defectos, pero NO pueden demostrar que el software está completamente libre de ellos.',
            kLevel: 'K2',
          },
          {
            id: 'u1-l4-q2',
            type: 'matching-pairs',
            prompt: 'Empareja los principios de prueba con su significado práctico:',
            pairs: [
              { id: 'u1-p7a', left: 'Paradoja del Pesticida', right: 'Repetir las mismas pruebas pierde eficacia' },
              { id: 'u1-p7b', left: 'Pruebas Tempranas (Shift-Left)', right: 'Encontrar defectos temprano ahorra costos' },
              { id: 'u1-p7c', left: 'Falacia de Ausencia de Errores', right: 'Un sistema sin bugs que no sirve al usuario fracasa' },
              { id: 'u1-p7d', left: 'Agrupamiento de Defectos', right: 'La mayoría de bugs están en pocos módulos (Pareto)' }
            ],
            explanation: 'Estos 4 principios son preguntas obligadas en el examen oficial ISTQB CTFL.',
            kLevel: 'K2',
          },
          {
            id: 'u1-l4-q3',
            type: 'word-bank',
            prompt: 'Arma el principio sobre la imposibilidad de probar todo:',
            preText: 'El principio afirma:',
            correctSequence: ['Las', 'pruebas', 'exhaustivas', 'son', 'imposibles'],
            bankOptions: ['Las', 'pruebas', 'exhaustivas', 'son', 'imposibles', 'fáciles', 'obligatorias', 'rápidas'],
            explanation: 'Probar todas las combinaciones de entradas y precondiciones es inviable. Se debe usar análisis de riesgos y priorización.',
            kLevel: 'K1',
          }
        ]
      },
      {
        id: 'unit-1-lesson-5',
        unitId: 'unit-1',
        title: 'Proceso de Prueba y Entregables',
        subtitle: 'Desde la planificación hasta el informe de cierre',
        icon: 'trophy',
        xpReward: 30,
        gemReward: 15,
        questions: [
          {
            id: 'u1-l5-q1',
            type: 'multiple-choice',
            prompt: '¿En qué actividad del proceso de prueba se crean y priorizan los casos de prueba, y se especifican los datos de prueba?',
            options: [
              'Diseño de la prueba (Test Design)',
              'Planificación de la prueba (Test Planning)',
              'Ejecución de la prueba (Test Execution)',
              'Cierre de la prueba (Test Completion)'
            ],
            correctIndex: 0,
            explanation: 'En el Diseño de Pruebas (Test Design) se elaboran los casos de prueba concretos a partir de las condiciones de prueba identificadas en el Análisis.',
            kLevel: 'K2',
          },
          {
            id: 'u1-l5-q2',
            type: 'matching-pairs',
            prompt: 'Empareja cada actividad del proceso con su entregable:',
            pairs: [
              { id: 'u1-ent1', left: 'Planificación', right: 'Plan de pruebas con alcance, riesgos y fechas' },
              { id: 'u1-ent2', left: 'Análisis', right: 'Condiciones de prueba priorizadas' },
              { id: 'u1-ent3', left: 'Ejecución', right: 'Registro de resultados y reportes de defectos' },
              { id: 'u1-ent4', left: 'Cierre', right: 'Informe de resumen y lecciones aprendidas' }
            ],
            explanation: 'El flujo ordenado de ISTQB: Planificación -> Monitoreo y Control -> Análisis -> Diseño -> Implementación -> Ejecución -> Cierre.',
            kLevel: 'K2',
          }
        ]
      },
      {
        id: 'unit-1-lesson-6',
        unitId: 'unit-1',
        title: 'Habilidades del Tester e Independencia',
        subtitle: 'Mentalidad de prueba, comunicación y niveles de independencia',
        icon: 'people',
        xpReward: 25,
        gemReward: 12,
        questions: [
          {
            id: 'u1-l6-q1',
            type: 'multiple-choice',
            prompt: '¿Cuál de los siguientes representa el nivel MÁS ALTO de independencia en las pruebas?',
            options: [
              'Pruebas realizadas por una organización o empresa de pruebas externa especializada',
              'Pruebas realizadas por el mismo autor del código',
              'Pruebas realizadas por otro desarrollador del mismo equipo',
              'Pruebas realizadas por testers integrados en el equipo de desarrollo'
            ],
            correctIndex: 0,
            explanation: 'La escala de independencia va desde el autor (mínima), pasando por pares y equipo independiente interno, hasta una firma externa de QA (máxima independencia).',
            kLevel: 'K2',
          },
          {
            id: 'u1-l6-q2',
            type: 'multiple-choice',
            prompt: 'Al comunicar un defecto al equipo de desarrollo, ¿cuál es la mejor práctica recomendada por ISTQB?',
            options: [
              'Ser neutral, objetivo y enfocarse en los hechos y el producto, sin culpar a las personas',
              'Exigir explicaciones inmediatas al desarrollador en público',
              'Evitar registrar los defectos para no herir susceptibilidades',
              'Reportar únicamente los defectos que sean 100% fáciles de arreglar'
            ],
            correctIndex: 0,
            explanation: 'La comunicación constructiva es esencial: el reporte debe ser neutro, factual y enfocado en la mejora continua de la calidad.',
            kLevel: 'K2',
          }
        ]
      }
    ]
  },

  // ==========================================
  // UNIDAD 2: PRUEBAS EN EL SDLC
  // ==========================================
  {
    id: 'unit-2',
    number: 2,
    title: 'Pruebas a lo largo del Ciclo de Vida (SDLC)',
    description: 'Modelos de desarrollo (Cascada, V-Model, Ágil), niveles de prueba, pruebas funcionales vs no funcionales, retest vs regresión y pruebas de mantenimiento.',
    color: '#1CB0F6',
    darkColor: '#1899D6',
    lessons: [
      {
        id: 'unit-2-lesson-1',
        unitId: 'unit-2',
        title: 'Modelos de Desarrollo de Software',
        subtitle: 'Cascada, Modelo V y Enfoques Ágiles / Iterativos',
        icon: 'git-branch',
        xpReward: 25,
        gemReward: 12,
        questions: [
          {
            id: 'u2-l1-q1',
            type: 'multiple-choice',
            prompt: '¿Cuál es una característica fundamental del Modelo en V (V-Model)?',
            options: [
              'Asocia cada fase de desarrollo con un nivel de prueba correspondiente y correspondiente base de prueba',
              'Elimina por completo la necesidad de pruebas de integración',
              'Solo permite probar el software una vez desplegado en producción',
              'Obliga a trabajar sin documentación ni requisitos formales'
            ],
            correctIndex: 0,
            explanation: 'En el Modelo V, cada fase del lado izquierdo (requisitos, arquitectura, diseño detallado) se empareja directamente con un nivel de prueba del lado derecho.',
            kLevel: 'K2',
          },
          {
            id: 'u2-l1-q2',
            type: 'matching-pairs',
            prompt: 'Empareja el modelo con su filosofía de pruebas:',
            pairs: [
              { id: 'u2-mod1', left: 'Modelo Secuencial (Cascada)', right: 'Pruebas dinámicas inician tras terminar todo el código' },
              { id: 'u2-mod2', left: 'Modelo Iterativo / Ágil', right: 'Pruebas continuas en cada iteración o sprint' },
              { id: 'u2-mod3', left: 'Enfoque Shift-Left', right: 'Iniciar actividades de prueba lo más temprano posible' }
            ],
            explanation: 'En enfoques ágiles, las pruebas no son una fase final, sino una actividad continua integrada en cada sprint.',
            kLevel: 'K2',
          }
        ]
      },
      {
        id: 'unit-2-lesson-2',
        unitId: 'unit-2',
        title: 'Niveles de Prueba: Componente e Integración',
        subtitle: 'Pruebas aisladas y pruebas de interfaces',
        icon: 'layers',
        xpReward: 30,
        gemReward: 15,
        questions: [
          {
            id: 'u2-l2-q1',
            type: 'multiple-choice',
            prompt: '¿Cuál es el objetivo principal de las Pruebas de Componente (o Unitarias)?',
            options: [
              'Probar módulos, clases o funciones individuales de forma aislada para validar su lógica',
              'Validar que la pasarela de pagos bancaria responda en 100 ms',
              'Verificar si los usuarios finales comprenden la tipografía del botón',
              'Configurar los certificados SSL del servidor'
            ],
            correctIndex: 0,
            explanation: 'Las pruebas de componente se enfocan en componentes probables individualmente, habitualmente ejecutadas por desarrolladores con soporte de frameworks de mocks.',
            kLevel: 'K2',
          },
          {
            id: 'u2-l2-q2',
            type: 'matching-pairs',
            prompt: 'Diferencia los dos tipos de Pruebas de Integración:',
            pairs: [
              { id: 'u2-int1', left: 'Integración de Componentes', right: 'Prueba la interacción y comunicación entre clases/módulos' },
              { id: 'u2-int2', left: 'Integración de Sistemas', right: 'Prueba la comunicación con servicios externos, APIs o BD' }
            ],
            explanation: 'La integración puede ser a nivel interno de código (componentes) o a nivel de sistemas y servicios externos.',
            kLevel: 'K2',
          }
        ]
      },
      {
        id: 'unit-2-lesson-3',
        unitId: 'unit-2',
        title: 'Niveles de Prueba: Sistema y Aceptación',
        subtitle: 'Comportamiento extremo a extremo y pruebas de usuario (UAT)',
        icon: 'phone-portrait',
        xpReward: 30,
        gemReward: 15,
        questions: [
          {
            id: 'u2-l3-q1',
            type: 'multiple-choice',
            prompt: '¿Qué diferencia a las Pruebas de Sistema de las Pruebas de Integración?',
            options: [
              'Las pruebas de sistema evalúan el comportamiento global de la aplicación completa de extremo a extremo',
              'Las pruebas de sistema solo las ejecutan robots sin interfaz gráfica',
              'Las pruebas de sistema nunca utilizan un entorno similar a producción',
              'No hay diferencias técnicas entre ambos niveles'
            ],
            correctIndex: 0,
            explanation: 'Las pruebas de sistema evalúan el sistema completo e integrado respecto a los requisitos especificados (funcionales y no funcionales).',
            kLevel: 'K2',
          },
          {
            id: 'u2-l3-q2',
            type: 'matching-pairs',
            prompt: 'Empareja los tipos de pruebas de aceptación:',
            pairs: [
              { id: 'u2-uat1', left: 'UAT (Aceptación de Usuario)', right: 'Usuarios de negocio validan idoneidad para operar' },
              { id: 'u2-uat2', left: 'Prueba Alpha', right: 'Se realiza en instalaciones de la empresa desarrolladora' },
              { id: 'u2-uat3', left: 'Prueba Beta', right: 'Se realiza por clientes reales en su propio entorno' },
              { id: 'u2-uat4', left: 'Aceptación Normativa', right: 'Verifica cumplimiento de regulaciones legales o GDPR' }
            ],
            explanation: 'Las pruebas de aceptación confirman si el sistema está listo para ser desplegado y aceptado por el negocio.',
            kLevel: 'K2',
          }
        ]
      },
      {
        id: 'unit-2-lesson-4',
        unitId: 'unit-2',
        title: 'Tipos de Prueba: Funcionales vs No Funcionales',
        subtitle: 'El "QUÉ" hace el sistema frente al "CÓMO" se comporta',
        icon: 'cube',
        xpReward: 30,
        gemReward: 15,
        questions: [
          {
            id: 'u2-l4-q1',
            type: 'multiple-choice',
            prompt: '¿Cuál de las siguientes es una prueba NO FUNCIONAL?',
            options: [
              'Prueba de Carga: simular 5,000 transacciones simultáneas para medir tiempos de respuesta',
              'Prueba de Cálculo de Impuestos: verificar que el 16% de IVA se sume correctamente',
              'Prueba de Login: validar que el usuario correcto acceda a su panel',
              'Prueba de Registro: verificar que el correo quede guardado en la tabla'
            ],
            correctIndex: 0,
            explanation: 'Las pruebas funcionales evalúan funciones y cálculos ("qué"). Las no funcionales evalúan atributos de calidad como rendimiento, seguridad, accesibilidad y usabilidad ("cómo").',
            kLevel: 'K2',
          },
          {
            id: 'u2-l4-q2',
            type: 'matching-pairs',
            prompt: 'Empareja cada prueba con su atributo ISO/IEC 25010:',
            pairs: [
              { id: 'u2-no1', left: 'Prueba de Seguridad (Pen-testing)', right: 'Confidencialidad y protección contra ataques' },
              { id: 'u2-no2', left: 'Prueba de Usabilidad', right: 'Facilidad de aprendizaje y satisfacción de uso' },
              { id: 'u2-no3', left: 'Prueba de Portabilidad', right: 'Compatibilidad en iOS, Android y navegadores' },
              { id: 'u2-no4', left: 'Prueba de Fiabilidad', right: 'Disponibilidad y recuperación ante caídas' }
            ],
            explanation: 'ISTQB utiliza la norma ISO/IEC 25010 para clasificar las características de calidad no funcionales del software.',
            kLevel: 'K2',
          }
        ]
      },
      {
        id: 'unit-2-lesson-5',
        unitId: 'unit-2',
        title: 'Confirmación (Retest) vs Regresión',
        subtitle: 'El dilema de todo tester: ¿qué ejecutar tras un cambio?',
        icon: 'refresh',
        xpReward: 25,
        gemReward: 12,
        questions: [
          {
            id: 'u2-l5-q1',
            type: 'multiple-choice',
            prompt: 'Un tester encontró un fallo en el checkout. El programador sube un parche. ¿Cuál prueba se realiza PRIMERO?',
            options: [
              'Prueba de Confirmación (Retest): ejecutar de nuevo el caso de prueba exacto que falló',
              'Prueba de Estrés sobre el servidor de producción',
              'Prueba de Usabilidad con 10 usuarios nuevos',
              'Prueba de Regresión completa de 12 horas'
            ],
            correctIndex: 0,
            explanation: 'Primero se realiza la prueba de confirmación para confirmar que el defecto puntual realmente fue reparado.',
            kLevel: 'K2',
          },
          {
            id: 'u2-l5-q2',
            type: 'multiple-choice',
            prompt: '¿Por qué son tan necesarias las Pruebas de Regresión después de aplicar un parche?',
            options: [
              'Porque modificar una línea de código puede tener efectos colaterales no deseados en otras funcionalidades previamente estables',
              'Porque los servidores se apagan si no se ejecutan pruebas cada 2 horas',
              'Porque las pruebas de confirmación borran la base de datos',
              'Porque la certificación ISTQB prohíbe pasar a producción sin 1,000 pruebas'
            ],
            correctIndex: 0,
            explanation: 'La prueba de regresión mitiga el riesgo de que una corrección o cambio haya introducido defectos secundarios en áreas no modificadas.',
            kLevel: 'K2',
          }
        ]
      },
      {
        id: 'unit-2-lesson-6',
        unitId: 'unit-2',
        title: 'Pruebas de Mantenimiento y Análisis de Impacto',
        subtitle: 'Sistemas en producción, migraciones y retiro',
        icon: 'shield',
        xpReward: 25,
        gemReward: 12,
        questions: [
          {
            id: 'u2-l6-q1',
            type: 'multiple-choice',
            prompt: '¿Cuál es el rol primordial del Análisis de Impacto en las pruebas de mantenimiento?',
            options: [
              'Determinar qué partes del sistema pueden verse afectadas por un cambio para enfocar la suite de regresión',
              'Calcular el precio de venta de las licencias de software',
              'Medir la velocidad del procesador en el servidor de desarrollo',
              'Decidir qué testers deben trabajar en el fin de semana'
            ],
            correctIndex: 0,
            explanation: 'El análisis de impacto evalúa qué componentes se modificaron y qué dependencias existen para seleccionar las pruebas de regresión necesarias.',
            kLevel: 'K2',
          },
          {
            id: 'u2-l6-q2',
            type: 'matching-pairs',
            prompt: 'Empareja los desencadenantes de pruebas de mantenimiento:',
            pairs: [
              { id: 'u2-man1', left: 'Modificación', right: 'Parches de seguridad o nuevas funcionalidades' },
              { id: 'u2-man2', left: 'Migración', right: 'Cambio de base de datos Oracle a PostgreSQL' },
              { id: 'u2-man3', left: 'Retirada (Retirement)', right: 'Dar de baja el sistema y migrar datos históricos' }
            ],
            explanation: 'Las pruebas de mantenimiento se aplican durante toda la vida operativa del software.',
            kLevel: 'K2',
          }
        ]
      }
    ]
  },

  // ==========================================
  // UNIDAD 3: PRUEBAS ESTÁTICAS
  // ==========================================
  {
    id: 'unit-3',
    number: 3,
    title: 'Pruebas Estáticas y Revisiones',
    description: 'Beneficios de las pruebas estáticas, proceso de revisión formal en 5 fases, roles clave (moderador, autor, escriba), walkthroughs, inspecciones y análisis estático.',
    color: '#FF9600',
    darkColor: '#E58500',
    lessons: [
      {
        id: 'unit-3-lesson-1',
        unitId: 'unit-3',
        title: 'Valor de las Pruebas Estáticas',
        subtitle: 'Encontrar defectos directamente antes de compilar o ejecutar',
        icon: 'document-text',
        xpReward: 25,
        gemReward: 12,
        questions: [
          {
            id: 'u3-l1-q1',
            type: 'multiple-choice',
            prompt: '¿Cuál es una ventaja económica fundamental de las pruebas estáticas frente a las dinámicas?',
            options: [
              'Detectan los defectos directamente en la fase de requisitos o diseño, cuando corregirlos cuesta hasta 100 veces menos',
              'Eliminan el costo de tener computadoras para los desarrolladores',
              'Permiten entregar el software sin necesidad de manuales',
              'No requieren que nadie lea la documentación'
            ],
            correctIndex: 0,
            explanation: 'Encontrar ambigüedades y defectos en documentos estáticos antes de codificar previene la propagación de fallos en cascada.',
            kLevel: 'K2',
          },
          {
            id: 'u3-l1-q2',
            type: 'matching-pairs',
            prompt: 'Compara qué detecta cada técnica:',
            pairs: [
              { id: 'u3-vd1', left: 'Revisión Estática', right: 'Ambigüedad en historia de usuario o requisito' },
              { id: 'u3-vd2', left: 'Análisis Estático', right: 'Variable declarada que nunca se utiliza en el código' },
              { id: 'u3-vd3', left: 'Prueba Dinámica', right: 'Fuga de memoria o excepción NullPointer en runtime' }
            ],
            explanation: 'Las pruebas estáticas encuentran defectos directamente; las dinámicas observan fallos generados durante la ejecución.',
            kLevel: 'K2',
          }
        ]
      },
      {
        id: 'unit-3-lesson-2',
        unitId: 'unit-3',
        title: 'Fases del Proceso de Revisión Formal',
        subtitle: 'El protocolo estándar de 5 etapas del ISTQB',
        icon: 'git-pull-request',
        xpReward: 30,
        gemReward: 15,
        questions: [
          {
            id: 'u3-l2-q1',
            type: 'multiple-choice',
            prompt: '¿En qué fase de la revisión formal los participantes leen individualmente el documento para identificar anomalías antes de la reunión grupal?',
            options: [
              'Revisión Individual (Individual Review)',
              'Planificación de la revisión',
              'Corrección e Informe',
              'Paseo guiado informal'
            ],
            correctIndex: 0,
            explanation: 'En la Revisión Individual, cada revisor inspecciona el producto a su ritmo antes de reunirse para consolidar los hallazgos.',
            kLevel: 'K2',
          },
          {
            id: 'u3-l2-q2',
            type: 'matching-pairs',
            prompt: 'Ordena las 5 fases oficiales de una revisión formal:',
            pairs: [
              { id: 'u3-f1', left: 'Fase 1', right: 'Planificación (alcance, roles y criterios)' },
              { id: 'u3-f2', left: 'Fase 2', right: 'Inicio de la revisión (distribución de material)' },
              { id: 'u3-f3', left: 'Fase 3', right: 'Revisión individual (búsqueda de anomalías)' },
              { id: 'u3-f4', left: 'Fase 4', right: 'Comunicación y análisis (reunión y registro)' }
            ],
            explanation: 'La Fase 5 final es Corrección e Informe (verificar correcciones y registrar métricas).',
            kLevel: 'K2',
          }
        ]
      },
      {
        id: 'unit-3-lesson-3',
        unitId: 'unit-3',
        title: 'Roles en una Revisión Formal',
        subtitle: 'Quién es quién en el proceso de calidad estática',
        icon: 'people',
        xpReward: 25,
        gemReward: 12,
        questions: [
          {
            id: 'u3-l3-q1',
            type: 'multiple-choice',
            prompt: '¿Quién es el responsable de moderar la reunión, mediar entre opiniones y garantizar que se cumplan las reglas de revisión?',
            options: [
              'El Moderador / Facilitador',
              'El Autor del documento',
              'El Escriba (Scribe)',
              'El Gerente de Ventas'
            ],
            correctIndex: 0,
            explanation: 'El Moderador dirige la reunión y asegura la disciplina y productividad del proceso formal.',
            kLevel: 'K1',
          },
          {
            id: 'u3-l3-q2',
            type: 'matching-pairs',
            prompt: 'Conecta cada rol con su responsabilidad principal:',
            pairs: [
              { id: 'u3-r1', left: 'Autor', right: 'Crea el producto y corrige los defectos hallados' },
              { id: 'u3-r2', left: 'Escriba (Scribe)', right: 'Registra por escrito cada defecto y acuerdo' },
              { id: 'u3-r3', left: 'Revisor', right: 'Aporta su experiencia técnica para detectar fallos' },
              { id: 'u3-r4', left: 'Líder de Revisión', right: 'Decide qué se revisa y asigna recursos' }
            ],
            explanation: 'Separar los roles garantiza objetividad y rigor durante la inspección.',
            kLevel: 'K2',
          }
        ]
      },
      {
        id: 'unit-3-lesson-4',
        unitId: 'unit-3',
        title: 'Tipos de Revisión: De Informal a Inspección',
        subtitle: 'Walkthrough, Técnica e Inspección Formal',
        icon: 'reader',
        xpReward: 30,
        gemReward: 15,
        questions: [
          {
            id: 'u3-l4-q1',
            type: 'multiple-choice',
            prompt: '¿Cuál es el tipo de revisión MÁS FORMAL y riguroso en ISTQB, que usa listas de verificación, mide métricas de calidad y está liderado por un moderador capacitado?',
            options: [
              'Inspección (Inspection)',
              'Revisión informal entre compañeros',
              'Paseo guiado (Walkthrough)',
              'Revisión técnica informal'
            ],
            correctIndex: 0,
            explanation: 'La Inspección es la revisión más formal: tiene reglas estrictas, listas de comprobación, recopilación de métricas y criterios de salida claros.',
            kLevel: 'K2',
          },
          {
            id: 'u3-l4-q2',
            type: 'matching-pairs',
            prompt: 'Empareja el tipo de revisión con su característica distintiva:',
            pairs: [
              { id: 'u3-tp1', left: 'Revisión Informal', right: 'Sin proceso documentado; ej. revisión entre 2 pares' },
              { id: 'u3-tp2', left: 'Walkthrough', right: 'El autor guía a los participantes por el documento' },
              { id: 'u3-tp3', left: 'Revisión Técnica', right: 'Equipo de expertos técnicos evalúa la solución' },
              { id: 'u3-tp4', left: 'Inspección', right: 'Máxima formalidad, métricas y moderador dedicado' }
            ],
            explanation: 'La escala de formalidad va desde la revisión informal (mínima) hasta la inspección (máxima).',
            kLevel: 'K2',
          }
        ]
      },
      {
        id: 'unit-3-lesson-5',
        unitId: 'unit-3',
        title: 'Análisis Estático con Herramientas',
        subtitle: 'Linters, analizadores de código y métricas de complejidad',
        icon: 'hardware-chip',
        xpReward: 25,
        gemReward: 12,
        questions: [
          {
            id: 'u3-l5-q1',
            type: 'multiple-choice',
            prompt: '¿Qué mide la métrica de Complejidad Ciclomática (McCabe) obtenida mediante análisis estático?',
            options: [
              'La cantidad de caminos linealmente independientes a través del código fuente de un programa',
              'La cantidad de gigabytes que ocupa el proyecto en el disco duro',
              'El tiempo en segundos que tarda el compilador en generar el binario',
              'El número de comentarios explicativos por cada 100 líneas'
            ],
            correctIndex: 0,
            explanation: 'La complejidad ciclomática mide la complejidad lógica del código basada en los puntos de decisión (if, while, etc.), indicando cuántas pruebas mínimas se necesitan.',
            kLevel: 'K2',
          },
          {
            id: 'u3-l5-q2',
            type: 'word-bank',
            prompt: 'Completa la regla del análisis estático moderno:',
            preText: 'Las herramientas de análisis estático se integran frecuentemente en',
            correctSequence: ['tuberías', 'de', 'integración', 'continua', 'CI/CD'],
            bankOptions: ['tuberías', 'de', 'integración', 'continua', 'CI/CD', 'cables', 'pantallas'],
            explanation: 'En DevOps moderno, los analizadores estáticos (SonarQube, linters) evalúan cada Pull Request automáticamente en el pipeline de CI/CD.',
            kLevel: 'K2',
          }
        ]
      }
    ]
  },

  // ==========================================
  // UNIDAD 4: TÉCNICAS DE ANÁLISIS Y DISEÑO
  // ==========================================
  {
    id: 'unit-4',
    number: 4,
    title: 'Técnicas de Prueba (Caja Negra y Caja Blanca)',
    description: 'Partición de Equivalencia (EP), Valores Límite (BVA 2 y 3 valores), Tablas de Decisión, Transición de Estados, Caja Blanca (Sentencias y Ramas) y Pruebas Exploratorias.',
    color: '#CE82FF',
    darkColor: '#A55EEA',
    lessons: [
      {
        id: 'unit-4-lesson-1',
        unitId: 'unit-4',
        title: 'Partición de Equivalencia (EP)',
        subtitle: 'Divide y vencerás: clases válidas e inválidas',
        icon: 'calculator',
        xpReward: 35,
        gemReward: 20,
        questions: [
          {
            id: 'u4-l1-q1',
            type: 'multiple-choice',
            prompt: 'Un campo de texto acepta edades entre 18 y 65 años inclusive. ¿Cuáles son las particiones de equivalencia correctas?',
            options: [
              'Menor a 18 (Inválida), De 18 a 65 (Válida), Mayor a 65 (Inválida)',
              'Solo una partición: 18 a 65',
              'Cada número del 18 al 65 es una partición separada (48 particiones)',
              'Solo números pares y números impares'
            ],
            correctIndex: 0,
            explanation: 'Se divide el dominio en: 1 partición válida [18..65] y 2 particiones inválidas: [<18] y [>65]. Cualquier valor dentro de una partición se asume tratado de forma análoga.',
            kLevel: 'K3',
          },
          {
            id: 'u4-l1-q2',
            type: 'matching-pairs',
            prompt: 'Clasifica los siguientes valores según la regla "Mes del año (1 a 12)":',
            pairs: [
              { id: 'u4-ep1', left: 'Valor: 6 (Junio)', right: 'Partición Válida (1 a 12)' },
              { id: 'u4-ep2', left: 'Valor: 0', right: 'Partición Inválida Inferior (< 1)' },
              { id: 'u4-ep3', left: 'Valor: 13', right: 'Partición Inválida Superior (> 12)' },
              { id: 'u4-ep4', left: 'Valor: "Texto"', right: 'Partición Inválida (Tipo no numérico)' }
            ],
            explanation: 'Las particiones pueden aplicarse a valores numéricos, alfanuméricos, formatos y estados.',
            kLevel: 'K3',
          }
        ]
      },
      {
        id: 'unit-4-lesson-2',
        unitId: 'unit-4',
        title: 'Análisis de Valores Límite (BVA)',
        subtitle: 'Donde residen la mayoría de los defectos de programación',
        icon: 'pulse',
        xpReward: 40,
        gemReward: 20,
        questions: [
          {
            id: 'u4-l2-q1',
            type: 'bva-puzzle',
            prompt: 'Un sistema otorga descuento a puntuaciones de 10 a 50 puntos inclusive. Usando BVA de 2 valores por límite, ¿cuáles 4 valores son los casos de prueba de frontera?',
            rangeDescription: 'Rango válido: 10 a 50 puntos',
            min: 10,
            max: 50,
            targetValues: [9, 10, 50, 51],
            options: [8, 9, 10, 11, 49, 50, 51, 52],
            explanation: 'En BVA de 2 valores: para el límite inferior (10) se prueban {9, 10}; para el límite superior (50) se prueban {50, 51}.',
            kLevel: 'K3',
          },
          {
            id: 'u4-l2-q2',
            type: 'multiple-choice',
            prompt: '¿Por qué el Análisis de Valores Límite es tan eficaz según la experiencia en software?',
            options: [
              'Porque los programadores se equivocan con frecuencia en operadores relacionales como "<" en vez de "<="',
              'Porque solo requiere probar números impares',
              'Porque descarta la necesidad de revisar los requisitos',
              'Porque elimina el uso de bases de datos relacionales'
            ],
            correctIndex: 0,
            explanation: 'Los errores de límite "off-by-one" (desviados por uno) son los más habituales en bucles y condiciones de frontera.',
            kLevel: 'K2',
          }
        ]
      },
      {
        id: 'unit-4-lesson-3',
        unitId: 'unit-4',
        title: 'Tablas de Decisión',
        subtitle: 'Lógica combinatoria de negocio sin cabos sueltos',
        icon: 'grid',
        xpReward: 35,
        gemReward: 18,
        questions: [
          {
            id: 'u4-l3-q1',
            type: 'multiple-choice',
            prompt: 'Si una regla de negocio tiene 3 condiciones booleanas independientes (Verdadero o Falso), ¿cuántas columnas/reglas tiene una tabla de decisión completa?',
            options: [
              '8 reglas (2 elevado a la 3 = 8)',
              '6 reglas (3 por 2 = 6)',
              '3 reglas',
              '16 reglas'
            ],
            correctIndex: 0,
            explanation: 'Para N condiciones booleanas binarias, el número total de combinaciones posibles es 2^N. Con 3 condiciones: 2^3 = 8 columnas.',
            kLevel: 'K3',
          },
          {
            id: 'u4-l3-q2',
            type: 'matching-pairs',
            prompt: 'Empareja los componentes de una Tabla de Decisión:',
            pairs: [
              { id: 'u4-td1', left: 'Condiciones', right: 'Entradas o estados booleanos (V / F)' },
              { id: 'u4-td2', left: 'Acciones', right: 'Resultados o comportamientos esperados (X / -)' },
              { id: 'u4-td3', left: 'Regla (Columna)', right: 'Combinación particular de condiciones y acciones' }
            ],
            explanation: 'Cada columna de la tabla representa un caso de prueba concreto ejecutable.',
            kLevel: 'K2',
          }
        ]
      },
      {
        id: 'unit-4-lesson-4',
        unitId: 'unit-4',
        title: 'Pruebas de Transición de Estados',
        subtitle: 'Modelando sistemas con memoria y eventos',
        icon: 'git-network',
        xpReward: 35,
        gemReward: 18,
        questions: [
          {
            id: 'u4-l4-q1',
            type: 'multiple-choice',
            prompt: '¿En qué se diferencian las pruebas de transición de estados de las particiones de equivalencia?',
            options: [
              'En transición de estados, la respuesta del sistema ante la misma entrada depende del estado actual en que se encuentre',
              'Solo se pueden aplicar a pantallas de inicio de sesión',
              'No permiten diseñar casos de prueba negativos',
              'Requieren conocer el código fuente en lenguaje C'
            ],
            correctIndex: 0,
            explanation: 'En sistemas con estados (como un carrito de compras o un cajero ATM), presionar "Confirmar pago" da un resultado si el carrito tiene ítems y otro si está vacío.',
            kLevel: 'K2',
          },
          {
            id: 'u4-l4-q2',
            type: 'matching-pairs',
            prompt: 'Empareja los conceptos del modelo de estados:',
            pairs: [
              { id: 'u4-st1', left: 'Estado', right: 'Condición en la que el sistema espera eventos' },
              { id: 'u4-st2', left: 'Evento', right: 'Acontecimiento que dispara una transición' },
              { id: 'u4-st3', left: 'Transición', right: 'Cambio de estado origen a estado destino' },
              { id: 'u4-st4', left: 'Acción', right: 'Salida o respuesta producida por la transición' }
            ],
            explanation: 'Las transiciones válidas e inválidas definen la suite de pruebas del diagrama de estados.',
            kLevel: 'K3',
          }
        ]
      },
      {
        id: 'unit-4-lesson-5',
        unitId: 'unit-4',
        title: 'Pruebas de Casos de Uso y Caja Blanca',
        subtitle: 'Flujos de usuario y cobertura estructural interna',
        icon: 'code-slash',
        xpReward: 40,
        gemReward: 20,
        questions: [
          {
            id: 'u4-l5-q1',
            type: 'multiple-choice',
            prompt: 'En las Pruebas basadas en Casos de Uso, ¿qué se prueba además del flujo principal o camino feliz (happy path)?',
            options: [
              'Los flujos alternativos, flujos de excepción y precondiciones/postcondiciones',
              'Únicamente las variables globales del servidor',
              'La velocidad de escritura del usuario en el teclado',
              'El precio del monitor de la computadora'
            ],
            correctIndex: 0,
            explanation: 'Los casos de uso modelan las interacciones con actores, abarcando el flujo básico, flujos alternativos de negocio y manejo de excepciones.',
            kLevel: 'K2',
          },
          {
            id: 'u4-l5-q2',
            type: 'matching-pairs',
            prompt: 'Diferencia las dos principales métricas de Caja Blanca:',
            pairs: [
              { id: 'u4-cb1', left: 'Cobertura de Sentencias', right: 'Porcentaje de líneas ejecutables recorridas' },
              { id: 'u4-cb2', left: 'Cobertura de Decisiones', right: 'Porcentaje de ramas (V / F) ejecutadas' }
            ],
            explanation: '100% de cobertura de decisiones SIEMPRE garantiza 100% de cobertura de sentencias, pero no al revés.',
            kLevel: 'K2',
          }
        ]
      },
      {
        id: 'unit-4-lesson-6',
        unitId: 'unit-4',
        title: 'Cobertura de Decisiones vs Sentencias',
        subtitle: 'La regla de oro de la certificación ISTQB',
        icon: 'git-commit',
        xpReward: 40,
        gemReward: 20,
        questions: [
          {
            id: 'u4-l6-q1',
            type: 'multiple-choice',
            prompt: 'Un código tiene: IF (total > 100) THEN imprimir_descuento(). ¿Cuántos casos de prueba se necesitan para lograr 100% Cobertura de Decisiones?',
            options: [
              '2 casos de prueba: uno donde total > 100 (Verdadero) y otro donde total <= 100 (Falso)',
              '1 caso de prueba con total = 101',
              '4 casos de prueba',
              '100 casos de prueba'
            ],
            correctIndex: 0,
            explanation: 'Una decisión binaria (IF) tiene 2 ramas: Verdadera y Falsa. Se debe recorrer ambas para alcanzar el 100% de cobertura de decisiones.',
            kLevel: 'K3',
          },
          {
            id: 'u4-l6-q2',
            type: 'true-false',
            prompt: '¿Alcanzar 100% de Cobertura de Sentencias garantiza que se recorrieron todas las decisiones del código?',
            options: [
              'Falso: Se puede ejecutar la sentencia del IF sin haber probado la rama Falsa cuando no hay bloque ELSE.',
              'Verdadero: Con ejecutar todas las líneas de texto ya se cubren todas las ramas posibles.'
            ],
            correctIndex: 0,
            explanation: '¡Falso! La cobertura de sentencias es más débil que la cobertura de decisiones.',
            kLevel: 'K2',
          }
        ]
      },
      {
        id: 'unit-4-lesson-7',
        unitId: 'unit-4',
        title: 'Técnicas Basadas en la Experiencia',
        subtitle: 'Adivinación de errores, pruebas exploratorias y checklists',
        icon: 'compass',
        xpReward: 35,
        gemReward: 18,
        questions: [
          {
            id: 'u4-l7-q1',
            type: 'multiple-choice',
            prompt: '¿Qué es la técnica de Adivinación de Errores (Error Guessing)?',
            options: [
              'Anticipar fallos comunes basándose en el conocimiento previo, errores pasados del equipo y patrones de bugs habituales',
              'Elegir números al azar con un generador cuántico',
              'Preguntar al cliente qué bugs le gustaría encontrar',
              'Adivinar la contraseña del administrador del servidor'
            ],
            correctIndex: 0,
            explanation: 'Error Guessing utiliza la intuición y experiencia acumulada del tester para diseñar pruebas dirigidas a puntos débiles conocidos.',
            kLevel: 'K2',
          },
          {
            id: 'u4-l7-q2',
            type: 'matching-pairs',
            prompt: 'Empareja los elementos de una sesión de Pruebas Exploratorias:',
            pairs: [
              { id: 'u4-ex1', left: 'Carta de Prueba (Charter)', right: 'Define el objetivo y alcance de la sesión' },
              { id: 'u4-ex2', left: 'Timeboxing', right: 'Duración fija de la sesión (ej. 60 a 90 minutos)' },
              { id: 'u4-ex3', left: 'Debriefing', right: 'Reunión rápida para compartir hallazgos con el líder' }
            ],
            explanation: 'En pruebas exploratorias estructuradas (Session-Based Testing), el aprendizaje, diseño y ejecución ocurren al mismo tiempo guiados por una carta.',
            kLevel: 'K2',
          }
        ]
      }
    ]
  },

  // ==========================================
  // UNIDAD 5: GESTIÓN DE LAS PRUEBAS
  // ==========================================
  {
    id: 'unit-5',
    number: 5,
    title: 'Gestión de Pruebas y Riesgos',
    description: 'Estrategias de prueba, estimación (Planning Poker), criterios de entrada/salida (DoD), gestión de riesgos de producto vs proyecto y reportes profesionales de defectos.',
    color: '#FF4B4B',
    darkColor: '#EA2B2B',
    lessons: [
      {
        id: 'unit-5-lesson-1',
        unitId: 'unit-5',
        title: 'Planificación y Estrategias de Prueba',
        subtitle: 'Estrategias analíticas, basadas en modelos y reactivas',
        icon: 'clipboard',
        xpReward: 30,
        gemReward: 15,
        questions: [
          {
            id: 'u5-l1-q1',
            type: 'multiple-choice',
            prompt: '¿Cuál de las siguientes es una Estrategia de Prueba Analítica?',
            options: [
              'Pruebas basadas en el riesgo: priorizar las pruebas según el análisis de probabilidad e impacto',
              'Seguir al pie de la letra un manual de usuario de 1995',
              'Probar únicamente los botones de color azul',
              'Esperar a que los usuarios en producción reporten incidentes'
            ],
            correctIndex: 0,
            explanation: 'Las estrategias analíticas se basan en el análisis sistemático de factores como el riesgo o los requisitos.',
            kLevel: 'K2',
          },
          {
            id: 'u5-l1-q2',
            type: 'matching-pairs',
            prompt: 'Empareja la estrategia de prueba con su enfoque:',
            pairs: [
              { id: 'u5-st1', left: 'Basada en el Riesgo', right: 'Prioriza módulos críticos según probabilidad e impacto' },
              { id: 'u5-st2', left: 'Basada en Modelos', right: 'Diseña pruebas a partir de diagramas de estado o flujos' },
              { id: 'u5-st3', left: 'Consultiva', right: 'Se guía por la opinión de expertos de dominio del negocio' },
              { id: 'u5-st4', left: 'Reactiva', right: 'Pruebas exploratorias que reaccionan al software en vivo' }
            ],
            explanation: 'ISTQB clasifica estrategias: analítica, basada en modelos, metódica, conforme a estándares, consultiva y reactiva.',
            kLevel: 'K2',
          }
        ]
      },
      {
        id: 'unit-5-lesson-2',
        unitId: 'unit-5',
        title: 'Criterios de Entrada y Criterios de Salida',
        subtitle: 'Definition of Ready (DoR) y Definition of Done (DoD)',
        icon: 'checkmark-done-circle',
        xpReward: 30,
        gemReward: 15,
        questions: [
          {
            id: 'u5-l2-q1',
            type: 'multiple-choice',
            prompt: '¿Cuál de los siguientes es un ejemplo de CRITERIO DE ENTRADA (Entry Criteria)?',
            options: [
              'El entorno de pruebas de staging está desplegado y los datos de prueba están listos',
              'El 100% de las pruebas automatizadas se ejecutaron con éxito',
              'El informe final de pruebas fue firmado por el cliente',
              'La aplicación ya está disponible en Google Play Store'
            ],
            correctIndex: 0,
            explanation: 'Los criterios de entrada definen las condiciones necesarias antes de poder iniciar una actividad de prueba.',
            kLevel: 'K2',
          },
          {
            id: 'u5-l2-q2',
            type: 'matching-pairs',
            prompt: 'Diferencia Entrada vs Salida:',
            pairs: [
              { id: 'u5-cr1', left: 'Criterio de Entrada (DoR)', right: 'Requisitos claros y compilación disponible en staging' },
              { id: 'u5-cr2', left: 'Criterio de Salida (DoD)', right: 'Cobertura > 90% y cero defectos bloqueantes abiertos' }
            ],
            explanation: 'Los criterios de salida previenen pasar a producción con riesgos inaceptables.',
            kLevel: 'K2',
          }
        ]
      },
      {
        id: 'unit-5-lesson-3',
        unitId: 'unit-5',
        title: 'Riesgos de Producto vs Riesgos de Proyecto',
        subtitle: 'Calidad del software frente a gestión del proyecto',
        icon: 'warning',
        xpReward: 35,
        gemReward: 18,
        questions: [
          {
            id: 'u5-l3-q1',
            type: 'multiple-choice',
            prompt: '¿Cuál de los siguientes es un RIESGO DE PRODUCTO?',
            options: [
              'El cálculo de intereses de la hipoteca redondea los centavos de forma incorrecta',
              'El arquitecto principal del proyecto renuncia durante el sprint',
              'El proveedor de servidores retrasa la entrega 2 semanas',
              'El presupuesto asignado para licencias se redujo un 30%'
            ],
            correctIndex: 0,
            explanation: 'El Riesgo de Producto atañe a las características de calidad del software en sí. Los problemas de personal, presupuesto o plazos son Riesgos de Proyecto.',
            kLevel: 'K2',
          },
          {
            id: 'u5-l3-q2',
            type: 'matching-pairs',
            prompt: 'Clasifica según el tipo de riesgo:',
            pairs: [
              { id: 'u5-rk1', left: 'Vulnerabilidad de inyección SQL en login', right: 'Riesgo de Producto (Seguridad)' },
              { id: 'u5-rk2', left: 'Falta de capacitación del equipo en la herramienta', right: 'Riesgo de Proyecto (Habilidades)' },
              { id: 'u5-rk3', left: 'Tiempo de respuesta supera 10 segundos', right: 'Riesgo de Producto (Rendimiento)' },
              { id: 'u5-rk4', left: 'Disputas contractuales con el proveedor', right: 'Riesgo de Proyecto (Gestión)' }
            ],
            explanation: 'Identificar riesgos permite priorizar dónde enfocar el esfuerzo de testing.',
            kLevel: 'K2',
          }
        ]
      },
      {
        id: 'unit-5-lesson-4',
        unitId: 'unit-5',
        title: 'Pruebas Basadas en el Riesgo',
        subtitle: 'Cálculo del nivel de riesgo: Probabilidad x Impacto',
        icon: 'analytics',
        xpReward: 35,
        gemReward: 18,
        questions: [
          {
            id: 'u5-l4-q1',
            type: 'multiple-choice',
            prompt: 'En el análisis de riesgos de prueba, ¿cómo se cuantifica el Nivel de Riesgo de un componente?',
            options: [
              'Nivel de Riesgo = Probabilidad de ocurrencia × Impacto del daño',
              'Nivel de Riesgo = Líneas de código ÷ Número de testers',
              'Nivel de Riesgo = Cantidad de pantallas del sistema',
              'Nivel de Riesgo = Costo de la licencia de software'
            ],
            correctIndex: 0,
            explanation: 'El riesgo es una combinación de cuán probable es que falle el componente y cuán grave sería el impacto si falla en producción.',
            kLevel: 'K2',
          },
          {
            id: 'u5-l4-q2',
            type: 'word-bank',
            prompt: 'Completa la regla de oro de la priorización:',
            preText: 'Las pruebas más rigurosas deben aplicarse primero a los módulos con',
            correctSequence: ['mayor', 'probabilidad', 'e', 'impacto', 'de', 'fallo'],
            bankOptions: ['mayor', 'menor', 'probabilidad', 'e', 'impacto', 'de', 'fallo', 'pantallas'],
            explanation: 'En Risk-Based Testing, los recursos limitados se concentran donde el fallo causaría mayor catástrofe.',
            kLevel: 'K2',
          }
        ]
      },
      {
        id: 'unit-5-lesson-5',
        unitId: 'unit-5',
        title: 'Gestión y Reporte de Defectos',
        subtitle: 'Severidad vs Prioridad e información imprescindible',
        icon: 'bug',
        xpReward: 35,
        gemReward: 18,
        questions: [
          {
            id: 'u5-l5-q1',
            type: 'multiple-choice',
            prompt: 'El logotipo en la portada de la app tiene un error tipográfico visible para millones de clientes, pero el sistema opera con normalidad. ¿Cuál es la clasificación habitual?',
            options: [
              'Baja Severidad técnica (no bloquea funciones) y Alta Prioridad de negocio (impacto de marca)',
              'Severidad Crítica que apaga los servidores',
              'Baja Prioridad porque no hay pérdidas de base de datos',
              'No se reporta como defecto'
            ],
            correctIndex: 0,
            explanation: 'Severidad = impacto técnico sobre el sistema. Prioridad = urgencia de negocio para que sea resuelto.',
            kLevel: 'K2',
          },
          {
            id: 'u5-l5-q2',
            type: 'matching-pairs',
            prompt: 'Empareja los estados típicos del ciclo de vida del defecto:',
            pairs: [
              { id: 'u5-df1', left: 'Nuevo (New)', right: 'Reportado por el tester pendiente de asignación' },
              { id: 'u5-df2', left: 'Abierto / En Progreso', right: 'Desarrollador investiga y corrige el código' },
              { id: 'u5-df3', left: 'Resuelto (Fixed)', right: 'Listo para que el tester realice retest' },
              { id: 'u5-df4', left: 'Cerrado (Closed)', right: 'Tester confirmó que el fallo ya no ocurre' }
            ],
            explanation: 'Un defecto nunca debe cerrarse sin la verificación formal del tester mediante una prueba de confirmación.',
            kLevel: 'K2',
          }
        ]
      },
      {
        id: 'unit-5-lesson-6',
        unitId: 'unit-5',
        title: 'Métricas de Calidad y Cierre de Pruebas',
        subtitle: 'Medir para mejorar: Densidad de defectos e informe final',
        icon: 'pie-chart',
        xpReward: 30,
        gemReward: 15,
        questions: [
          {
            id: 'u5-l6-q1',
            type: 'multiple-choice',
            prompt: '¿Qué información clave consolida el Informe de Cierre de Pruebas (Test Summary Report)?',
            options: [
              'Resumen de pruebas ejecutadas, defectos encontrados/resueltos, riesgos residuales y lecciones aprendidas',
              'La nómina y salarios de los empleados de la empresa',
              'El código fuente completo de la aplicación en formato PDF',
              'El registro de asistencia horaria del equipo'
            ],
            correctIndex: 0,
            explanation: 'El informe de cierre resume las métricas logradas contra los criterios de salida para que los directores decidan el pase a producción con confianza.',
            kLevel: 'K2',
          },
          {
            id: 'u5-l6-q2',
            type: 'matching-pairs',
            prompt: 'Empareja cada métrica con su utilidad:',
            pairs: [
              { id: 'u5-mt1', left: 'Tasa de Aprobación de Pruebas', right: 'Porcentaje de casos ejecutados con resultado Pass' },
              { id: 'u5-mt2', left: 'Densidad de Defectos', right: 'Número de bugs encontrados por cada 1,000 líneas o FP' },
              { id: 'u5-mt3', left: 'Defectos Residuales', right: 'Bugs conocidos aceptados sin resolver para el release' }
            ],
            explanation: 'Las métricas objetivas guían la toma de decisiones informada.',
            kLevel: 'K2',
          }
        ]
      }
    ]
  },

  // ==========================================
  // UNIDAD 6: HERRAMIENTAS Y AUTOMATIZACIÓN
  // ==========================================
  {
    id: 'unit-6',
    number: 6,
    title: 'Herramientas de Prueba y Automatización',
    subtitle: 'Clasificación de herramientas, beneficios y riesgos de la automatización.',
    color: '#20BF6B',
    darkColor: '#0FB9B1',
    lessons: [
      {
        id: 'unit-6-lesson-1',
        unitId: 'unit-6',
        title: 'Clasificación de Herramientas de QA',
        subtitle: 'Herramientas para gestión, pruebas estáticas, ejecución y rendimiento',
        icon: 'hammer',
        xpReward: 30,
        gemReward: 15,
        questions: [
          {
            id: 'u6-l1-q1',
            type: 'multiple-choice',
            prompt: '¿A qué categoría pertenece una herramienta como Selenium, Playwright o Cypress?',
            options: [
              'Herramientas de Ejecución de Pruebas (Test Execution Tools)',
              'Herramientas de Análisis Estático de Requisitos',
              'Herramientas de Gestión de Presupuesto',
              'Herramientas de Monitorización de Servidores Físicos'
            ],
            correctIndex: 0,
            explanation: 'Son herramientas de automatización de ejecución que simulan la interacción del usuario y validan resultados esperados.',
            kLevel: 'K1',
          },
          {
            id: 'u6-l1-q2',
            type: 'matching-pairs',
            prompt: 'Empareja cada tipo de herramienta con su propósito:',
            pairs: [
              { id: 'u6-tl1', left: 'Gestión de Pruebas (Jira / Xray)', right: 'Trazabilidad de requisitos, casos y métricas' },
              { id: 'u6-tl2', left: 'Pruebas de Rendimiento (JMeter)', right: 'Simular miles de usuarios concurrentes' },
              { id: 'u6-tl3', left: 'Análisis Estático (SonarQube)', right: 'Evaluar código sin ejecutarlo para reglas de estilo' },
              { id: 'u6-tl4', left: 'Generación de Datos de Prueba', right: 'Crear datos masivos realistas o anonimizados' }
            ],
            explanation: 'Conocer las herramientas permite elegir el soporte tecnológico adecuado para cada fase.',
            kLevel: 'K2',
          }
        ]
      },
      {
        id: 'unit-6-lesson-2',
        unitId: 'unit-6',
        title: 'Automatización: Beneficios y Riesgos',
        subtitle: 'Claves para el éxito y trampas habituales',
        icon: 'rocket',
        xpReward: 30,
        gemReward: 15,
        questions: [
          {
            id: 'u6-l2-q1',
            type: 'multiple-choice',
            prompt: '¿Cuál es un RIESGO crítico comúnmente subestimado al adoptar la automatización de pruebas?',
            options: [
              'Tener expectativas poco realistas y subestimar el esfuerzo y costo continuo de mantenimiento de scripts',
              'Que las pruebas se ejecuten demasiado rápido',
              'Que los desarrolladores se queden sin trabajo',
              'Que la herramienta no permita reportar bugs'
            ],
            correctIndex: 0,
            explanation: 'La automatización requiere mantenimiento continuo ante cambios de interfaz. Pensar que "se automatiza una vez y no requiere mantenimiento" es un error clásico.',
            kLevel: 'K1',
          },
          {
            id: 'u6-l2-q2',
            type: 'matching-pairs',
            prompt: 'Diferencia Beneficios vs Riesgos de la automatización:',
            pairs: [
              { id: 'u6-ar1', left: 'Beneficio Principal', right: 'Rapidez y consistencia al re-ejecutar suites de regresión' },
              { id: 'u6-ar2', left: 'Riesgo Principal', right: 'Scripts frágiles que fallan ante cualquier cambio estético' },
              { id: 'u6-ar3', left: 'Prueba Piloto', right: 'Evaluar la herramienta en un proyecto pequeño antes de desplegar' }
            ],
            explanation: 'El ISTQB recomienda siempre realizar un proyecto piloto antes de comprar e implementar cualquier herramienta de prueba.',
            kLevel: 'K2',
          }
        ]
      }
    ]
  },

  // ==========================================
  // UNIDAD 7: ENFOQUES ÁGILES Y DEVOPS (CTFL v4.0)
  // ==========================================
  {
    id: 'unit-7',
    number: 7,
    title: 'Pruebas en Enfoques Ágiles y DevOps',
    subtitle: 'Novedad de ISTQB CTFL v4.0: Pruebas en Scrum, Shift-Left, Pirámide de Cohn y BDD con Gherkin.',
    color: '#0984E3',
    darkColor: '#0652DD',
    lessons: [
      {
        id: 'unit-7-lesson-1',
        unitId: 'unit-7',
        title: 'El Enfoque de Todo el Equipo (Whole-Team)',
        subtitle: 'La calidad es responsabilidad de todos',
        icon: 'people-circle',
        xpReward: 35,
        gemReward: 20,
        questions: [
          {
            id: 'u7-l1-q1',
            type: 'multiple-choice',
            prompt: '¿Qué significa el "Enfoque de Todo el Equipo" (Whole-Team Approach) en pruebas ágiles según CTFL v4.0?',
            options: [
              'La calidad y las pruebas son responsabilidad compartida de todo el equipo multidisciplinar (devs, testers y PO)',
              'Solo los testers tienen permitido hablar de calidad en las reuniones',
              'Los desarrolladores no necesitan escribir pruebas unitarias',
              'El cliente debe probar el sistema solo los fines de semana'
            ],
            correctIndex: 0,
            explanation: 'En Agile y DevOps, la calidad no es una tarea aislada del tester al final del sprint; desarrolladores, testers y analistas colaboran juntos desde el día uno.',
            kLevel: 'K2',
          },
          {
            id: 'u7-l1-q2',
            type: 'matching-pairs',
            prompt: 'Conecta las prácticas ágiles con su rol en calidad:',
            pairs: [
              { id: 'u7-ag1', left: 'Criterios de Aceptación', right: 'Condiciones que debe cumplir una historia de usuario' },
              { id: 'u7-ag2', left: 'Refinamiento (Grooming)', right: 'Testers clarifican requisitos antes de estimar' },
              { id: 'u7-ag3', left: 'Integración Continua (CI)', right: 'Compilación y pruebas automáticas en cada commit' }
            ],
            explanation: 'Participar activamente en el refinamiento de historias de usuario aplica el principio de pruebas tempranas (Shift-Left).',
            kLevel: 'K2',
          }
        ]
      },
      {
        id: 'unit-7-lesson-2',
        unitId: 'unit-7',
        title: 'La Pirámide de Pruebas de Cohn',
        subtitle: 'Estructurar la automatización eficiente y evitar el cono de helado',
        icon: 'triangle',
        xpReward: 35,
        gemReward: 20,
        questions: [
          {
            id: 'u7-l2-q1',
            type: 'multiple-choice',
            prompt: 'En la clásica Pirámide de Pruebas de Mike Cohn, ¿qué nivel debe tener la MAYOR cantidad de pruebas automatizadas en la base?',
            options: [
              'Pruebas Unitarias / Componente (rápidas, económicas y estables)',
              'Pruebas de interfaz gráfica (UI end-to-end)',
              'Pruebas manuales exploratorias',
              'Pruebas de humo en producción'
            ],
            correctIndex: 0,
            explanation: 'La base de la pirámide son las pruebas unitarias: son las más rápidas de ejecutar, más económicas de crear y más estables ante cambios.',
            kLevel: 'K2',
          },
          {
            id: 'u7-l2-q2',
            type: 'matching-pairs',
            prompt: 'Empareja los niveles de la pirámide de pruebas:',
            pairs: [
              { id: 'u7-pm1', left: 'Base (Mayor volumen)', right: 'Pruebas Unitarias aisladas' },
              { id: 'u7-pm2', left: 'Medio (Volumen moderado)', right: 'Pruebas de Integración y Servicios / API' },
              { id: 'u7-pm3', left: 'Cúspide (Menor volumen)', right: 'Pruebas End-to-End de UI / Navegador' }
            ],
            explanation: 'Tener muchas pruebas de UI y pocas unitarias genera el antipatrón del "Cono de Helado", que es lento y frágil.',
            kLevel: 'K2',
          }
        ]
      },
      {
        id: 'unit-7-lesson-3',
        unitId: 'unit-7',
        title: 'BDD y Sintaxis Gherkin',
        subtitle: 'Dado, Cuando, Entonces: Especificación mediante ejemplos',
        icon: 'chatbubbles',
        xpReward: 35,
        gemReward: 20,
        questions: [
          {
            id: 'u7-l3-q1',
            type: 'multiple-choice',
            prompt: 'En el Desarrollo Guiado por Comportamiento (BDD) y sintaxis Gherkin, ¿qué representa la cláusula "DADO QUE" (Given)?',
            options: [
              'El contexto o precondición inicial del sistema antes de realizar la acción',
              'La acción que realiza el usuario',
              'El resultado final observable',
              'El nombre del desarrollador que escribió el código'
            ],
            correctIndex: 0,
            explanation: 'Gherkin sigue el patrón: GIVEN (precondición) -> WHEN (acción del usuario) -> THEN (resultado esperado comprobable).',
            kLevel: 'K2',
          },
          {
            id: 'u7-l3-q2',
            type: 'word-bank',
            prompt: 'Ordena la estructura canónica de un escenario BDD:',
            preText: 'Un escenario de prueba BDD se estructura con:',
            correctSequence: ['Dado', 'Cuando', 'Entonces'],
            bankOptions: ['Dado', 'Cuando', 'Entonces', 'Por qué', 'Quién'],
            explanation: 'Dado (precondición), Cuando (evento disparador) y Entonces (resultado esperado).',
            kLevel: 'K1',
          }
        ]
      },
      {
        id: 'unit-7-lesson-4',
        unitId: 'unit-7',
        title: 'DevOps y Tuberías CI/CD',
        subtitle: 'Pruebas continuas en el ciclo de entrega moderna',
        icon: 'infinite',
        xpReward: 40,
        gemReward: 25,
        questions: [
          {
            id: 'u7-l4-q1',
            type: 'multiple-choice',
            prompt: '¿Cuál es el beneficio de ejecutar pruebas automáticas en cada commit dentro del pipeline de CI/CD?',
            options: [
              'Obtener retroalimentación inmediata (Fast Feedback) para detectar fallos en minutos tras ser introducidos',
              'Asegurar que el tester no tenga que asistir a las reuniones',
              'Garantizar que no se requieran servidores en la nube',
              'Duplicar el salario de todo el equipo de desarrollo'
            ],
            correctIndex: 0,
            explanation: 'El fast feedback continuo permite corregir errores al instante mientras el desarrollador aún tiene el contexto fresco en la cabeza.',
            kLevel: 'K2',
          },
          {
            id: 'u7-l4-q2',
            type: 'matching-pairs',
            prompt: 'Empareja los conceptos de automatización DevOps:',
            pairs: [
              { id: 'u7-ci1', left: 'Integración Continua (CI)', right: 'Compilar y ejecutar pruebas unitarias con cada cambio' },
              { id: 'u7-ci2', left: 'Entrega Continua (CD)', right: 'Desplegar automáticamente en entornos de prueba o staging' },
              { id: 'u7-ci3', left: 'Test Flakiness', right: 'Pruebas inestables que a veces fallan sin motivo real' }
            ],
            explanation: 'Las pruebas no deterministas (flaky tests) deben corregirse rápidamente para no erosionar la confianza del equipo en la suite de CI.',
            kLevel: 'K2',
          }
        ]
      }
    ]
  }
];
