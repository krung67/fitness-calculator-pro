/**
 * Fuente única de verdad de los datos del sitio.
 *
 * Todo lo que aparezca en más de una página va aquí. Si cambia el email o la
 * dirección, se toca este archivo y se actualiza en toda la web.
 *
 * ⚠️ Los campos marcados como PENDIENTE son obligatorios por ley
 *    (LSSI-CE art. 10 y RGPD art. 13). Rellénalos antes de publicar.
 */

export const SITE = {
  nombre: 'Calculadora Fit',
  dominio: 'calculadora-fit.com',
  url: 'https://calculadora-fit.com',
  // Buzón del propio dominio, alojado en Ionos. Depende de los registros MX
  // de la zona DNS: si se borran, deja de entrar correo aquí.
  email: 'enrique.digital@calculadora-fit.com',

  /** Titular del sitio. Persona física. */
  titular: {
    /** Nombre y apellidos completos, tal y como figuran en tu DNI. */
    nombre: 'Xabier Enrique Garcia',
    /**
     * NIF/DNI con la letra. Ej.: 12345678A
     *
     * DEJADO VACÍO A PROPÓSITO (decisión de Enrique, julio 2026).
     * La LSSI-CE art. 10.1.f lo exige a quien tiene actividad económica, y
     * aquí la hay (afiliados de Amazon + AdSense). Omitirlo es una
     * infracción leve. Se asume conscientemente: es práctica habitual en
     * webs personales pequeñas y la persecución es casi inexistente.
     *
     * Para volver a incluirlo basta con escribir el NIF aquí: la fila
     * reaparece sola en /aviso-legal. No hay que tocar nada más.
     */
    nif: '',
    /**
     * Domicilio a efectos de notificaciones. La ley exige una dirección
     * postal; basta con el municipio y la provincia si prefieres no publicar
     * el número exacto de tu casa.
     */
    domicilio: 'Vitoria-Gasteiz, Álava, España',
  },

  /** ID de editor de AdSense. */
  adsenseClient: 'ca-pub-6100190147209730',

  /** Fecha de la última revisión de los textos legales. */
  legalActualizado: '2026-07-27',
} as const;

/**
 * Calculadoras. Fuente única: de aquí salen la página /calculadoras, las
 * tarjetas de "Otras calculadoras" de la portada y el resaltado del menú.
 * Añadir una herramienta es añadir una línea aquí.
 */
export const CALCULADORAS = [
  {
    href: '/',
    titulo: 'Calorías y macros',
    resumen: 'Tu metabolismo basal, tu mantenimiento y el reparto de proteína, grasa y carbohidratos según tu objetivo. En cuatro pasos.',
    icono: '🔥',
    grupo: 'Nutrición',
  },
  {
    href: '/calculadora-deficit-calorico',
    titulo: 'Déficit calórico',
    resumen: 'Cuánto comer para perder grasa y cuántas semanas tardarás, con la proyección recalculada según bajas de peso.',
    icono: '📉',
    grupo: 'Nutrición',
  },
  {
    href: '/calculadora-superavit-calorico',
    titulo: 'Superávit calórico',
    resumen: 'Tus calorías de volumen y una tabla con el peso que deberías marcar cada semana para ganar músculo sin pasarte de grasa.',
    icono: '📈',
    grupo: 'Nutrición',
  },
  {
    href: '/calculadora-agua',
    titulo: 'Agua al día',
    resumen: 'Cuánta agua necesitas según la EFSA y cuánta reponer al entrenar según lo que sudas tú, medido con la báscula.',
    icono: '💧',
    grupo: 'Nutrición',
  },
  {
    href: '/generador-dieta',
    titulo: 'Generador de dieta',
    resumen: 'Un día de comidas completo que cuadra con tus macros, con cantidades en gramos y alternativas para cada comida.',
    icono: '🍽️',
    grupo: 'Nutrición',
  },
  {
    href: '/proteina-por-alimento',
    titulo: 'Proteína por alimento',
    resumen: 'Cuántos gramos de pollo, huevos o atún necesitas para llegar a tu proteína, en crudo o cocinado, y cuánto te cuesta.',
    icono: '🥩',
    grupo: 'Nutrición',
  },
  {
    href: '/imc',
    titulo: 'IMC',
    resumen: 'Tu índice de masa corporal con la clasificación de la OMS, y por qué en gente que entrena se queda corto.',
    icono: '⚖️',
    grupo: 'Cuerpo',
  },
  {
    href: '/grasa-corporal',
    titulo: 'Grasa corporal',
    resumen: 'Tu porcentaje de grasa con una cinta métrica, por el método de la Marina de EE. UU.',
    icono: '📏',
    grupo: 'Cuerpo',
  },
  {
    href: '/masa-muscular',
    titulo: 'Masa muscular y FFMI',
    resumen: 'Cuánto músculo tienes, tu índice de masa libre de grasa y cuánto puedes ganar de forma natural.',
    icono: '💪',
    grupo: 'Cuerpo',
  },
  {
    href: '/calorias-caminando',
    titulo: 'Calorías caminando',
    resumen: 'Lo que quemas por pasos, minutos o kilómetros según tu peso y tu ritmo, y cuántas de esas calorías suman a tu déficit.',
    icono: '🚶',
    grupo: 'Entrenamiento',
  },
  {
    href: '/calculadora-rm',
    titulo: '1RM',
    resumen: 'Tu repetición máxima en press banca, sentadilla o peso muerto sin probarla, con ajuste por repeticiones en reserva.',
    icono: '🏋️',
    grupo: 'Entrenamiento',
  },
] as const;

