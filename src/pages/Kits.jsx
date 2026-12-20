import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useStore } from '../context/StoreContext.jsx'
import { getKit, KIT_TIERS, KITS } from '../data/kits.js'
import { getProduct, unitPrice } from '../data/products.js'
import { kitInitialSelection, kitTotals } from '../lib/kit.js'
import { money, moneyShort } from '../lib/format.js'
import { ElevationProfile, SizePicker, Swatches } from '../components/Product.jsx'
import ProductArt from '../components/ProductArt.jsx'
import QtyStepper from '../components/QtyStepper.jsx'
import Topo from '../components/Topo.jsx'
import { IconBack, IconCheck, IconStar } from '../components/Icons.jsx'
import NotFound from './NotFound.jsx'

export function KitsIndex() {
  return (
    <div className="container page">
      <div className="page-head">
        <span className="eyebrow">Kits por actividad</span>
        <h1>Arma tu equipo completo</h1>
        <p className="muted lead-dark">Cada kit trae las piezas que recomendamos para la actividad. Quita lo que ya tienes, ajusta tallas y colores, y todo se suma a tu pedido.</p>
      </div>
      <div className="tier-note">
        {KIT_TIERS.slice().reverse().map((t) => <span key={t.min}><b>−{t.pct}%</b> desde {t.min} piezas del mismo kit</span>)}
      </div>
      <div className="kits-list">
        {KITS.map((k) => {
          const sel = kitInitialSelection(k)
          const t = kitTotals(sel)
          return (
            <Link to={`/kits/${k.id}`} key={k.id} className="kit-row" style={{ '--kit': k.accent }}>
              <div className="kit-row-main">
                <span className="mono muted small">{k.routes.join(' · ')}</span>
                <h2>{k.name}</h2>
                <p className="muted">{k.intro}</p>
                <div className="kit-row-thumbs">
                  {k.items.map((it) => {
                    const p = getProduct(it.productId)
                    return <span key={it.productId} className={`thumb ${it.optional ? 'opt' : ''}`} title={p.name}><ProductArt type={p.art} color={p.colors[0].hex} title={p.name} /></span>
                  })}
                </div>
              </div>
              <div className="kit-row-side">
                <ElevationProfile points={k.profile} color={k.accent} />
                <span className="mono small muted">{t.pieces} piezas base{k.items.length > t.pieces ? ` + ${k.items.length - t.pieces} opcionales` : ''}</span>
                <strong className="kit-price">{moneyShort(Math.round(t.total))}</strong>
                {t.discount > 0 && <span className="small"><s className="muted">{money(t.subtotal)}</s> · ahorras {money(t.discount)}</span>}
                <span className="btn btn-primary btn-sm">Personalizar kit</span>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

export function KitBuilder() {
  const { id } = useParams()
  const kit = getKit(id)
  if (!kit) return <NotFound />
  return <Builder key={kit.id} kit={kit} />
}

function Builder({ kit }) {
  const { addItems, setCartOpen, pointsFor } = useStore()
  const navigate = useNavigate()
  const [sel, setSel] = useState(() => kitInitialSelection(kit))
  const t = useMemo(() => kitTotals(sel), [sel])
  const nextTier = KIT_TIERS.slice().reverse().find((tier) => tier.min > t.pieces)

  const patch = (i, data) => setSel((prev) => prev.map((s, j) => (j === i ? { ...s, ...data } : s)))

  const addAll = () => {
    const items = sel.filter((s) => s.on).map(({ productId, size, color, qty }) => ({ productId, size, color, qty }))
    addItems(items, kit.id)
    setCartOpen(true)
  }

  return (
    <>
      <section className="kit-hero" style={{ '--kit': kit.accent }}>
        <Topo className="hero-topo" peaks={[[70, 40, kit.profile[3]], [10, 90, 2]]} rings={12} />
        <div className="container kit-hero-inner">
          <button className="crumb-btn" onClick={() => navigate('/kits')}><IconBack width={15} height={15} /> Todos los kits</button>
          <span className="eyebrow light">Kit · {kit.tagline}</span>
          <h1 className="display-sm">{kit.name}</h1>
          <p className="lead">{kit.intro}</p>
          <span className="mono small routes">Pensado para: {kit.routes.join(' · ')}</span>
          <ElevationProfile points={kit.profile} color={kit.accent} className="kit-hero-profile" />
        </div>
      </section>

      <div className="container builder">
        <div className="builder-list">
          <div className="builder-head">
            <h2>Piezas del kit</h2>
            <span className="muted small">Marca o desmarca cada pieza. Las opcionales vienen sin marcar.</span>
          </div>
          {sel.map((s, i) => {
            const p = getProduct(s.productId)
            const hex = p.colors.find((c) => c.name === s.color)?.hex
            return (
              <article key={s.productId} className={`piece ${s.on ? 'on' : ''}`}>
                <label className="piece-toggle">
                  <input type="checkbox" checked={s.on} onChange={() => patch(i, { on: !s.on })} />
                  <span className="box">{s.on && <IconCheck width={15} height={15} />}</span>
                  <span className="sr-only">Incluir {p.name}</span>
                </label>
                <div className="piece-art"><ProductArt type={p.art} color={hex} title={p.name} /></div>
                <div className="piece-body">
                  <div className="piece-title">
                    <div>
                      <span className="mono brand-label">{p.brand}{s.optional ? ' · opcional' : ''}</span>
                      <h3><Link to={`/producto/${p.slug}`}>{p.name}</Link></h3>
                    </div>
                    <strong className="piece-price">{money(unitPrice(p, s.size) * s.qty)}</strong>
                  </div>
                  {s.on && (
                    <div className="piece-options">
                      {p.colors.length > 1 && <Swatches colors={p.colors} value={s.color} onChange={(v) => patch(i, { color: v })} name={`c-${p.id}`} />}
                      {p.sizes.length > 1 && <SizePicker sizes={p.sizes} value={s.size} onChange={(v) => patch(i, { size: v })} name={`s-${p.id}`} compact />}
                      <QtyStepper value={s.qty} onChange={(v) => patch(i, { qty: v })} min={1} max={6} small />
                    </div>
                  )}
                </div>
              </article>
            )
          })}
        </div>

        <aside className="builder-summary">
          <div className="summary-card">
            <span className="eyebrow">Resumen del kit</span>
            <div className="summary-big">
              <strong>{money(t.total)}</strong>
              <span className="muted">{t.pieces} piezas · {t.units} unidades</span>
            </div>
            <div className="row"><span>Subtotal</span><span>{money(t.subtotal)}</span></div>
            <div className="row accent"><span>Descuento kit {t.pct ? `(−${t.pct}%)` : ''}</span><span>{t.discount ? `−${money(t.discount)}` : '—'}</span></div>
            <div className="row points"><span><IconStar width={14} height={14} /> Puntos Club Cumbre</span><span>+{pointsFor(t.total)}</span></div>
            {nextTier && t.pieces > 0 && (
              <p className="tier-hint">Agrega {nextTier.min - t.pieces} {nextTier.min - t.pieces === 1 ? 'pieza' : 'piezas'} más y obtienes <b>−{nextTier.pct}%</b> en todo el kit.</p>
            )}
            <button className="btn btn-primary btn-block" disabled={!t.pieces} onClick={addAll}>
              Agregar {t.pieces} {t.pieces === 1 ? 'pieza' : 'piezas'} al pedido
            </button>
            <p className="tiny muted">El descuento se mantiene en el carrito mientras conserves 3 o más piezas del kit.</p>
          </div>
        </aside>
      </div>

      <div className="builder-mobile-bar">
        <div><strong>{money(t.total)}</strong><span className="tiny muted"> · {t.pieces} piezas{t.pct ? ` · −${t.pct}%` : ''}</span></div>
        <button className="btn btn-primary btn-sm" disabled={!t.pieces} onClick={addAll}>Agregar al pedido</button>
      </div>
    </>
  )
}
