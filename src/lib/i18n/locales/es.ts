import type { TranslationDictionary } from '../types.ts';

export const es: TranslationDictionary = {
  siteName: 'Swim Time Converter',
  nav: {
    calculator: 'Calculadora',
    courses: 'Piscinas',
    methodology: 'Metodología',
    faq: 'FAQ',
    convert: 'Convertir',
    skipToContent: 'Saltar al contenido principal',
    pageSectionsLabel: 'Secciones de la página',
    languageLabel: 'Idioma',
    switchToDark: 'Cambiar a tema oscuro',
    switchToLight: 'Cambiar a tema claro',
    backToCalculator: 'Volver a la calculadora',
    openCalculator: 'Abrir calculadora',
  },
  footer: {
    tagline: 'Una forma sencilla y fiable de comparar marcas de natación entre SCY, SCM y LCM.',
    disclaimer:
      'Las conversiones están pensadas para comparación de rendimiento, inscripción y referencia, no como resultados oficiales de competición.',
    exploreHeading: 'Explorar',
    infoHeading: 'Información',
    about: 'Acerca de',
    howItWorks: 'Cómo funciona',
    swimmingCourses: 'Tipos de piscina',
    methodology: 'Metodología',
    faq: 'FAQ',
    contact: 'Contacto',
    privacyPolicy: 'Política de privacidad',
    termsAndConditions: 'Términos y condiciones',
    copyright: '© {year} Swim Time Converter. Todos los derechos reservados.',
    builtFor: 'Hecho para nadadores.',
  },
  ctaBand: {
    heading: '¿Listo para convertir una marca?',
    body: 'Convierte tiempos entre SCY, SCM y LCM en todos los estilos y distancias estándar.',
    button: 'Abrir calculadora',
  },
  home: {
    metaTitle: 'Conversor de Tiempos de Natación – SCY, SCM y LCM',
    metaDescription:
      'Conversor y calculadora de tiempos de natación entre piscina corta (SCY, SCM) y piscina larga (LCM). Convierte de metros a yardas y compara marcas.',
    heroEyebrow: 'SCY · SCM · LCM',
    heroH1: 'Conversor de Tiempos de Natación',
    heroLead:
      'Usa esta calculadora de tiempos de natación para convertir marcas entre piscina corta en yardas (SCY), piscina corta en metros (SCM) y piscina larga en metros (LCM) según el estándar Colorado Time Systems / USA Swimming.',
    calculatorH2: 'Convierte Tiempos de Natación Entre SCY, SCM y LCM',
    howToEyebrow: 'Paso a paso',
    howToH2: 'Cómo Usar el Conversor de Tiempos',
    howToLead:
      'Sigue cuatro pasos rápidos para convertir una marca entre yardas y metros o entre piscina corta y piscina larga.',
    steps: [
      {
        title: 'Introduce el tiempo',
        body: 'Escribe en formato mm:ss.hh (p. ej., 59.82 o 1:05.30) o cambia a los campos Min / Seg / .hh.',
      },
      {
        title: 'Elige las piscinas',
        body: 'Selecciona origen y destino (SCY, SCM o LCM). Pulsa el botón de intercambio para invertir la dirección.',
      },
      {
        title: 'Selecciona estilo y prueba',
        body: 'Elige estilo y distancia. Las pruebas compatibles se actualizan solas y las no disponibles se indican con claridad.',
      },
      {
        title: 'Revisa y copia',
        body: 'Consulta el tiempo convertido, ritmo por 100, diferencia de virajes y fórmula. Copia el resultado con un clic.',
      },
    ],
    howToMoreLinkPrefix: '¿Necesitas ejemplos de velocidad y fondo? Lee la guía completa de',
    howToMoreLinkText: 'Cómo funciona',
    overviewEyebrow: 'Metodología',
    overviewH2: 'Cómo Funcionan las Conversiones de Piscina',
    overviewP1:
      'Un conversor de tiempos de natación traduce una marca de un formato de piscina a un tiempo equivalente en otro. Nadadores y entrenadores lo usan para comparar temporadas, planificar parciales y estimar tiempos de inscripción.',
    overviewP2:
      'Como cada impulso en la pared aporta velocidad subacuática adicional, convertir solo por distancia física (100 yardas = 91,44 metros) subestima el efecto de los virajes. Esta calculadora emplea la fórmula neutra de género Colorado Time Systems / USA Swimming: un factor (1.11 para 50/100/200/400 estilos, 0.8925 para 500y/400m y 1000y/800m libre, y 1.02 para 1650y/1500m libre) más un incremento por viraje según el estilo.',
    overviewLinkPrefix: 'Consulta cada coeficiente, regla de equivalencia y limitación en nuestra',
    overviewLinkText: 'documentación de Metodología',
    coursesEyebrow: 'Estándares de piscina',
    coursesH2: 'SCY vs SCM vs LCM: ¿Cuál es la Diferencia?',
    coursesLead:
      'Tanto la longitud de la piscina como la unidad de medida determinan cuántos virajes nadas y cuál será tu tiempo final.',
    coursesCards: {
      SCY: {
        title: 'Piscina corta en yardas',
        lengthLabel: '25 yardas',
        body: 'Estándar en institutos y universidades de EE. UU. (NCAA). Como 25 yardas equivalen a 22,86 metros, se recorre menos distancia por largo y se vira con más frecuencia.',
      },
      SCM: {
        title: 'Piscina corta en metros',
        lengthLabel: '25 metros',
        body: 'Habitual en campeonatos internacionales de piscina corta (alberca de 25 m en México) y categoría Máster. Tiene los mismos virajes que SCY, pero cada largo es un 9,4% más largo.',
      },
      LCM: {
        title: 'Piscina larga en metros',
        lengthLabel: '50 metros',
        body: 'La piscina olímpica usada en Juegos Olímpicos y Mundiales. Al tener la mitad de virajes que la piscina corta, suele registrar los tiempos más lentos.',
      },
    },
    coursesLinkPrefix: 'Compara virajes y equivalencias entre yardas y metros en la guía de',
    coursesLinkText: 'Tipos de piscina',
    strokesEyebrow: 'Pruebas admitidas',
    strokesH2: 'Conversión de Tiempos Según el Estilo',
    strokesLead:
      'Los virajes influyen de forma distinta en cada estilo: braza (pecho en Latinoamérica) genera mayores diferencias entre piscina corta y larga que espalda. Cada estilo aplica su incremento por cada 50 unidades:',
    strokesTable: {
      stroke: 'Estilo',
      increment: 'Incremento / 50',
      distances: 'Distancias admitidas',
      example: 'Ejemplo SCY → LCM',
      distanceNotes: {
        FR: '50, 100, 200 (todas); 500y ↔ 400m, 1000y ↔ 800m, 1650y ↔ 1500m',
        BK: '50, 100, 200 (todas las piscinas)',
        BR: '50, 100, 200 (todas las piscinas)',
        FL: '50, 100, 200 (todas las piscinas)',
        IM: '100 (solo SCY ↔ SCM); 200 y 400 (todas las piscinas)',
      },
    },
    resultsEyebrow: 'Guía de resultados',
    resultsH2: 'Cómo Interpretar tu Tiempo Convertido',
    resultsPaceTitle: 'Ritmo por 100 y virajes',
    resultsPaceBody:
      'Junto al tiempo convertido, el panel muestra el ritmo medio por 100 en la unidad de destino (yardas para SCY, metros para SCM/LCM) y compara el total de virajes entre ambas piscinas.',
    resultsEquivTitle: 'Equivalencias, no garantías',
    resultsEquivBody:
      'Los tiempos convertidos son equivalencias estadísticas de rendimiento, nunca marcas oficiales ni garantías futuras. Quienes destacan en virajes y subacuáticos suelen rendir mejor en piscina corta.',
  },
  calc: {
    inputEyebrow: 'Entrada',
    inputTitle: 'Tiempo y detalles de la prueba',
    modeCombined: 'mm:ss.hh',
    modeSplit: 'Min / Seg / .hh',
    timeLabel: 'Tiempo de natación',
    timeExampleHint: 'p. ej., 25.45, 1:05.30, 12:45.67',
    timeHelp: 'Admite segundos (25.45), minutos y segundos (1:05.30) o más de 59 minutos (62:10.40).',
    minutesLabel: 'Minutos',
    secondsLabel: 'Segundos (00–59)',
    hundredthsLabel: 'Centésimas (.00–.99)',
    fromCourseLabel: 'Convertir de',
    toCourseLabel: 'Convertir a',
    swapAriaLabel: 'Intercambiar piscinas de origen y destino',
    swapLabel: 'Intercambiar',
    strokeLabel: 'Estilo',
    distanceLabel: 'Distancia de la prueba',
    convertBtn: 'Convertir tiempo',
    resetBtn: 'Restablecer',
    autoUpdateHint: 'Se actualiza automáticamente',
    resultEyebrow: 'Resultado convertido',
    resultTitle: 'Equivalencia de rendimiento',
    copyTimeBtn: 'Copiar tiempo',
    copySummaryBtn: 'Copiar resumen',
    copiedLabel: 'Copiado',
    detailOriginal: 'Original',
    detailMapping: 'Equivalencia',
    detailPace: 'Ritmo por 100',
    detailTurns: 'Virajes',
    detailFormula: 'Fórmula',
    detailStandard: 'Estándar',
    unavailableTitle: 'Conversión no disponible',
    invalidTimeTitle: 'Introduce un tiempo válido',
    clipboardFallback: 'Portapapeles no disponible. Selecciona y copia manualmente.',
    copiedTimeMsg: 'Copiado {time} al portapapeles.',
    copiedSummaryMsg: 'Resumen completo copiado al portapapeles.',
    turnSingular: 'viraje',
    turnPlural: 'virajes',
    paceLabel: 'Ritmo',
    poolWord: 'piscina de',
    noTargetEquivalent: 'sin equivalente en {course}',
    sameCourseHint: 'Elige una piscina de destino distinta para convertir.',
    mapsToHint: 'Equivale a {dist}{unit} {stroke} en {course}.',
    standardMapsHint: '{fromDist}{fromUnit} {stroke} equivale a {toDist}{toUnit} {stroke}.',
    sameCourseOptionSuffix: 'sin equivalente',
    noteBenchmark:
      'Los tiempos convertidos son equivalencias para inscripción y referencia, no marcas futuras garantizadas.',
    noteDistanceMap: 'Equivalencia estándar de {fromEvent} a {toEvent}.',
    noteTurnIncrement:
      'Aplica un incremento de {inc}s en {stroke} por la diferencia de impulsos entre 25 y 50 metros.',
    courses: {
      SCY: { name: 'Piscina corta en yardas', poolLengthLabel: '25 yardas' },
      SCM: { name: 'Piscina corta en metros', poolLengthLabel: '25 metros' },
      LCM: { name: 'Piscina larga en metros', poolLengthLabel: '50 metros' },
    },
    strokes: {
      FR: { name: 'Estilo libre', pillLabel: 'Libre' },
      BK: { name: 'Espalda', pillLabel: 'Espalda' },
      BR: { name: 'Braza / Pecho', pillLabel: 'Braza' },
      FL: { name: 'Mariposa', pillLabel: 'Mariposa' },
      IM: { name: 'Estilos / Combinado', pillLabel: 'Estilos' },
    },
    errors: {
      EMPTY: 'Introduce un tiempo de natación (por ejemplo, 59.82 o 1:05.30).',
      INVALID_FORMAT: 'Usa solo dígitos, dos puntos y un punto decimal (por ejemplo, 1:05.30).',
      NEGATIVE_TIME: 'El tiempo no puede ser negativo. Introduce un valor positivo.',
      ZERO_TIME: 'Introduce un tiempo mayor que 0.00.',
      INVALID_SECONDS: 'Los segundos deben estar entre 00 y 59 cuando se incluyen minutos.',
      INVALID_HUNDREDTHS: 'Las centésimas deben ser 1 o 2 dígitos entre .00 y .99.',
      INVALID_MINUTES: 'Los minutos deben ser un número entero (por ejemplo, 1:05.30).',
      TIME_TOO_LARGE: 'El tiempo supera el máximo admitido (999:59.99).',
      CONVERSION_NEGATIVE:
        'El tiempo es demasiado bajo para restar el incremento de viraje de esta conversión.',
      UNSUPPORTED_EVENT: 'Esta distancia no es una prueba estándar admitida en la piscina elegida.',
      UNAVAILABLE_MAPPING: 'No existe conversión estándar para esta combinación de prueba y piscina.',
      UNAVAILABLE_100_IM_LCM:
        'Los 100 estilos requieren cuatro largos de 25 unidades. No existen en piscina larga de 50 metros (LCM). Usa 200 estilos para conversiones LCM.',
    },
  },
  faq: {
    eyebrow: 'FAQ',
    heading: 'Preguntas frecuentes',
    lead: 'Respuestas claras sobre piscinas, fórmulas estándar, precisión y pruebas admitidas.',
    groups: [
      {
        title: 'Conversión general de tiempos',
        items: [
          {
            q: '¿Qué es un conversor de tiempos de natación?',
            a: 'Es una calculadora que traduce una marca de carrera desde un formato estándar de piscina (SCY, SCM o LCM) a un tiempo equivalente estimado en otro. Tiene en cuenta tanto las unidades de longitud (yardas frente a metros) como la frecuencia de virajes.',
          },
          {
            q: '¿Cómo funciona la conversión de tiempos?',
            a: 'Utiliza la fórmula estándar Colorado Time Systems / USA Swimming en lugar de una regla de tres simple. Multiplica por un factor de prueba (1.11 en pruebas estándar, 0.8925 en 500y/400m y 1000y/800m libre, 1.02 en 1650y/1500m libre) y, al cruzar entre piscina corta y larga, suma o resta un incremento según el estilo.',
          },
          {
            q: '¿Cuál es la diferencia entre SCY, SCM y LCM?',
            a: 'SCY usa piscinas de 25 yardas (EE. UU.). SCM usa piscinas de 25 metros, con el mismo número de virajes que SCY pero un 9,4% más largas. LCM usa piscinas olímpicas de 50 metros, con la mitad de virajes y tiempos habitualmente más lentos.',
          },
          {
            q: '¿Por qué los tiempos en piscina corta son más rápidos que en piscina larga?',
            a: 'Tras cada salida o viraje el nadador avanza más rápido gracias al impulso y al deslizamiento subacuático. Una piscina de 25 m ofrece el doble de paredes que una de 50 m (3 virajes en un 100 m frente a 1 en LCM).',
          },
        ],
      },
      {
        title: 'Conversiones específicas',
        items: [
          {
            q: '¿Cómo convierto de SCY a LCM?',
            a: 'Selecciona SCY como origen y LCM como destino. En pruebas estándar, el tiempo en segundos se multiplica por 1.11 y se suma el incremento del estilo. Por ejemplo, 50.00 en 100y libre pasa a (50.00 × 1.11) + 1.60 = 57.10 en LCM.',
          },
          {
            q: '¿Puedo convertir de SCM a SCY?',
            a: 'Sí. Ambas piscinas son cortas con los mismos virajes para distancias equivalentes, así que basta con dividir por el factor de prueba. Por ejemplo, 55.50 en 100m libre SCM dividido por 1.11 equivale a 50.00 en SCY.',
          },
          {
            q: '¿Cómo convierto tiempos de metros a yardas?',
            a: 'Elige SCM o LCM como origen y SCY como destino. Desde SCM se divide por el factor. Desde LCM primero se resta el incremento de viraje y después se divide por el factor.',
          },
          {
            q: '¿Cómo convierto piscina larga (LCM) a piscina corta (SCM/SCY)?',
            a: 'De LCM a SCM se resta directamente el incremento del estilo (por ejemplo, 57.10 − 1.60 = 55.50 en 100m libre). De LCM a SCY se resta el incremento y luego se divide por el factor de prueba.',
          },
        ],
      },
      {
        title: 'Precisión y estándares',
        items: [
          {
            q: '¿Son oficiales los tiempos convertidos?',
            a: 'No. Son equivalencias matemáticas útiles para planificación, entrenamientos e inscripciones preliminares, nunca resultados oficiales de competición.',
          },
          {
            q: '¿USA Swimming usa factores distintos para hombres y mujeres?',
            a: 'No. La fórmula estándar Colorado Time Systems / USA Swimming implementada aquí es neutra de género y usa los mismos factores e incrementos para todos los nadadores.',
          },
          {
            q: '¿Qué diferencia hay entre USA Swimming y ASA (Reino Unido)?',
            a: 'USA Swimming usa factores fijos e incrementos lineales entre SCY, SCM y LCM. ASA (ahora Swim England) publica tablas propias centradas en SCM y LCM. Esta calculadora solo implementa el estándar Colorado Time Systems / USA Swimming.',
          },
          {
            q: '¿Por qué mi tiempo real puede diferir del convertido?',
            a: 'Las fórmulas reflejan promedios poblacionales. Un nadador con grandes virajes y subacuáticos rendirá relativamente mejor en SCY, mientras que un especialista en nado continuo suele acercarse más en LCM.',
          },
        ],
      },
      {
        title: 'Preguntas especializadas',
        items: [
          {
            q: '¿Sirve este conversor para aguas abiertas?',
            a: 'No. Está diseñado exclusivamente para piscinas controladas (SCY, SCM y LCM). En aguas abiertas influyen corrientes, oleaje, temperatura, neopreno y ausencia de paredes.',
          },
          {
            q: '¿Puedo usar tiempos convertidos para objetivos y mínimas?',
            a: 'Son muy útiles para fijar ritmos de entrenamiento y comparar temporadas. Para mínimas oficiales, verifica siempre con el organizador si se aceptan marcas convertidas.',
          },
        ],
      },
    ],
  },
  about: {
    title: 'Acerca de',
    description:
      'Conoce cómo funciona esta herramienta de conversión de tiempos de natación, a quién va dirigida y su compromiso con la transparencia.',
    eyebrow: 'Acerca de',
    heading: 'Acerca de Swim Time Converter',
    lead: 'Una herramienta de conversión de tiempos clara y ejecutada en tu navegador, creada para nadadores, entrenadores y familias.',
    sections: [
      {
        heading: 'Qué hace esta herramienta',
        paragraphs: [
          'Swim Time Converter traduce tiempos de natación entre piscina corta en yardas (SCY), piscina corta en metros (SCM) y piscina larga en metros (LCM), en las seis direcciones posibles.',
          'Todos los cálculos se ejecutan en tu navegador sin cuentas, servidores ni APIs externas.',
        ],
      },
      {
        heading: 'A quién va dirigida',
        paragraphs: [],
        bullets: [
          'Nadadores que comparan marcas entre piscinas de yardas y metros.',
          'Entrenadores que estiman tiempos de inscripción y parciales objetivo.',
          'Familias que desean comprender la diferencia entre tiempos de piscina corta y larga.',
        ],
      },
      {
        heading: 'Transparencia metodológica',
        paragraphs: [
          'A diferencia de estimadores simplistas que usan un solo porcentaje, esta herramienta documenta cada factor, incremento por viraje y equivalencia de distancia en la página de Metodología.',
        ],
      },
      {
        heading: 'Herramienta independiente',
        paragraphs: [
          'Swim Time Converter es un proyecto independiente sin afiliación oficial con USA Swimming, World Aquatics ni Colorado Time Systems.',
        ],
      },
    ],
  },
  howItWorks: {
    title: 'Cómo funciona',
    description:
      'Guía paso a paso para usar la calculadora de tiempos de natación con ejemplos verificados entre SCY, SCM y LCM.',
    eyebrow: 'Guía',
    heading: 'Cómo funciona',
    lead: 'Recorrido práctico por los controles de la calculadora, ejemplos verificados y explicación del ritmo por 100.',
    stepsHeading: 'Instrucciones paso a paso',
    steps: [
      { title: '01 — Introduce tu tiempo', body: 'Usa el formato mm:ss.hh (p. ej., 25.45 o 1:05.30) o cambia a los campos Min / Seg / .hh.' },
      { title: '02 — Elige origen y destino', body: 'Selecciona SCY, SCM o LCM en ambos desplegables o usa el botón para invertir la dirección.' },
      { title: '03 — Elige estilo y distancia', body: 'La lista muestra solo pruebas válidas para tu piscina de origen y avisa si no existe equivalente.' },
      { title: '04 — Revisa y copia', body: 'Consulta el tiempo convertido, ritmo por 100, virajes y fórmula aplicada. Copia el resultado o el resumen.' },
    ],
    examplesHeading: 'Ejemplos verificados',
    examplesLead: 'Cada ejemplo siguiente está calculado por el mismo motor que la calculadora principal:',
    examplesColMapping: 'Equivalencia',
    examplesColOriginal: 'Original',
    examplesColConverted: 'Convertido',
    examplesColFormula: 'Fórmula',
    paceHeading: 'Ritmo y limitaciones',
    paceParagraphs: [
      'El ritmo por 100 se calcula con precisión interna completa antes de redondear a centésimas. En pruebas de fondo equivalentes (500y → 400m) cada ritmo refleja su propia unidad.',
      'Considera siempre las conversiones como estimaciones informadas, no como garantías de carrera.',
    ],
  },
  swimmingCourses: {
    title: 'Piscina Corta y Larga (SCY, SCM, LCM)',
    description:
      'Diferencia entre SCY, SCM y LCM: piscina corta vs larga (25m y 50m), convertir de metros a yardas y de yardas a metros en natación.',
    eyebrow: 'Estándares de piscina',
    heading: 'Diferencia entre SCY, SCM y LCM',
    lead: 'La natación competitiva se disputa en tres formatos de piscina (o alberca). La longitud y la unidad afectan directamente a los virajes y al tiempo final.',
    tableHeading: 'Comparativa de piscinas',
    colCourse: 'Piscina',
    colLength: 'Longitud',
    colTurns100: 'Virajes en 100',
    colTurns200: 'Virajes en 200',
    colUse: 'Uso habitual',
    rows: [
      { course: 'SCY', length: '25 yd (22,86 m)', turns100: '3', turns200: '7', use: 'Institutos EE. UU., NCAA, clubes de invierno' },
      { course: 'SCM', length: '25 m', turns100: '3', turns200: '7', use: 'Campeonatos internacionales SC, Máster' },
      { course: 'LCM', length: '50 m', turns100: '1', turns200: '3', use: 'Juegos Olímpicos, Mundiales, verano' },
    ],
    sections: [
      {
        heading: 'Piscina corta frente a piscina larga',
        paragraphs: [
          'En piscina corta (25 yd o 25 m) hay el doble de paredes que en piscina larga (50 m). Cada impulso aporta velocidad extra gracias al deslizamiento subacuático.',
          'Por ello, los tiempos en piscina corta suelen ser notablemente más rápidos que los de piscina larga para la misma distancia métrica.',
        ],
      },
      {
        heading: 'Por qué no basta convertir la distancia física',
        paragraphs: [
          '100 yardas equivalen a 91,44 metros (factor 1.0936), pero esa cifra ignora salidas, virajes y subacuáticos. El estándar de natación aplica 1.11 entre SCY y SCM, más un incremento específico por estilo al cruzar a LCM.',
        ],
      },
    ],
  },
  methodology: {
    title: 'Metodología y Tabla de Conversión',
    description:
      'Tabla de conversión de tiempos de natación con fórmula Colorado Time Systems / USA Swimming, factores, incrementos y diferencias frente a ASA/UK.',
    eyebrow: 'Metodología',
    heading: 'Metodología de conversión',
    lead: 'Todos los datos de esta página se generan directamente desde la configuración del motor de conversión.',
    standardHeading: 'Estándar y atribución',
    standardBody:
      'Estándar Colorado Time Systems / USA Swimming, utilizado habitualmente en sistemas de inscripción Hy-Tek / SportsEngine.',
    genderBody:
      'Estos factores son neutros de género: se aplican los mismos multiplicadores e incrementos sin distinción.',
    formulasHeading: 'Fórmulas por dirección',
    formulasLead: 'Los cálculos internos usan segundos en doble precisión (T), factor (fFactor) e incremento de viraje (fIncrement):',
    colDirection: 'Dirección',
    colFormula: 'Fórmula',
    incrementsHeading: 'Incrementos base por estilo',
    incrementsLead: 'Ajuste por cada 50 unidades al cruzar entre piscina corta (25) y larga (50 m):',
    colStroke: 'Estilo',
    colCode: 'Código',
    colBaseIncrement: 'Incremento base (/50)',
    mappingHeading: 'Tabla completa de equivalencias',
    colEventId: 'ID de prueba',
    unavailableLabel: 'No disponible',
    otherStandardsHeading: 'Otros estándares nacionales (ASA / Swim England)',
    otherStandardsBody:
      'En Reino Unido, ASA (ahora Swim England) publica tablas propias centradas en SCM y LCM. Esta calculadora solo implementa la fórmula Colorado Time Systems / USA Swimming y no es compatible con tablas ASA/UK.',
    limitsHeading: 'Redondeo, precisión y limitaciones',
    limitsBullets: [
      'Precisión interna en coma flotante IEEE-754 para evitar errores acumulados.',
      'Redondeo final a la centésima más cercana con acarreo limpio (59.999 → 1:00.00).',
      '100 estilos excluido en LCM porque requiere cuatro largos de 25 unidades.',
      'Las marcas convertidas son equivalencias estadísticas, no garantías.',
    ],
  },
  contact: {
    title: 'Contacto',
    description: 'Cómo contactar con Swim Time Converter para dudas, errores o sugerencias sobre la herramienta.',
    eyebrow: 'Contacto',
    heading: 'Contacto',
    lead: '¿Dudas sobre un cálculo, una equivalencia o una mejora para la herramienta?',
    headingMain: 'Escríbenos',
    configuredPrefix: 'Envía tus comentarios o reportes a',
    unconfiguredTitle: 'Correo de contacto pendiente de configurar',
    unconfiguredBody:
      'Este sitio es estático y no tiene formulario con servidor. Antes de publicar, define CONTACT_EMAIL en src/lib/site.ts con una dirección activa.',
    tipsHeading: 'Datos útiles al reportar un problema',
    tips: [
      'El tiempo introducido (p. ej., 1:05.30).',
      'Las piscinas de origen y destino (SCY, SCM o LCM).',
      'El estilo y la distancia seleccionados.',
      'El navegador y dispositivo utilizado.',
    ],
  },
  privacy: {
    title: 'Política de privacidad',
    description: 'Cómo gestiona Swim Time Converter el almacenamiento local, los cálculos y las solicitudes externas.',
    eyebrow: 'Legal',
    heading: 'Política de privacidad',
    lead: 'Resumen claro de lo que este sitio almacena, transmite y no recopila.',
    sections: [
      { heading: '1. Cálculos en el navegador', body: 'Todas las conversiones se calculan localmente en JavaScript. Los tiempos y datos introducidos nunca se envían a ningún servidor.' },
      { heading: '2. Almacenamiento local', body: 'Solo se guarda la clave swim-converter-theme en localStorage para recordar el tema claro u oscuro ("light" o "dark").' },
      { heading: '3. Cookies, analítica y publicidad', body: 'El sitio no utiliza cookies, ni scripts de analítica, ni publicidad de terceros, ni cuentas de usuario.' },
      { heading: '4. Solicitudes externas (fuentes web)', body: 'Para mostrar Geist y Geist Mono, el navegador descarga archivos desde Google Fonts bajo la política de privacidad de Google.' },
      { heading: '5. Acceso al portapapeles', body: 'Solo se escribe en el portapapeles cuando pulsas Copiar tiempo o Copiar resumen. Nunca se lee su contenido.' },
      { heading: '6. Registros de alojamiento', body: 'El proveedor de hosting puede conservar registros técnicos estándar (IP, fecha) por seguridad y fiabilidad.' },
    ],
  },
  terms: {
    title: 'Términos y condiciones',
    description: 'Condiciones de uso, exención de responsabilidad y atribución de Swim Time Converter.',
    eyebrow: 'Legal',
    heading: 'Términos y condiciones',
    lead: 'Condiciones sencillas de uso de Swim Time Converter. Este aviso no sustituye asesoramiento legal formal.',
    sections: [
      { heading: '1. Uso del sitio', body: 'Swim Time Converter se ofrece de forma gratuita para estimar equivalencias entre SCY, SCM y LCM.' },
      { heading: '2. Precisión y sin garantías', body: 'Los tiempos convertidos no son resultados oficiales ni garantizan marcas futuras. Verifica siempre las mínimas con el organizador.' },
      { heading: '3. Atribución', body: 'Las fórmulas siguen el estándar Colorado Time Systems / USA Swimming. No existe afiliación oficial con USA Swimming, World Aquatics ni Colorado Time Systems.' },
      { heading: '4. Propiedad intelectual', body: 'El diseño, texto y código pertenecen al proyecto Swim Time Converter. Las fórmulas estándar son de uso público en natación.' },
      { heading: '5. Limitación de responsabilidad', body: 'El sitio se proporciona «tal cual», sin garantías de ningún tipo.' },
      { heading: '6. Cambios', body: 'Estos términos pueden actualizarse conforme evolucione el sitio.' },
    ],
  },
  notFound: {
    metaTitle: '404 — Página no encontrada | Swim Time Converter',
    metaDescription: 'No se encontró la página solicitada. Vuelve a la calculadora de Swim Time Converter.',
    eyebrow: 'Error 404',
    heading: 'Parece que esta página falló el viraje.',
    body: 'Lo sentimos, no encontramos la página que buscas. Volvamos a la piscina.',
    homeBtn: 'Volver al inicio',
    calcBtn: 'Abrir calculadora',
  },
};
