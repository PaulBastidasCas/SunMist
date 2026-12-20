// Kits por actividad. Cada pieza se puede quitar, cambiar de talla o color, y se suma al pedido.
// Descuento por kit: 3–4 piezas del mismo kit = 5 %, 5 o más = 10 %.

export const KIT_TIERS = [
  { min: 5, pct: 10 },
  { min: 3, pct: 5 },
]

export const kitDiscountPct = (pieces) => KIT_TIERS.find((t) => pieces >= t.min)?.pct ?? 0

export const KITS = [
  {
    id: 'escalada',
    name: 'Escalada',
    tagline: 'Roca, gimnasio y vía ferrata',
    accent: '#D9541E',
    routes: ['Cojitambo', 'Rumipamba', 'La Cantera de Guápulo'],
    profile: [0, 18, 26, 58, 64, 92, 88, 100],
    intro: 'Lo necesario para tu primera cordada o para renovar el equipo de siempre.',
    items: [
      { productId: 'boreo', qty: 1 },
      { productId: 'corax-lt', qty: 1 },
      { productId: 'reverso', qty: 1 },
      { productId: 'smd', qty: 2 },
      { productId: 'tikka', qty: 1, optional: true },
    ],
  },
  {
    id: 'alta-montana',
    name: 'Alta montaña',
    tagline: 'Glaciar y cumbres sobre los 5.000 m',
    accent: '#8FB8C4',
    routes: ['Cotopaxi', 'Cayambe', 'Chimborazo'],
    profile: [0, 22, 30, 41, 55, 72, 86, 100],
    intro: 'Para el ataque de cumbre que empieza a medianoche y termina sobre el glaciar.',
    items: [
      { productId: 'meteor', qty: 1 },
      { productId: 'glacier', qty: 1 },
      { productId: 'tikka-core', qty: 1 },
      { productId: 'chompa', qty: 1 },
      { productId: 'gafas', qty: 1 },
      { productId: 'saco-alpine', qty: 1, optional: true },
      { productId: 'gorro', qty: 1, optional: true },
    ],
  },
  {
    id: 'trekking',
    name: 'Trekking',
    tagline: 'Páramo, lagunas y travesías',
    accent: '#7C8A5A',
    routes: ['Rucu Pichincha', 'Fuya Fuya', 'Quilotoa'],
    profile: [0, 12, 30, 34, 52, 48, 70, 76],
    intro: 'Camina cómodo de la laguna al mirador, con abrigo para el clima cambiante del páramo.',
    items: [
      { productId: 'mochila-trek', qty: 1, size: '32 L' },
      { productId: 'bastones', qty: 1 },
      { productId: 'chompa', qty: 1 },
      { productId: 'tikka', qty: 1 },
      { productId: 'gorro', qty: 1 },
      { productId: 'saco-trek', qty: 1, optional: true },
    ],
  },
  {
    id: 'trail',
    name: 'Trail running',
    tagline: 'Senderos rápidos y carreras de montaña',
    accent: '#C9962F',
    routes: ['Ilaló', 'Pasochoa', 'Ruta de las Cascadas'],
    profile: [0, 34, 20, 56, 38, 74, 50, 88],
    intro: 'Ligero, estable e hidratado: todo lo que pide un fondo largo por la montaña.',
    items: [
      { productId: 'chaleco', qty: 1 },
      { productId: 'bastones', qty: 1 },
      { productId: 'gafas', qty: 1 },
      { productId: 'tikka-core', qty: 1, optional: true },
      { productId: 'cangurera', qty: 1, optional: true },
    ],
  },
]

export const getKit = (id) => KITS.find((k) => k.id === id)
