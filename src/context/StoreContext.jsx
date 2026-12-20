import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { getProduct, unitPrice } from '../data/products.js'
import { getKit, kitDiscountPct } from '../data/kits.js'
import {
  DEMO_ORDERS, DOUBLE_POINTS_DAYS, FREE_SHIPPING_FROM, LEVELS, levelFor, multiplierFor, TRACK_STEPS,
} from '../data/store.js'
import { daysUntil } from '../lib/format.js'

const StoreContext = createContext(null)
const KEY = 'sunmist-demo-v2'

const seedClub = () => ({
  balance: 320,
  lifetime: 320,
  history: [
    { date: '2026-11-28', label: 'Compra SM-24512 · Kit trekking', points: 219 },
    { date: '2026-10-14', label: 'Compra SM-24130 · Gafas Shield', points: 35 },
    { date: '2026-09-20', label: 'Compra SM-23988 · Gorro de lana', points: 16 },
    { date: '2026-09-02', label: 'Bienvenida al Club Cumbre', points: 50 },
  ],
  outing: null,
})

const load = () => {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return JSON.parse(raw)
  } catch { /* almacenamiento no disponible */ }
  return null
}

const lineKey = (l) => [l.productId, l.size, l.color, l.kitId ?? ''].join('|')

export function computeCart(cart) {
  const lines = cart
    .map((l) => {
      const product = getProduct(l.productId)
      if (!product) return null
      const price = unitPrice(product, l.size)
      return { ...l, product, price, total: price * l.qty }
    })
    .filter(Boolean)

  const subtotal = lines.reduce((a, l) => a + l.total, 0)

  // Descuento por kit: se calcula sobre las piezas distintas de cada kit.
  const byKit = {}
  lines.forEach((l) => {
    if (!l.kitId) return
    byKit[l.kitId] ??= { pieces: new Set(), amount: 0 }
    byKit[l.kitId].pieces.add(l.productId)
    byKit[l.kitId].amount += l.total
  })
  const kitDiscounts = Object.entries(byKit)
    .map(([kitId, g]) => {
      const pct = kitDiscountPct(g.pieces.size)
      return { kitId, name: getKit(kitId)?.name ?? kitId, pieces: g.pieces.size, pct, amount: +(g.amount * pct / 100).toFixed(2) }
    })
    .filter((d) => d.pct > 0)
  const discount = kitDiscounts.reduce((a, d) => a + d.amount, 0)
  const count = lines.reduce((a, l) => a + l.qty, 0)
  return { lines, subtotal, kitDiscounts, discount, total: subtotal - discount, count }
}