/**
 * Menú principal. Un solo sitio donde añadir o quitar enlaces.
 * Nunca añadas aquí una ruta que no exista: sería un enlace roto en TODAS
 * las páginas del sitio, porque el menú vive en el Layout compartido.
 *
 * Diciembre de 2026: con siete calculadoras el menú ya no podía tener un
 * enlace por herramienta (eran siete botones y "Guías" ni aparecía). Ahora
 * agrupa: las calculadoras cuelgan de /calculadoras y el contenido editorial
 * tiene su propio enlace, que es lo que lo hace visible para el lector y para
 * Google. `tambien` marca las rutas que encienden ese botón como activo.
 */
export const NAV = [
  { href: '/', texto: 'Calorías', tambien: [] as string[] },
  {
    href: '/calculadoras',
    texto: 'Calculadoras',
    tambien: CALCULADORAS.map((c) => c.href).filter((h) => h !== '/' && h !== '/generador-dieta'),
  },
  { href: '/generador-dieta', texto: 'Tu dieta', tambien: [] as string[] },
  { href: '/guias', texto: 'Guías', tambien: ['/guias/'] },
  { href: '/estudios', texto: 'Estudios', tambien: ['/estudios/'] },
  { href: '/metodo', texto: 'Método', tambien: [] as string[] },
] as const;

/**
 * Estudios analizados (sección /estudios, tipo blog). Decisión de Enrique del
 * 20 dic 2026: en vez de un revisor con nombre, la autoridad sale de los
 * estudios: cada entrada analiza uno reciente (ficha, qué encontraron, qué NO
 * dice, qué significa para ti) y enlaza a divulgadores que lo hayan comentado,
 * solo si se ha comprobado. Más reciente primero.
 */
export const ESTUDIOS = [
  {
    href: '/estudios/cuanta-proteina-se-absorbe-en-una-comida',
    titulo: '¿Cuánta proteína se absorbe en una comida? El estudio de los 100 gramos',
    resumen:
      'Trommelen y colaboradores (2023) compararon 25 y 100 g de proteína tras entrenar. Qué encontraron, qué no demuestra y qué cambia en tu dieta.',
    icono: '🥛',
    tema: 'Nutrición',
    estudio: 'Cell Reports Medicine, 2023',
    publicado: '2026-12-20',
  },
] as const;

/** Categorías de las guías, en el orden en que salen en /guias. */
export const CATEGORIAS_GUIA = [
  { nombre: 'Nutrición', intro: 'Calorías, proteína, déficit y cómo comer alrededor del entrenamiento.' },
  { nombre: 'Entrenamiento', intro: 'Series, repeticiones, fallo y frecuencia: cuánto y cómo entrenar para ganar músculo.' },
] as const;

