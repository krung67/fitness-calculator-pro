/**
 * Proteína por 100 g de los alimentos habituales.
 *
 * Fuente única para la guía /guias/proteina-de-los-alimentos y la calculadora
 * /proteina-por-alimento: si una cifra cambia aquí, cambia en las dos. Datos
 * verificados en septiembre de 2026 contra USDA FoodData Central (SR Legacy)
 * y BEDCA (berberechos, pan integral, queso manchego).
 */
/**
 * Valores de referencia habituales por 100 g de porción comestible.
 * Son aproximados: varían según el corte, la marca y la preparación, y por
 * eso la página insiste en comprobar la etiqueta. "crudo" marca los que se
 * pesan antes de cocinar, que es la principal fuente de error.
 */
export const TABLAS_PROTEINA = [
  {
    grupo: 'Carnes',
    nota: 'Valores en crudo. Al cocinarse pierden agua y la proteína se concentra.',
    items: [
      { nombre: 'Pechuga de pavo', g: 24 },
      { nombre: 'Pechuga de pollo', g: 22.5 },
      { nombre: 'Solomillo de ternera', g: 21 },
      { nombre: 'Lomo de cerdo', g: 21 },
      { nombre: 'Carne picada de ternera (5 % grasa)', g: 21 },
    ],
  },
  {
    grupo: 'Pescados y mariscos',
    nota: 'Valores en crudo.',
    items: [
      { nombre: 'Atún fresco', g: 23 },
      { nombre: 'Salmón', g: 20 },
      { nombre: 'Bacalao', g: 18 },
      { nombre: 'Gambas', g: 18 },
      { nombre: 'Merluza', g: 17 },
    ],
  },
  {
    grupo: 'Conservas',
    nota: 'Peso escurrido, sin el líquido.',
    items: [
      { nombre: 'Atún al natural', g: 25 },
      { nombre: 'Sardinas en aceite', g: 22 },
      { nombre: 'Berberechos', g: 11 },
    ],
  },
  {
    grupo: 'Huevos',
    nota: 'Sin cáscara.',
    items: [
      { nombre: 'Huevo entero', g: 12.5 },
      { nombre: 'Clara de huevo', g: 11 },
    ],
  },
  {
    grupo: 'Lácteos',
    nota: '',
    items: [
      { nombre: 'Queso manchego curado', g: 29 },
      { nombre: 'Requesón', g: 11 },
      { nombre: 'Queso batido 0 % / skyr', g: 10.5 },
      { nombre: 'Yogur griego natural', g: 9 },
      { nombre: 'Yogur natural', g: 3.5 },
      { nombre: 'Leche entera', g: 3.2 },
    ],
  },
  {
    grupo: 'Legumbres y vegetales',
    nota: 'Legumbres ya cocidas, salvo la soja texturizada, que se pesa seca.',
    items: [
      { nombre: 'Soja texturizada (en seco)', g: 50 },
      { nombre: 'Lentejas cocidas', g: 9 },
      { nombre: 'Garbanzos cocidos', g: 9 },
      { nombre: 'Tofu', g: 8 },
      { nombre: 'Alubias cocidas', g: 8 },
      { nombre: 'Guisantes', g: 5 },
    ],
  },
  {
    grupo: 'Cereales y frutos secos',
    nota: '',
    items: [
      { nombre: 'Cacahuetes', g: 26 },
      { nombre: 'Almendras', g: 21 },
      { nombre: 'Avena', g: 13 },
      { nombre: 'Pan integral', g: 11 },
      { nombre: 'Pasta cocida', g: 5 },
      { nombre: 'Arroz cocido', g: 2.7 },
    ],
  },
];
