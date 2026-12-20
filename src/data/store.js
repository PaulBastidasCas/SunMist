// Datos del negocio, envíos, club de puntos y pedidos de demostración.

export const BUSINESS = {
  name: 'SunMist',
  slogan: 'Equipamos todas tus aventuras',
  city: 'Quito, Ecuador',
  whatsapp: '593960130913',
  whatsappDisplay: '096 013 0913',
  instagram: 'sun_mist_ec',
  tiktok: 'sunmist',
}

// Costos referenciales por región; el negocio los ajusta.
export const FREE_SHIPPING_FROM = 150

export const PROVINCES = [
  { name: 'Pichincha', region: 'Quito y valles', cost: 3.5, days: '24–48 h' },
  { name: 'Imbabura', region: 'Sierra', cost: 5, days: '48 h' },
  { name: 'Carchi', region: 'Sierra', cost: 5, days: '48–72 h' },
  { name: 'Cotopaxi', region: 'Sierra', cost: 5, days: '48 h' },
  { name: 'Tungurahua', region: 'Sierra', cost: 5, days: '48 h' },
  { name: 'Chimborazo', region: 'Sierra', cost: 5, days: '48 h' },
  { name: 'Bolívar', region: 'Sierra', cost: 5, days: '48–72 h' },
  { name: 'Cañar', region: 'Sierra', cost: 5, days: '48–72 h' },
  { name: 'Azuay', region: 'Sierra', cost: 5, days: '48 h' },
  { name: 'Loja', region: 'Sierra', cost: 5.5, days: '48–72 h' },
  { name: 'Guayas', region: 'Costa', cost: 6, days: '48 h' },
  { name: 'Manabí', region: 'Costa', cost: 6, days: '48–72 h' },
  { name: 'El Oro', region: 'Costa', cost: 6, days: '48–72 h' },
  { name: 'Los Ríos', region: 'Costa', cost: 6, days: '48–72 h' },
  { name: 'Santa Elena', region: 'Costa', cost: 6, days: '48–72 h' },
  { name: 'Esmeraldas', region: 'Costa', cost: 6, days: '48–72 h' },
  { name: 'Santo Domingo de los Tsáchilas', region: 'Costa', cost: 5.5, days: '48 h' },
  { name: 'Napo', region: 'Amazonía', cost: 7, days: '72 h' },
  { name: 'Pastaza', region: 'Amazonía', cost: 7, days: '72 h' },
  { name: 'Morona Santiago', region: 'Amazonía', cost: 7, days: '72 h' },
  { name: 'Zamora Chinchipe', region: 'Amazonía', cost: 7, days: '72 h' },
  { name: 'Sucumbíos', region: 'Amazonía', cost: 7, days: '72 h' },
  { name: 'Orellana', region: 'Amazonía', cost: 7, days: '72 h' },
  { name: 'Galápagos', region: 'Insular', cost: 15, days: '5–7 días' },
]

export const PICKUP = { name: 'Retiro en Quito', cost: 0, days: 'Coordinado por WhatsApp' }

// Club Cumbre: 1 punto por cada dólar. Los niveles se nombran como los tramos de una ascensión.
export const LEVELS = [
  { id: 'base', name: 'Campamento base', min: 0, altitude: '3.800 m', perks: ['1 punto por cada $1', 'Canje de puntos desde 100'] },
  { id: 'refugio', name: 'Refugio', min: 400, altitude: '4.864 m', perks: ['1,2 puntos por cada $1', 'Envío gratis desde $100', 'Acceso anticipado a nuevos lotes'] },
  { id: 'cumbre', name: 'Cumbre', min: 1000, altitude: '5.897 m', perks: ['1,5 puntos por cada $1', 'Envío gratis siempre', 'Asesoría de equipo personalizada'] },
]

export const levelFor = (lifetime) => [...LEVELS].reverse().find((l) => lifetime >= l.min)
export const nextLevel = (lifetime) => LEVELS.find((l) => l.min > lifetime)
export const multiplierFor = (lifetime) => ({ base: 1, refugio: 1.2, cumbre: 1.5 })[levelFor(lifetime).id]