/**
 * Índice de guías. Fuente única: de aquí salen la página /guias, las tarjetas
 * de la portada y los enlaces entre guías. Añadir una guía es añadir una
 * línea aquí; el sitemap se genera solo a partir de las páginas.
 */
export const GUIAS = [
  {
    href: '/guias/cuanta-proteina-necesito-al-dia',
    categoria: 'Nutrición',
    titulo: 'Cuánta proteína necesito al día',
    resumen:
      'Tu cifra exacta según lo que pesas y lo que entrenas, con tabla para 60, 70, 80, 90 y 100 kg. Y por qué probablemente sea menos de lo que te han dicho.',
    icono: '🥩',
  },
  {
    href: '/guias/deficit-calorico-como-calcularlo',
    categoria: 'Nutrición',
    titulo: 'Déficit calórico: cómo calcularlo',
    resumen:
      'Cuántas calorías recortar, cómo saber si funciona, qué tocar cuando te estancas y por qué casi nadie llega al final de una definición.',
    icono: '📉',
  },
  {
    href: '/guias/proteina-de-los-alimentos',
    categoria: 'Nutrición',
    titulo: 'Proteína de los alimentos',
    resumen:
      'Tabla por 100 g y por unidad: huevo, pollo, atún, yogur griego… y el fallo de pesar en cocinado que descuadra los cálculos de casi todo el mundo.',
    icono: '📋',
  },
  {
    href: '/guias/proteina-mas-barata',
    categoria: 'Nutrición',
    titulo: 'La proteína más barata del supermercado',
    resumen:
      'Datos propios: 16 alimentos de Mercadona ordenados por lo que cuestan 100 g de proteína, con la cifra de la etiqueta de cada uno.',
    icono: '💶',
  },
  {
    href: '/guias/por-que-no-bajo-de-peso',
    categoria: 'Nutrición',
    titulo: 'Por qué no bajo de peso',
    resumen:
      'Cinco causas reales ordenadas por probabilidad, cómo comprobar si tu déficit existe de verdad y qué ajustar antes de recortar más calorías.',
    icono: '⚖️',
  },
  {
    href: '/guias/como-pesar-la-comida',
    categoria: 'Nutrición',
    titulo: 'Cómo pesar la comida',
    resumen:
      'En crudo o cocinado, qué merece la pena pesar y qué no, y cómo calcular con la mano cuando comes fuera de casa.',
    icono: '⚖️',
  },
  {
    href: '/guias/recomposicion-corporal',
    categoria: 'Nutrición',
    titulo: 'Recomposición corporal',
    resumen:
      'Perder grasa y ganar músculo a la vez: cuándo funciona de verdad, cómo estructurarlo y por qué la báscula no sirve para medirlo.',
    icono: '🔄',
  },
  {
    href: '/guias/volumen-limpio',
    categoria: 'Nutrición',
    titulo: 'Volumen limpio',
    resumen:
      'Cuántas calorías comer para ganar músculo sin acumular grasa, la diferencia real con el volumen sucio y cuándo hay que cortar.',
    icono: '📈',
  },
  {
    href: '/guias/cuantas-calorias-necesito-al-dia',
    categoria: 'Nutrición',
    titulo: 'Cuántas calorías necesito al día',
    resumen:
      'Tu cifra según peso, altura y actividad, con tabla por perfiles. La diferencia entre BMR y mantenimiento, y por qué ninguna fórmula acierta sin comprobarla.',
    icono: '🔢',
  },
  {
    href: '/guias/como-empezar-en-el-gimnasio',
    categoria: 'Entrenamiento',
    titulo: 'Cómo empezar en el gimnasio',
    resumen:
      'Expectativas realistas mes a mes, cómo comer desde el primer día y los cinco errores que hacen abandonar en tres semanas.',
    icono: '🏋️',
  },
  {
    href: '/guias/que-comer-antes-de-entrenar',
    categoria: 'Nutrición',
    titulo: 'Qué comer antes de entrenar',
    resumen:
      'Qué comer y cuánto tiempo antes según la hora de tu sesión, con ejemplos concretos, qué evitar y si merece la pena entrenar en ayunas.',
    icono: '🍽️',
  },
  {
    href: '/guias/suplementos-que-merecen-la-pena',
    categoria: 'Nutrición',
    titulo: 'Suplementos que merecen la pena',
    resumen:
      'Cuánta creatina tomar al día, cuánta proteína en polvo, cuánto omega 3 y si sirven los multivitamínicos. Con las dosis exactas y los mitos desmontados.',
    icono: '💊',
  },
  {
    href: '/guias/que-comer-despues-de-entrenar',
    categoria: 'Nutrición',
    titulo: 'Qué comer después de entrenar',
    resumen:
      'Proteína y carbohidratos, sin prisas: por qué la ventana anabólica de 30 minutos es un mito y cuánto margen tienes en realidad.',
    icono: '🥗',
  },
  // ── Entrenamiento ──────────────────────────────────────────
  // Salen del criterio de Enrique (entrevista de agosto de 2026). Todas
  // enlazan a /masa-muscular, que es la pagina que mas impresiones recibe y
  // la que menos contenido de entrenamiento tenia alrededor.
  {
    href: '/guias/cuantas-series-por-musculo',
    categoria: 'Entrenamiento',
    titulo: 'Cuántas series por músculo a la semana',
    resumen:
      'Dos series por ejercicio, tres si priorizas, y cinco días como techo. El criterio no es cuánto aguantas, sino de cuánto te recuperas.',
    icono: '📊',
  },
  {
    href: '/guias/cuantas-repeticiones-para-ganar-musculo',
    categoria: 'Entrenamiento',
    titulo: 'Cuántas repeticiones para ganar músculo',
    resumen:
      'El rango de 6 a 14 y por qué funciona: qué te cuesta bajar de ahí con cargas altas y por qué por encima cuesta medir la intensidad.',
    icono: '🔁',
  },
  {
    href: '/guias/entrenar-al-fallo-o-dejar-repeticiones',
    categoria: 'Entrenamiento',
    titulo: 'Entrenar al fallo o dejar repeticiones',
    resumen:
      'La variable que más pesa. Por qué un principiante debe ir al fallo y en qué ejercicios conviene quedarse en RIR 1.',
    icono: '🔥',
  },
  {
    href: '/guias/cuantas-veces-entrenar-cada-musculo',
    categoria: 'Entrenamiento',
    titulo: 'Cuántas veces entrenar cada músculo',
    resumen:
      'Frecuencia 2 como objetivo y por qué una vez por semana desaprovecha media semana. Qué rutina elegir según los días que tengas.',
    icono: '📅',
  },
  {
    href: '/guias/hacer-pesas-impide-crecer',
    categoria: 'Entrenamiento',
    titulo: '¿Hacer pesas impide crecer?',
    resumen:
      'Qué dicen los estudios sobre las pesas en la adolescencia, qué pasa con los cartílagos de crecimiento y cómo empezar con seguridad.',
    icono: '📏',
  },
  {
    href: '/guias/cuanto-tarda-en-notarse-el-gimnasio',
    categoria: 'Entrenamiento',
    titulo: 'Cuánto tarda en notarse el gimnasio',
    resumen:
      'Qué se nota a las dos semanas, al mes, a los tres meses y a los seis. Y qué revisar si a los tres meses no ves nada.',
    icono: '⏳',
  },
] as const;

/**
 * Enlaces del pie. "Contacto" bajó aquí al entrar el generador de dietas en el
 * menú: con siete elementos arriba, la barra se partía en tres líneas en móvil.
 * Sigue enlazado desde todas las páginas, que es lo que exige AdSense.
 */
export const NAV_LEGAL = [
  { href: '/sobre-nosotros', texto: 'Sobre nosotros' },
  { href: '/fuentes', texto: 'Fuentes' },
  { href: '/contacto', texto: 'Contacto' },
  { href: '/aviso-legal', texto: 'Aviso legal' },
  { href: '/privacidad', texto: 'Privacidad' },
  { href: '/cookies', texto: 'Cookies' },
] as const;
