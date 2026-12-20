import { getProduct, unitPrice } from '../data/products.js'
import { kitDiscountPct } from '../data/kits.js'

export const defaultSize = (product, preferred) => {
  if (preferred && product.sizes.some((s) => s.label === preferred && s.stock > 0)) return preferred
  return (product.sizes.find((s) => s.stock > 0) ?? product.sizes[0]).label
}

export const kitInitialSelection = (kit) =>
  kit.items.map((it) => {
    const product = getProduct(it.productId)
    return {
      productId: it.productId,
      on: !it.optional,
      optional: !!it.optional,
      qty: it.qty,
      size: defaultSize(product, it.size),
      color: product.colors[0].name,
    }
  })

export const kitTotals = (selection) => {
  const on = selection.filter((s) => s.on)
  const subtotal = on.reduce((a, s) => a + unitPrice(getProduct(s.productId), s.size) * s.qty, 0)
  const pct = kitDiscountPct(on.length)
  const discount = +(subtotal * pct / 100).toFixed(2)
  return { pieces: on.length, units: on.reduce((a, s) => a + s.qty, 0), subtotal, pct, discount, total: subtotal - discount }
}