export const REWARDS = [
  { id: 'r5', points: 100, value: 5, label: '$5 de descuento' },
  { id: 'r12', points: 220, value: 12, label: '$12 de descuento' },
  { id: 'r20', points: 350, value: 20, label: '$20 de descuento' },
]

export const DESTINATIONS = [
  { name: 'Cotopaxi', altitude: '5.897 m', kit: 'alta-montana' },
  { name: 'Cayambe', altitude: '5.790 m', kit: 'alta-montana' },
  { name: 'Chimborazo', altitude: '6.263 m', kit: 'alta-montana' },
  { name: 'Iliniza Norte', altitude: '5.126 m', kit: 'alta-montana' },
  { name: 'Rucu Pichincha', altitude: '4.698 m', kit: 'trekking' },
  { name: 'Imbabura', altitude: '4.630 m', kit: 'trekking' },
  { name: 'Fuya Fuya', altitude: '4.263 m', kit: 'trekking' },
  { name: 'Quilotoa', altitude: '3.914 m', kit: 'trekking' },
  { name: 'Ilaló (trail)', altitude: '3.185 m', kit: 'trail' },
  { name: 'Cojitambo (escalada)', altitude: '3.076 m', kit: 'escalada' },
]

// Ventana en la que se activan los puntos dobles antes de una salida registrada.
export const DOUBLE_POINTS_DAYS = 14

export const TRACK_STEPS = [
  { id: 'recibido', label: 'Pedido recibido', detail: 'Tu pedido llegó a SunMist.' },
  { id: 'pago', label: 'Pago verificado', detail: 'Confirmamos tu pago.' },
  { id: 'empacado', label: 'Empacado en Quito', detail: 'Revisamos tallas y empacamos tu equipo.' },
  { id: 'transito', label: 'En tránsito', detail: 'Tu paquete viaja con el courier.' },
  { id: 'ciudad', label: 'En tu ciudad', detail: 'Salió a reparto en tu ciudad.' },
  { id: 'entregado', label: 'Entregado', detail: '¡Listo para la montaña!' },
]

const hoursAgo = (h) => new Date(Date.now() - h * 3600 * 1000).toISOString()

// Guías de ejemplo para probar el seguimiento sin hacer una compra.
export const DEMO_ORDERS = [
  {
    code: 'SM-24817',
    createdAt: hoursAgo(40),
    customer: { name: 'Andrea V.', city: 'Cuenca', province: 'Azuay' },
    courier: 'Servientrega',
    guide: '1029384756',
    status: 3,
    history: [hoursAgo(40), hoursAgo(38), hoursAgo(20), hoursAgo(6)],
    items: [
      { name: 'Casco Meteor', variant: 'Celeste glaciar · M/L', qty: 1, price: 139 },
      { name: 'Piolet Glacier', variant: '68 cm', qty: 1, price: 99 },
    ],
    eta: 'Mañana, antes de las 18:00',
  },
  {
    code: 'SM-24790',
    createdAt: hoursAgo(96),
    customer: { name: 'Carlos M.', city: 'Guayaquil', province: 'Guayas' },
    courier: 'Servientrega',
    guide: '1029381120',
    status: 5,
    history: [hoursAgo(96), hoursAgo(95), hoursAgo(80), hoursAgo(70), hoursAgo(54), hoursAgo(50)],
    items: [{ name: 'Chaleco de hidratación 5 L', variant: 'Rojo · S/M', qty: 1, price: 49 }],
    eta: 'Entregado',
  },
  {
    code: 'SM-24833',
    createdAt: hoursAgo(3),
    customer: { name: 'Gabriela R.', city: 'Quito', province: 'Pichincha' },
    courier: 'Entrega propia SunMist',
    guide: '—',
    status: 1,
    history: [hoursAgo(3), hoursAgo(2)],
    items: [
      { name: 'Mochila de trekking', variant: 'Morado · 32 L', qty: 1, price: 59 },
      { name: 'Gorro de lana', variant: 'Rojo', qty: 2, price: 16 },
    ],
    eta: 'Hoy o mañana',
  },
]