export function StoreProvider({ children }) {
  const saved = load()
  const [cart, setCart] = useState(saved?.cart ?? [])
  const [club, setClub] = useState(saved?.club ?? seedClub())
  const [orders, setOrders] = useState(saved?.orders ?? [])
  const [cartOpen, setCartOpen] = useState(false)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify({ cart, club, orders })) } catch { /* sin almacenamiento */ }
  }, [cart, club, orders])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 3200)
    return () => clearTimeout(t)
  }, [toast])

  const notify = useCallback((message, action) => setToast({ message, action, id: Date.now() }), [])

  const addItems = useCallback((items, kitId) => {
    setCart((prev) => {
      let next = prev.map((l) => ({ ...l }))
      items.forEach((it) => {
        const line = { productId: it.productId, size: it.size, color: it.color, qty: it.qty ?? 1, kitId: kitId ?? null }
        const key = lineKey(line)
        if (next.some((l) => l.key === key)) next = next.map((l) => (l.key === key ? { ...l, qty: l.qty + line.qty } : l))
        else next = [...next, { ...line, key }]
      })
      return next
    })
  }, [])

  const updateQty = useCallback((key, qty) => {
    setCart((prev) => prev.flatMap((l) => (l.key !== key ? [l] : qty <= 0 ? [] : [{ ...l, qty }])))
  }, [])

  const removeItem = useCallback((key) => setCart((prev) => prev.filter((l) => l.key !== key)), [])

  const summary = useMemo(() => computeCart(cart), [cart])

  const outingDays = club.outing ? daysUntil(club.outing.date) : null
  const doublePoints = outingDays !== null && outingDays >= 0 && outingDays <= DOUBLE_POINTS_DAYS
  const level = levelFor(club.lifetime)
  const multiplier = multiplierFor(club.lifetime) * (doublePoints ? 2 : 1)

  const shippingFor = useCallback((option, amount) => {
    if (!option) return 0
    if (option.cost === 0) return 0
    if (amount >= FREE_SHIPPING_FROM) return 0
    if (level.id === 'cumbre') return 0
    if (level.id === 'refugio' && amount >= 100) return 0
    return option.cost
  }, [level.id])

  const pointsFor = useCallback((amount) => Math.floor(amount * multiplier), [multiplier])

  const placeOrder = useCallback(({ customer, shipping, payment, reward }) => {
    const s = computeCart(cart)
    const redeem = reward?.value ?? 0
    const base = Math.max(0, s.total - redeem)
    const shippingCost = shippingFor(shipping, s.total)
    const earned = Math.floor(base * multiplier)
    const code = 'SM-' + String(25000 + Math.floor(Math.random() * 9000))
    const now = new Date().toISOString()
    const order = {
      code,
      createdAt: now,
      customer,
      payment,
      shipping: { ...shipping, cost: shippingCost },
      courier: shipping.cost === 0 ? 'Retiro en Quito' : customer.province === 'Pichincha' ? 'Entrega propia SunMist' : 'Servientrega',
      guide: shipping.cost === 0 ? '—' : String(1029000000 + Math.floor(Math.random() * 999999)),
      status: 0,
      history: [now],
      items: s.lines.map((l) => ({
        name: l.product.name, brand: l.product.brand,
        variant: [l.color, l.size !== 'Única' ? l.size : null].filter(Boolean).join(' · '),
        qty: l.qty, price: l.price, kit: l.kitId ? getKit(l.kitId)?.name : null,
      })),
      kitDiscounts: s.kitDiscounts,
      subtotal: s.subtotal,
      discount: s.discount,
      redeem,
      total: base + shippingCost,
      earned,
      doublePoints,
      eta: shipping.days,
    }
    setOrders((prev) => [order, ...prev])
    setClub((c) => ({
      ...c,
      balance: c.balance - (reward?.points ?? 0) + earned,
      lifetime: c.lifetime + earned,
      history: [
        { date: now.slice(0, 10), label: `Compra ${code}${doublePoints ? ' · puntos dobles' : ''}`, points: earned },
        ...(reward ? [{ date: now.slice(0, 10), label: `Canje: ${reward.label}`, points: -reward.points }] : []),
        ...c.history,
      ],
    }))
    setCart([])
    return order
  }, [cart, multiplier, doublePoints, shippingFor])

  const findOrder = useCallback((code) => {
    const c = code.trim().toUpperCase()
    return orders.find((o) => o.code === c) ?? DEMO_ORDERS.find((o) => o.code === c) ?? null
  }, [orders])

  // Simula la acción del negocio de avanzar el estado de un pedido desde su panel.
  const advanceOrder = useCallback((code) => {
    setOrders((prev) => prev.map((o) => (o.code !== code || o.status >= TRACK_STEPS.length - 1
      ? o
      : { ...o, status: o.status + 1, history: [...o.history, new Date().toISOString()] })))
  }, [])

  const setOuting = useCallback((outing) => setClub((c) => ({ ...c, outing })), [])

  const resetDemo = useCallback(() => {
    setCart([]); setOrders([]); setClub(seedClub())
    notify('Demostración reiniciada')
  }, [notify])

  const value = {
    cart, summary, addItems, updateQty, removeItem,
    cartOpen, setCartOpen, toast, notify, setToast,
    club, level, levels: LEVELS, multiplier, doublePoints, outingDays, setOuting, pointsFor,
    orders, placeOrder, findOrder, advanceOrder, shippingFor, resetDemo,
  }
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export const useStore = () => useContext(StoreContext)
