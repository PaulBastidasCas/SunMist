import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useStore } from '../context/StoreContext.jsx'
import { activityName, categoryName, getProductBySlug, PRODUCTS, unitPrice } from '../data/products.js'
import { KITS } from '../data/kits.js'
import { BUSINESS, FREE_SHIPPING_FROM } from '../data/store.js'
import { defaultSize } from '../lib/kit.js'
import { money } from '../lib/format.js'
import { ProductCard, ProductVisual, SizeGuideModal, SizePicker, Swatches } from '../components/Product.jsx'
import QtyStepper from '../components/QtyStepper.jsx'
import Topo from '../components/Topo.jsx'
import { IconBack, IconChat, IconCheck, IconRuler, IconShield, IconStar, IconTruck } from '../components/Icons.jsx'
import NotFound from './NotFound.jsx'

export default function ProductPage() {
  const { slug } = useParams()
  const product = getProductBySlug(slug)
  if (!product) return <NotFound />
  return <ProductDetail key={product.id} product={product} />
}

function ProductDetail({ product }) {
  const { addItems, notify, setCartOpen, pointsFor } = useStore()
  const [color, setColor] = useState(product.colors[0].name)
  const [size, setSize] = useState(defaultSize(product))
  const [qty, setQty] = useState(1)
  const [guide, setGuide] = useState(false)
  const [tab, setTab] = useState('specs')

  const price = unitPrice(product, size)
  const sizeObj = product.sizes.find((s) => s.label === size)
  const soldOut = product.sizes.every((s) => s.stock === 0)
  const kits = KITS.filter((k) => k.items.some((i) => i.productId === product.id))
  const related = PRODUCTS.filter((p) => p.id !== product.id && (p.category === product.category || p.activities.some((a) => product.activities.includes(a)))).slice(0, 4)

  const waText = encodeURIComponent(`Hola SunMist, quisiera información sobre ${product.brand} ${product.name} (${color}${size !== 'Única' ? `, talla ${size}` : ''}).`)

  const add = () => {
    addItems([{ productId: product.id, size, color, qty }])
    notify(`${product.name} agregado a tu pedido`, { label: 'Ver pedido', onClick: () => setCartOpen(true) })
  }

  return (
    <div className="container page">
      <nav className="crumbs" aria-label="Ruta">
        <Link to="/catalogo"><IconBack width={15} height={15} /> Catálogo</Link>
        <span>/</span>
        <Link to={`/catalogo?cat=${product.category}`}>{categoryName(product.category)}</Link>
      </nav>

      <div className="pdp">
        <div className="pdp-media">
          <Topo className="pdp-topo" peaks={[[60, 45, 4]]} rings={12} spacing={30} />
          <ProductVisual product={product} colorName={color} className="pdp-art" />
          <span className="pdp-color mono">{color}</span>
          <p className="pdp-photo-note">Ilustración de referencia · aquí van las fotografías reales de cada lote</p>
        </div>

        <div className="pdp-info">
          <span className="mono brand-label">{product.brand}</span>
          <h1>{product.name}</h1>
          <p className="pdp-summary">{product.summary}</p>
          <div className="pdp-price">
            <strong>{money(price)}</strong>
            <span className="points-earn"><IconStar width={14} height={14} /> +{pointsFor(price * qty)} pts Club Cumbre</span>
          </div>

          {product.colors.length > 1 && (
            <div className="field">
              <div className="field-label"><span>Color</span><span className="muted">{color}</span></div>
              <Swatches colors={product.colors} value={color} onChange={setColor} />
            </div>
          )}

          {product.sizes.length > 1 && (
            <div className="field">
              <div className="field-label">
                <span>{product.category === 'mochilas' ? 'Capacidad' : product.category === 'piolets' ? 'Largo' : 'Talla'}</span>
                {product.sizeGuide && <button className="link-btn" onClick={() => setGuide(true)}><IconRuler width={15} height={15} /> Guía de tallas</button>}
              </div>
              <SizePicker sizes={product.sizes} value={size} onChange={setSize} />
            </div>
          )}

          <div className="pdp-buy">
            <QtyStepper value={qty} onChange={setQty} min={1} max={Math.max(1, sizeObj?.stock ?? 1)} />
            <button className="btn btn-primary grow" onClick={add} disabled={soldOut || !sizeObj?.stock}>
              {soldOut ? 'Agotado' : `Agregar al pedido · ${money(price * qty)}`}
            </button>
          </div>
          <a className="btn btn-ghost btn-block" href={`https://wa.me/${BUSINESS.whatsapp}?text=${waText}`} target="_blank" rel="noreferrer">
            <IconChat width={18} height={18} /> Consultar por WhatsApp
          </a>

          <ul className="assurances">
            <li><IconTruck width={18} height={18} /> Envío a todo el Ecuador · gratis desde {money(FREE_SHIPPING_FROM)}</li>
            <li><IconShield width={18} height={18} /> Producto original con garantía del fabricante</li>
            <li><IconCheck width={18} height={18} /> {sizeObj?.stock ? `${sizeObj.stock} disponibles en ${size === 'Única' ? 'stock' : `talla ${size}`}` : 'Consulta reposición por WhatsApp'}</li>
          </ul>

          {kits.length > 0 && (
            <div className="in-kits">
              <span className="eyebrow">Forma parte de</span>
              {kits.map((k) => (
                <Link key={k.id} to={`/kits/${k.id}`} className="kit-pill" style={{ '--kit': k.accent }}>Kit {k.name} →</Link>
              ))}
            </div>
          )}
        </div>
      </div>

      <section className="pdp-tabs">
        <div className="tabs" role="tablist">
          {[['specs', 'Especificaciones técnicas'], ['esencial', 'Lo esencial'], ['envio', 'Envío y cambios']].map(([id, label]) => (
            <button key={id} role="tab" aria-selected={tab === id} className={tab === id ? 'on' : ''} onClick={() => setTab(id)}>{label}</button>
          ))}
        </div>
        {tab === 'specs' && (
          <table className="spec-table wide">
            <tbody>
              {product.specs.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}
              <tr><th scope="row">Actividades</th><td>{product.activities.map(activityName).join(', ')}</td></tr>
              {product.sizes.length > 1 && <tr><th scope="row">Tallas</th><td>{product.sizes.map((s) => s.note ? `${s.label} (${s.note})` : s.label).join(' · ')}</td></tr>}
            </tbody>
          </table>
        )}
        {tab === 'esencial' && (
          <ul className="check-list">{product.highlights.map((h) => <li key={h}><IconCheck width={18} height={18} /> {h}</li>)}</ul>
        )}
        {tab === 'envio' && (
          <div className="prose">
            <p>Despachamos desde Quito en 24 h hábiles. Quito y valles reciben en 24–48 h; el resto del país en 48–72 h con Servientrega. Galápagos, de 5 a 7 días.</p>
            <p>Si la talla no te queda, puedes cambiarla dentro de 7 días con el producto sin uso y en su empaque original. <Link to="/envios">Ver políticas completas</Link>.</p>
          </div>
        )}
      </section>

      <section className="section-tight">
        <div className="section-head"><h2>Complementa tu equipo</h2></div>
        <div className="product-grid">{related.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      </section>

      {guide && <SizeGuideModal guideKey={product.sizeGuide} onClose={() => setGuide(false)} />}
    </div>
  )
}
