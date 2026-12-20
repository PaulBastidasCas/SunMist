import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../context/StoreContext.jsx'
import { FREE_SHIPPING_FROM } from '../data/store.js'
import { getKit, kitDiscountPct } from '../data/kits.js'
import { money } from '../lib/format.js'
import ProductArt from './ProductArt.jsx'
import QtyStepper from './QtyStepper.jsx'
import { IconClose, IconStar, IconTrash } from './Icons.jsx'

export default function CartDrawer() {
  const { cartOpen, setCartOpen, summary, updateQty, removeItem, pointsFor } = useStore()
  const navigate = useNavigate()

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setCartOpen(false)
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = cartOpen ? 'hidden' : ''
    return () => window.removeEventListener('keydown', onKey)
  }, [cartOpen, setCartOpen])

  const remaining = Math.max(0, FREE_SHIPPING_FROM - summary.total)
  const progress = Math.min(100, (summary.total / FREE_SHIPPING_FROM) * 100)

  // Agrupa las líneas: primero cada kit, luego las piezas sueltas.
  const groups = {}
  summary.lines.forEach((l) => { (groups[l.kitId ?? '_'] ??= []).push(l) })
  const order = Object.keys(groups).sort((a, b) => (a === '_' ? 1 : b === '_' ? -1 : 0))

  return (
    <>
      <div className={`scrim ${cartOpen ? 'show' : ''}`} onClick={() => setCartOpen(false)} />
      <aside className={`drawer ${cartOpen ? 'open' : ''}`} aria-label="Tu pedido" aria-hidden={!cartOpen}>
        <div className="drawer-head">
          <div>
            <span className="eyebrow">Tu pedido</span>
            <h3>{summary.count ? `${summary.count} ${summary.count === 1 ? 'pieza' : 'piezas'}` : 'Aún vacío'}</h3>
          </div>
          <button className="icon-btn" aria-label="Cerrar carrito" onClick={() => setCartOpen(false)}><IconClose /></button>
        </div>

        {summary.count === 0 ? (
          <div className="drawer-empty">
            <ProductArt type="backpack" color="var(--paper-3)" title="Mochila vacía" />
            <p>Quien sale a una ruta casi nunca lleva una sola cosa. Empieza por un kit y ajusta cada pieza.</p>
            <Link className="btn btn-primary" to="/kits" onClick={() => setCartOpen(false)}>Ver kits por actividad</Link>
            <Link className="btn btn-ghost" to="/catalogo" onClick={() => setCartOpen(false)}>Explorar catálogo</Link>
          </div>
        ) : (
          <>
            <div className="ship-meter">
              {remaining > 0
                ? <span>Te faltan <b>{money(remaining)}</b> para el envío gratis</span>
                : <span><b>Envío gratis</b> desbloqueado</span>}
              <div className="meter"><i style={{ width: `${progress}%` }} /></div>
            </div>

            <div className="drawer-body">
              {order.map((gid) => {
                const kit = gid !== '_' ? getKit(gid) : null
                const pieces = new Set(groups[gid].map((l) => l.productId)).size
                const pct = kit ? kitDiscountPct(pieces) : 0
                return (
                  <section key={gid} className="cart-group">
                    <header className="cart-group-head">
                      {kit ? (
                        <>
                          <span className="kit-dot" style={{ background: kit.accent }} />
                          <span>Kit {kit.name}</span>
                          <span className="mono muted">{pieces} piezas{pct ? ` · −${pct}%` : pieces < 3 ? ` · ${3 - pieces} más para −5%` : ''}</span>
                        </>
                      ) : <span>Piezas sueltas</span>}
                    </header>
                    {groups[gid].map((l) => (
                      <div className="cart-line" key={l.key}>
                        <Link to={`/producto/${l.product.slug}`} className="cart-thumb" onClick={() => setCartOpen(false)}>
                          <ProductArt type={l.product.art} color={l.product.colors.find((c) => c.name === l.color)?.hex} title={l.product.name} />
                        </Link>
                        <div className="cart-info">
                          <span className="mono brand-label">{l.product.brand}</span>
                          <strong>{l.product.name}</strong>
                          <span className="muted small">{[l.color, l.size !== 'Única' && l.size].filter(Boolean).join(' · ')}</span>
                          <div className="cart-line-foot">
                            <QtyStepper value={l.qty} onChange={(v) => updateQty(l.key, v)} small />
                            <button className="icon-btn subtle" aria-label={`Quitar ${l.product.name}`} onClick={() => removeItem(l.key)}><IconTrash width={17} height={17} /></button>
                          </div>
                        </div>
                        <span className="cart-price">{money(l.total)}</span>
                      </div>
                    ))}
                  </section>
                )
              })}
            </div>

            <div className="drawer-foot">
              <div className="row"><span>Subtotal</span><span>{money(summary.subtotal)}</span></div>
              {summary.kitDiscounts.map((d) => (
                <div className="row accent" key={d.kitId}><span>Descuento kit {d.name} (−{d.pct}%)</span><span>−{money(d.amount)}</span></div>
              ))}
              <div className="row total"><span>Total</span><span>{money(summary.total)}</span></div>
              <div className="row points"><span><IconStar width={14} height={14} /> Sumas al Club Cumbre</span><span>+{pointsFor(summary.total)} pts</span></div>
              <button className="btn btn-primary btn-block" onClick={() => { setCartOpen(false); navigate('/checkout') }}>Continuar con el pedido</button>
              <p className="tiny muted center">El envío se calcula según tu provincia en el siguiente paso.</p>
            </div>
          </>
        )}
      </aside>
    </>
  )
}
