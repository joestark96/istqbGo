import { MultipleChoiceQuestion } from '../types/istqb';

export const OFFICIAL_EXAM_QUESTIONS: (MultipleChoiceQuestion & { chapter: string })[] = [
  // --- CAPÍTULO 1: Fundamentos de Pruebas (8 preguntas) ---
  {
    id: 'exam-1',
    chapter: 'Capítulo 1: Fundamentos',
    type: 'multiple-choice',
    prompt: '¿Cuál de las siguientes afirmaciones describe con mayor precisión la diferencia entre pruebas y depuración (debugging)?',
    options: [
      'Las pruebas muestran fallos causados por defectos; la depuración localiza los defectos, los analiza y los elimina del código.',
      'Las pruebas las realizan los desarrolladores; la depuración la realizan los analistas de negocio y los testers.',
      'Las pruebas corrigen las causas raíz de los errores humanos; la depuración solo documenta los incidentes reportados.',
      'Las pruebas y la depuración son actividades idénticas según el glosario oficial del ISTQB.'
    ],
    correctIndex: 0,
    explanation: 'El testing dinámico ejecuta el software para provocar y detectar fallos. El debugging es una actividad de desarrollo que encuentra la causa raíz del fallo (el defecto en el código) y lo corrige.',
    kLevel: 'K2',
  },
  {
    id: 'exam-2',
    chapter: 'Capítulo 1: Fundamentos',
    type: 'multiple-choice',
    prompt: 'Un programador malinterpreta un requerimiento y escribe código incorrecto. Como consecuencia, un cálculo en la factura arroja un monto equivocado. En terminología ISTQB, ¿cómo se clasifican estos sucesos?',
    options: [
      'La equivocación del programador es un Error; el código incorrecto es un Defecto; el monto equivocado en la factura es un Fallo.',
      'La equivocación del programador es un Fallo; el código incorrecto es un Error; el monto equivocado es un Defecto.',
      'La equivocación del programador es un Incidente; el código incorrecto es un Fallo; el monto equivocado es un Error.',
      'Todo el suceso se clasifica como una Anomalía de Nivel 1.'
    ],
    correctIndex: 0,
    explanation: 'Cadena de causalidad ISTQB: Una persona comete un ERROR (equivocación), lo cual introduce un DEFECTO (falta o bug) en el software, el cual al ejecutarse causa un FALLO (desviación observable).',
    kLevel: 'K2',
  },
  {
    id: 'exam-3',
    chapter: 'Capítulo 1: Fundamentos',
    type: 'multiple-choice',
    prompt: '¿Cuál de los siguientes principios de prueba explica por qué no es aconsejable ejecutar indefinidamente el mismo conjunto idéntico de pruebas de regresión sin actualizarlo?',
    options: [
      'La paradoja del pesticida.',
      'La falacia de ausencia de errores.',
      'El agrupamiento de defectos.',
      'Las pruebas exhaustivas son imposibles.'
    ],
    correctIndex: 0,
    explanation: 'Principio de la Paradoja del Pesticida: si las mismas pruebas se repiten una y otra vez, eventualmente el mismo conjunto de pruebas ya no encontrará nuevos defectos. Es vital revisarlas y añadir casos nuevos.',
    kLevel: 'K2',
  },
  {
    id: 'exam-4',
    chapter: 'Capítulo 1: Fundamentos',
    type: 'multiple-choice',
    prompt: '¿Qué principio de prueba establece que un sistema que pasa el 100% de las pruebas técnicas pero no cumple con las expectativas y necesidades del negocio o usuario sigue considerándose un fracaso?',
    options: [
      'Falacia de ausencia de errores.',
      'Las pruebas dependen del contexto.',
      'Pruebas tempranas (Shift-Left).',
      'Agrupamiento de defectos.'
    ],
    correctIndex: 0,
    explanation: 'Principio de la Falacia de Ausencia de Errores: verificar que no hay defectos en los requisitos técnicos implementados no garantiza el éxito del sistema si este no es usable o no satisface las verdaderas necesidades del cliente.',
    kLevel: 'K2',
  },
  {
    id: 'exam-5',
    chapter: 'Capítulo 1: Fundamentos',
    type: 'multiple-choice',
    prompt: '¿Por qué se afirma en el ISTQB que las pruebas exhaustivas son imposibles?',
    options: [
      'Porque probar todas las combinaciones posibles de datos de entrada y precondiciones es inviable en tiempo y costo, salvo en casos triviales.',
      'Porque las herramientas de prueba automatizadas no tienen suficiente memoria RAM.',
      'Porque los testers no tienen acceso al código fuente del sistema.',
      'Porque la dirección del proyecto nunca aprueba presupuestos para pruebas.'
    ],
    correctIndex: 0,
    explanation: 'Excepto en casos extremadamente simples, probar todas las combinaciones de entradas, estados y caminos es infinito. Se debe usar análisis de riesgos y técnicas sistemáticas.',
    kLevel: 'K2',
  },
  {
    id: 'exam-6',
    chapter: 'Capítulo 1: Fundamentos',
    type: 'multiple-choice',
    prompt: '¿Cuál de las siguientes actividades forma parte del proceso fundamental de prueba del ISTQB?',
    options: [
      'Análisis de la prueba, Diseño de la prueba, Implementación y Ejecución.',
      'Compilación del código, Despliegue en producción y Facturación.',
      'Depuración de la memoria y reescritura de microservicios.',
      'Gestión de nóminas del equipo de desarrollo.'
    ],
    correctIndex: 0,
    explanation: 'Las actividades del proceso de prueba son: Planificación, Monitoreo y control, Análisis, Diseño, Implementación, Ejecución y Finalización.',
    kLevel: 'K1',
  },
  {
    id: 'exam-7',
    chapter: 'Capítulo 1: Fundamentos',
    type: 'multiple-choice',
    prompt: '¿Qué ventaja aporta la independencia en las pruebas de software?',
    options: [
      'Los testers independientes suelen descubrir tipos de defectos diferentes y tienen menor sesgo cognitivo que los autores del código.',
      'Permite eliminar la necesidad de realizar pruebas unitarias por parte de los desarrolladores.',
      'Garantiza que el software nunca tendrá ningún defecto en producción.',
      'Asegura que el proyecto se entregue a la mitad del costo estipulado.'
    ],
    correctIndex: 0,
    explanation: 'La independencia de las pruebas ayuda a identificar defectos que los desarrolladores pasan por alto debido al sesgo de confirmación hacia su propia creación.',
    kLevel: 'K2',
  },
  {
    id: 'exam-8',
    chapter: 'Capítulo 1: Fundamentos',
    type: 'multiple-choice',
    prompt: '¿Qué principio de prueba fundamenta el enfoque "Shift-Left" en proyectos ágiles?',
    options: [
      'Pruebas tempranas: encontrar y corregir defectos en etapas iniciales reduce drásticamente el costo y tiempo de corrección.',
      'Las pruebas muestran la presencia de defectos pero no su ausencia.',
      'La paradoja del pesticida.',
      'Agrupamiento de defectos en módulos críticos.'
    ],
    correctIndex: 0,
    explanation: 'Las pruebas tempranas (Shift-Left) ahorran tiempo y dinero al resolver ambigüedades en requisitos y diseños antes de que se escriba el código.',
    kLevel: 'K2',
  },

  // --- CAPÍTULO 2: Pruebas a lo largo del SDLC (6 preguntas) ---
  {
    id: 'exam-9',
    chapter: 'Capítulo 2: SDLC',
    type: 'multiple-choice',
    prompt: '¿Cuál de las siguientes actividades corresponde principalmente al nivel de Pruebas de Integración?',
    options: [
      'Probar la comunicación y transferencia de datos a través de interfaces entre módulos, subsistemas o APIs.',
      'Probar funciones y clases individuales aisladas mediante stubs y mocks.',
      'Evaluar la usabilidad y satisfacción general del usuario final en su entorno real.',
      'Ejecutar pruebas de estrés en la infraestructura de la base de datos.'
    ],
    correctIndex: 0,
    explanation: 'Las pruebas de integración se centran en las interacciones entre componentes (integración de componentes) o entre sistemas (integración de sistemas).',
    kLevel: 'K2',
  },
  {
    id: 'exam-10',
    chapter: 'Capítulo 2: SDLC',
    type: 'multiple-choice',
    prompt: '¿Cuál es la diferencia entre Pruebas de Confirmación (Retest) y Pruebas de Regresión?',
    options: [
      'La prueba de confirmación valida que un defecto específico fue corregido; la prueba de regresión valida que los cambios no provocaron efectos secundarios adversos en áreas no modificadas.',
      'La prueba de confirmación es automatizada; la de regresión siempre es manual.',
      'La prueba de confirmación se hace en producción; la de regresión se hace solo en desarrollo.',
      'No hay diferencia, son sinónimos exactos en el glosario de ISTQB.'
    ],
    correctIndex: 0,
    explanation: 'Confirmación = verificar la corrección del defecto puntual reportado. Regresión = verificar que los cambios no rompieron partes previamente estables.',
    kLevel: 'K2',
  },
  {
    id: 'exam-11',
    chapter: 'Capítulo 2: SDLC',
    type: 'multiple-choice',
    prompt: 'En un modelo de ciclo de vida secuencial tipo Modelo V, ¿con qué fase de desarrollo se empareja típicamente el nivel de Pruebas de Aceptación?',
    options: [
      'Con el Análisis de Requisitos de Negocio / Usuario.',
      'Con el Diseño de la Arquitectura del Sistema.',
      'Con el Diseño Técnico Detallado del Módulo.',
      'Con la Codificación directa del desarrollador.'
    ],
    correctIndex: 0,
    explanation: 'En el Modelo en V, las Pruebas de Aceptación validan directamente los Requisitos de Negocio/Usuario definidos al inicio del ciclo de vida.',
    kLevel: 'K2',
  },
  {
    id: 'exam-12',
    chapter: 'Capítulo 2: SDLC',
    type: 'multiple-choice',
    prompt: '¿Cuál de las siguientes afirmaciones sobre las Pruebas de Mantenimiento es CORRECTA?',
    options: [
      'Se realizan sobre un sistema operativo existente debido a modificaciones, migraciones o retirada (decommissioning) del sistema.',
      'Solo se realizan durante el primer sprint de desarrollo.',
      'Excluyen el análisis de impacto para acelerar el despliegue.',
      'Solo evalúan el código que nunca ha sido probado antes.'
    ],
    correctIndex: 0,
    explanation: 'Las pruebas de mantenimiento se disparan por cambios, parches de seguridad, migraciones a nuevas plataformas o retiro de sistemas.',
    kLevel: 'K2',
  },
  {
    id: 'exam-13',
    chapter: 'Capítulo 2: SDLC',
    type: 'multiple-choice',
    prompt: 'Las pruebas Alpha y Beta son tipos específicos de pruebas de:',
    options: [
      'Pruebas de Aceptación.',
      'Pruebas de Componente aisladas.',
      'Pruebas Estructurales de Caja Blanca.',
      'Pruebas de Seguridad en tiempo de compilación.'
    ],
    correctIndex: 0,
    explanation: 'Tanto Alpha (en las instalaciones del desarrollador) como Beta (por clientes reales en su propio entorno) son modalidades de Pruebas de Aceptación.',
    kLevel: 'K1',
  },
  {
    id: 'exam-14',
    chapter: 'Capítulo 2: SDLC',
    type: 'multiple-choice',
    prompt: '¿Qué tipo de prueba evalúa atributos como el rendimiento, la usabilidad, la confiabilidad y la seguridad?',
    options: [
      'Pruebas No Funcionales.',
      'Pruebas Funcionales.',
      'Pruebas de Estructura de código.',
      'Pruebas de Humo (Smoke Testing).'
    ],
    correctIndex: 0,
    explanation: 'Las pruebas no funcionales evalúan las características de calidad del sistema: "cómo" se comporta bajo diferentes condiciones.',
    kLevel: 'K2',
  },

  // --- CAPÍTULO 3: Pruebas Estáticas (4 preguntas) ---
  {
    id: 'exam-15',
    chapter: 'Capítulo 3: Pruebas Estáticas',
    type: 'multiple-choice',
    prompt: '¿Cuál es el orden cronológico estándar de las fases principales de una revisión formal según ISTQB?',
    options: [
      'Planificación -> Inicio de la revisión -> Revisión individual -> Comunicación de cuestiones y análisis -> Corrección e informe.',
      'Revisión individual -> Planificación -> Corrección -> Cierre -> Inicio.',
      'Inicio -> Codificación -> Pruebas dinámicas -> Aprobación de gestión.',
      'Diseño -> Análisis -> Ejecución -> Corrección.'
    ],
    correctIndex: 0,
    explanation: 'Fases oficiales: Planificación, Inicio de la revisión, Revisión individual, Comunicación y análisis de anomalías, y Corrección e informe.',
    kLevel: 'K2',
  },
  {
    id: 'exam-16',
    chapter: 'Capítulo 3: Pruebas Estáticas',
    type: 'multiple-choice',
    prompt: 'En una sesión de Inspección formal, ¿quién es el responsable principal de dirigir la reunión y mediar para asegurar que los participantes sigan el proceso?',
    options: [
      'El Moderador / Facilitador.',
      'El Autor del documento.',
      'El Gerente de Proyecto.',
      'El Escriba (Scribe).'
    ],
    correctIndex: 0,
    explanation: 'El Moderador (Facilitador) lidera la reunión, media discusiones y es el garante de la disciplina y el cumplimiento del protocolo formal.',
    kLevel: 'K1',
  },
  {
    id: 'exam-17',
    chapter: 'Capítulo 3: Pruebas Estáticas',
    type: 'multiple-choice',
    prompt: '¿Cuál es la diferencia primordial entre las pruebas estáticas y las pruebas dinámicas?',
    options: [
      'Las pruebas estáticas examinan productos de trabajo sin ejecutar el software; las dinámicas requieren la ejecución del código.',
      'Las pruebas estáticas solo las hacen auditores externos; las dinámicas las hace el usuario.',
      'Las pruebas estáticas detectan fallos; las dinámicas detectan causas raíz directamente.',
      'No hay diferencias metodológicas entre ambas.'
    ],
    correctIndex: 0,
    explanation: 'Las pruebas estáticas (revisiones y análisis estático) se realizan sin ejecutar código, detectando defectos directamente. Las dinámicas ejecutan software para observar fallos.',
    kLevel: 'K2',
  },
  {
    id: 'exam-18',
    chapter: 'Capítulo 3: Pruebas Estáticas',
    type: 'multiple-choice',
    prompt: '¿Qué tipo de defecto es más fácil y económico de detectar mediante análisis estático que mediante pruebas dinámicas?',
    options: [
      'Variables no utilizadas, código muerto, inconsistencias de estilo y vulnerabilidades de sintaxis.',
      'Tiempos de respuesta lentos bajo una carga de 10,000 usuarios concurrentes.',
      'Errores de renderizado en pantallas de dispositivos iOS antiguos.',
      'Problemas de latencia de red entre servidores distribuidos.'
    ],
    correctIndex: 0,
    explanation: 'El análisis estático detecta variables no declaradas o sin uso, desviaciones de estándares de codificación y brechas de seguridad sintácticas de forma inmediata.',
    kLevel: 'K2',
  },

  // --- CAPÍTULO 4: Técnicas de Análisis y Diseño (11 preguntas) ---
  {
    id: 'exam-19',
    chapter: 'Capítulo 4: Técnicas',
    type: 'multiple-choice',
    prompt: 'Un campo de texto en un formulario web acepta una contraseña con longitud de 8 a 16 caracteres inclusive. Aplicando Partición de Equivalencia, ¿cuántas particiones mínimas se definen?',
    options: [
      '3 particiones (Menor a 8, Entre 8 y 16, Mayor a 16).',
      '2 particiones (Corta y Larga).',
      '9 particiones (una por cada número entre 8 y 16).',
      '1 partición (8 a 16).'
    ],
    correctIndex: 0,
    explanation: 'Se definen 3 particiones: 1 válida [8 a 16 caracteres] y 2 inválidas [< 8 caracteres y > 16 caracteres].',
    kLevel: 'K3',
  },
  {
    id: 'exam-20',
    chapter: 'Capítulo 4: Técnicas',
    type: 'multiple-choice',
    prompt: 'Para el mismo campo de 8 a 16 caracteres, aplicando Análisis de Valores Límite (BVA de 2 valores por frontera), ¿cuáles son los 4 valores de frontera exactos?',
    options: [
      '7, 8, 16 y 17 caracteres.',
      '8, 9, 15 y 16 caracteres.',
      '0, 8, 16 y 100 caracteres.',
      '6, 8, 16 y 18 caracteres.'
    ],
    correctIndex: 0,
    explanation: 'Para el límite inferior (8): 7 y 8. Para el límite superior (16): 16 y 17. Total = {7, 8, 16, 17}.',
    kLevel: 'K3',
  },
  {
    id: 'exam-21',
    chapter: 'Capítulo 4: Técnicas',
    type: 'multiple-choice',
    prompt: 'Si para una partición con rango [10..50] se utiliza BVA de 3 valores por frontera, ¿cuáles valores deben probarse en el límite inferior?',
    options: [
      '9, 10 y 11.',
      'Solo 9 y 10.',
      '8, 10 y 12.',
      '0, 10 y 50.'
    ],
    correctIndex: 0,
    explanation: 'En BVA de 3 valores se prueban: el valor límite (10), el valor inmediatamente inferior (9) y el valor inmediatamente superior (11).',
    kLevel: 'K3',
  },
  {
    id: 'exam-22',
    chapter: 'Capítulo 4: Técnicas',
    type: 'multiple-choice',
    prompt: 'Un fragmento de código tiene un flujo con una sentencia IF (condición) THEN ... (sin bloque ELSE). Si ejecutamos un caso de prueba donde la condición es VERDADERA, ¿qué cobertura se obtiene?',
    options: [
      '100% de cobertura de sentencias y 50% de cobertura de decisiones.',
      '100% de cobertura de sentencias y 100% de cobertura de decisiones.',
      '50% de cobertura de sentencias y 100% de cobertura de decisiones.',
      '0% de cobertura de sentencias y 50% de cobertura de decisiones.'
    ],
    correctIndex: 0,
    explanation: 'Al ser VERDADERA la condición, se ejecuta el cuerpo del IF (todas las sentencias ejecutadas = 100% sentencias). Pero la decisión solo cubrió la rama VERDADERA; la rama FALSA no se ejecutó, por lo que la cobertura de decisiones es 1 de 2 = 50%.',
    kLevel: 'K3',
  },
  {
    id: 'exam-23',
    chapter: 'Capítulo 4: Técnicas',
    type: 'multiple-choice',
    prompt: '¿Qué relación fundamental existe entre la Cobertura de Decisiones y la Cobertura de Sentencias?',
    options: [
      'El 100% de cobertura de decisiones garantiza el 100% de cobertura de sentencias, pero no al revés.',
      'El 100% de cobertura de sentencias garantiza el 100% de cobertura de decisiones.',
      'Ambas métricas son totalmente idénticas en cualquier estructura de control.',
      'La cobertura de sentencias es siempre más estricta que la de decisiones.'
    ],
    correctIndex: 0,
    explanation: 'Regla clave ISTQB: 100% cobertura de decisiones siempre cubre el 100% de sentencias. Pero lograr 100% de sentencias no asegura haber recorrido todas las ramas de decisión falsas.',
    kLevel: 'K2',
  },
  {
    id: 'exam-24',
    chapter: 'Capítulo 4: Técnicas',
    type: 'multiple-choice',
    prompt: '¿Para cuál de las siguientes situaciones es especialmente adecuada la técnica de Tablas de Decisión?',
    options: [
      'Sistemas con reglas de negocio complejas basadas en combinaciones de múltiples condiciones booleanas y varias acciones resultantes.',
      'Medir la tasa de fallos de hardware bajo temperaturas extremas.',
      'Diseñar interfaces gráficas de usuario para personas daltónicas.',
      'Calcular la latencia en milisegundos de un cable de fibra óptica.'
    ],
    correctIndex: 0,
    explanation: 'Las tablas de decisión son ideales para verificar combinaciones de condiciones lógicas complejas sin olvidar ninguna combinación de entradas.',
    kLevel: 'K3',
  },
  {
    id: 'exam-25',
    chapter: 'Capítulo 4: Técnicas',
    type: 'multiple-choice',
    prompt: 'En la técnica de Transición de Estados, ¿qué representa una "Transición Inválida"?',
    options: [
      'Un evento que ocurre en un estado donde dicha transición no está permitida por el modelo.',
      'Un fallo del sistema operativo que apaga la máquina.',
      'Un caso de prueba redactado con errores ortográficos.',
      'Un estado que nunca tiene eventos de salida.'
    ],
    correctIndex: 0,
    explanation: 'Una transición inválida intenta disparar un evento no permitido desde el estado actual (ej. intentar retirar dinero de un cajero antes de introducir la tarjeta y PIN).',
    kLevel: 'K3',
  },
  {
    id: 'exam-26',
    chapter: 'Capítulo 4: Técnicas',
    type: 'multiple-choice',
    prompt: '¿Cuál de las siguientes es una técnica de prueba basada en la experiencia?',
    options: [
      'Adivinación de errores (Error Guessing).',
      'Análisis de valores límite (BVA).',
      'Cobertura de sentencias (Statement Coverage).',
      'Partición de equivalencia (EP).'
    ],
    correctIndex: 0,
    explanation: 'Las técnicas basadas en la experiencia incluyen: Adivinación de errores (Error Guessing), Pruebas exploratorias y Pruebas basadas en listas de comprobación (Checklist-based).',
    kLevel: 'K2',
  },
  {
    id: 'exam-27',
    chapter: 'Capítulo 4: Técnicas',
    type: 'multiple-choice',
    prompt: 'En las Pruebas Exploratorias, ¿qué documento orienta y define el objetivo, el alcance y las áreas a explorar durante una sesión de prueba?',
    options: [
      'La Carta de Prueba (Test Charter).',
      'El Diagrama de Clases UML.',
      'El Plan de Pruebas Maestro IEEE 829.',
      'El Contrato de confidencialidad del tester.'
    ],
    correctIndex: 0,
    explanation: 'La Carta de Prueba (Test Charter) establece el objetivo de la sesión exploratoria, qué probar, con qué datos y qué riesgos evaluar.',
    kLevel: 'K2',
  },
  {
    id: 'exam-28',
    chapter: 'Capítulo 4: Técnicas',
    type: 'multiple-choice',
    prompt: '¿Cuál es la base principal utilizada para diseñar pruebas en las técnicas de Caja Negra (Black-box)?',
    options: [
      'La especificación formal o informal de los requisitos y el comportamiento del sistema.',
      'El código fuente y la arquitectura interna de base de datos.',
      'El diagrama de flujo de datos del procesador.',
      'El currículum vitae de los desarrolladores.'
    ],
    correctIndex: 0,
    explanation: 'Las técnicas de caja negra se basan en la especificación externa de los requisitos (qué hace el sistema) sin conocer su código interno.',
    kLevel: 'K2',
  },
  {
    id: 'exam-29',
    chapter: 'Capítulo 4: Técnicas',
    type: 'multiple-choice',
    prompt: 'Un sistema calcula comisiones: ventas < $1000 pagan 2%, ventas de $1000 a $5000 pagan 5%, y ventas > $5000 pagan 8%. ¿Cuáles son los valores mínimos para cubrir todas las particiones válidas?',
    options: [
      'Tres valores: ej. $500, $2500 y $7000.',
      'Dos valores: $1000 y $5000.',
      'Diez valores aleatorios.',
      'Un solo valor en $5000.'
    ],
    correctIndex: 0,
    explanation: 'Hay 3 particiones válidas: [<1000], [1000..5000], [>5000]. Se requiere al menos un valor representativo de cada clase (ej. $500, $2500, $7000).',
    kLevel: 'K3',
  },

  // --- CAPÍTULO 5: Gestión de las Pruebas (9 preguntas) ---
  {
    id: 'exam-30',
    chapter: 'Capítulo 5: Gestión',
    type: 'multiple-choice',
    prompt: '¿Cuál de los siguientes es un RIESGO DE PROYECTO y no un Riesgo de Producto?',
    options: [
      'Falta de disponibilidad del entorno de pruebas debido a retrasos del proveedor de infraestructura en la nube.',
      'El algoritmo de cifrado de contraseñas es vulnerable a ataques de inyección SQL.',
      'La app móvil se congela cuando el usuario cambia la orientación de la pantalla a horizontal.',
      'El cálculo del impuesto sobre la renta genera decimales incorrectos.'
    ],
    correctIndex: 0,
    explanation: 'Los problemas de disponibilidad de entornos, presupuestos, renuncias de personal o demoras de entrega son Riesgos de Proyecto. Los fallos del software en sí son Riesgos de Producto.',
    kLevel: 'K2',
  },
  {
    id: 'exam-31',
    chapter: 'Capítulo 5: Gestión',
    type: 'multiple-choice',
    prompt: 'En un reporte de defectos, ¿cómo se define la SEVERIDAD?',
    options: [
      'El impacto técnico o grado en que el defecto afecta la capacidad del componente o sistema para funcionar correctamente.',
      'La urgencia comercial con la que el cliente o negocio requiere que el defecto sea reparado.',
      'La cantidad de horas que le toma al desarrollador programar el parche.',
      'El salario del tester que descubrió la anomalía.'
    ],
    correctIndex: 0,
    explanation: 'La Severidad mide el impacto técnico sobre el sistema. La Prioridad indica la urgencia de negocio para resolverlo.',
    kLevel: 'K2',
  },
  {
    id: 'exam-32',
    chapter: 'Capítulo 5: Gestión',
    type: 'multiple-choice',
    prompt: 'Un botón en la pantalla de inicio tiene el logotipo de la empresa con un color verde ligeramente desviado de la marca corporativa, pero la app funciona al 100%. ¿Cómo clasificarías este incidente?',
    options: [
      'Baja severidad técnica, pero potencialmente alta prioridad de negocio por impacto de marca.',
      'Alta severidad técnica y baja prioridad de negocio.',
      'Defecto bloqueante crítico que debe abortar el release.',
      'No debe reportarse porque no afecta la lógica interna.'
    ],
    correctIndex: 0,
    explanation: 'El fallo no bloquea ninguna función técnica (severidad baja), pero por motivos de imagen de marca o legales puede requerir atención urgente (prioridad alta).',
    kLevel: 'K2',
  },
  {
    id: 'exam-33',
    chapter: 'Capítulo 5: Gestión',
    type: 'multiple-choice',
    prompt: '¿Cuál de los siguientes es un ejemplo clásico de Criterio de Salida (Exit Criteria / Definition of Done) en pruebas?',
    options: [
      'El 95% de los casos de prueba planificados fueron ejecutados y no quedan defectos de severidad alta sin resolver.',
      'El equipo de desarrollo comienza a escribir los primeros requerimientos funcionales.',
      'El servidor de staging ha sido contratado en la nube.',
      'El tester descarga la suite de Selenium en su computadora.'
    ],
    correctIndex: 0,
    explanation: 'Los criterios de salida definen cuándo es seguro detener las pruebas o autorizar el paso a producción (ej. cobertura lograda, defectos residuales aceptables).',
    kLevel: 'K2',
  },
  {
    id: 'exam-34',
    chapter: 'Capítulo 5: Gestión',
    type: 'multiple-choice',
    prompt: 'En el enfoque de Pruebas Basadas en el Riesgo (Risk-Based Testing), ¿cómo se priorizan los casos de prueba?',
    options: [
      'Calculando el nivel de riesgo como el producto entre la Probabilidad de fallo y el Impacto del fallo.',
      'Ordenando los casos de prueba alfabéticamente por su título.',
      'Probando primero los módulos que fueron programados por los desarrolladores más nuevos.',
      'Ejecutando primero las pruebas más rápidas de escribir sin importar su criticidad.'
    ],
    correctIndex: 0,
    explanation: 'El nivel de riesgo se define por Riesgo = Probabilidad × Impacto. Se prioriza probar primero lo que tiene mayor probabilidad de fallar y consecuencias más graves.',
    kLevel: 'K2',
  },
  {
    id: 'exam-35',
    chapter: 'Capítulo 5: Gestión',
    type: 'multiple-choice',
    prompt: '¿Qué información es IMPRESCINDIBLE en un reporte de defecto profesional para que el desarrollador pueda solucionarlo?',
    options: [
      'Pasos exactos y numerados para reproducir el fallo, datos utilizados, resultado observado y resultado esperado.',
      'Críticas personales sobre la habilidad técnica del programador.',
      'El tiempo que tardó el tester en redactar el ticket.',
      'Capturas de pantalla sin ninguna descripción del problema.'
    ],
    correctIndex: 0,
    explanation: 'Un buen reporte debe ser objetivo y permitir la reproducción exacta: pasos, datos, entorno, resultado actual y resultado esperado.',
    kLevel: 'K2',
  },
  {
    id: 'exam-36',
    chapter: 'Capítulo 5: Gestión',
    type: 'multiple-choice',
    prompt: '¿Cuál de las siguientes es una métrica habitual utilizada durante el monitoreo y control de pruebas?',
    options: [
      'Porcentaje de casos de prueba ejecutados (aprobados vs fallidos) y densidad de defectos descubiertos.',
      'Líneas de código eliminadas en el repositorio git durante el fin de semana.',
      'Cantidad de café consumido por el equipo de QA.',
      'Número de pantallas que tiene el monitor del tester.'
    ],
    correctIndex: 0,
    explanation: 'Las métricas habituales monitorean el progreso de ejecución, tasa de aprobación, defectos abiertos/cerrados y cobertura de requisitos.',
    kLevel: 'K2',
  },
  {
    id: 'exam-37',
    chapter: 'Capítulo 5: Gestión',
    type: 'multiple-choice',
    prompt: '¿Cuál es la función principal de la Gestión de la Configuración en el contexto del testing?',
    options: [
      'Mantener la integridad y trazabilidad de todos los elementos de prueba (versiones de código, casos de prueba, datos y documentos).',
      'Configurar las impresoras de la oficina de pruebas.',
      'Elegir el sistema operativo Windows o Linux para los desarrolladores.',
      'Negociar los salarios de los miembros del equipo.'
    ],
    correctIndex: 0,
    explanation: 'La gestión de configuración asegura que las pruebas se ejecuten contra versiones conocidas y rastreables de código, requisitos y entornos.',
    kLevel: 'K2',
  },
  {
    id: 'exam-38',
    chapter: 'Capítulo 5: Gestión',
    type: 'multiple-choice',
    prompt: '¿Quién es el responsable de redactar el Informe de Cierre de Pruebas (Test Summary Report)?',
    options: [
      'El Líder de Pruebas (Test Leader / Test Manager).',
      'El Gerente de Recursos Humanos.',
      'El Administrador de la base de datos.',
      'El Cliente final después de un año de uso.'
    ],
    correctIndex: 0,
    explanation: 'El Líder o Gestor de Pruebas recopila las métricas finales, lecciones aprendidas y redacta el informe de cierre de la etapa de pruebas.',
    kLevel: 'K1',
  },

  // --- CAPÍTULO 6: Herramientas de Prueba y Automatización (2 preguntas) ---
  {
    id: 'exam-39',
    chapter: 'Capítulo 6: Herramientas',
    type: 'multiple-choice',
    prompt: '¿Cuál es una ventaja principal esperada al utilizar herramientas de ejecución de pruebas (automatización de pruebas)?',
    options: [
      'Mayor velocidad y consistencia en la ejecución repetitiva de suites de prueba de regresión.',
      'Eliminación de la necesidad de diseñar casos de prueba con criterio humano.',
      'Cero costo de mantenimiento una vez que los scripts quedan grabados.',
      'Garantía absoluta de que el software nunca tendrá bugs en producción.'
    ],
    correctIndex: 0,
    explanation: 'La automatización destaca por su velocidad, precisión y consistencia al re-ejecutar pruebas repetitivas sin fatiga humana.',
    kLevel: 'K1',
  },
  {
    id: 'exam-40',
    chapter: 'Capítulo 6: Herramientas',
    type: 'multiple-choice',
    prompt: '¿Cuál de los siguientes es un riesgo crítico comúnmente subestimado al adoptar una herramienta de automatización?',
    options: [
      'Subestimar el tiempo y esfuerzo requeridos para mantener los scripts cuando la aplicación cambia.',
      'Que las pruebas automatizadas se ejecuten con demasiada rapidez.',
      'Que la herramienta no permita conectarse a internet.',
      'Que los desarrolladores dejen de escribir código fuente.'
    ],
    correctIndex: 0,
    explanation: 'El mantenimiento continuo de las pruebas automáticas es el riesgo número 1: si no se planifica, las suites automatizadas se vuelven obsoletas rápidamente.',
    kLevel: 'K1',
  }
];
