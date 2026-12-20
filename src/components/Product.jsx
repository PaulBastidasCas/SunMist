import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { categoryName, minPrice, SIZE_GUIDES } from '../data/products.js'
import { moneyShort } from '../lib/format.js'
import ProductArt from './ProductArt.jsx'
import { IconClose } from './Icons.jsx'

export function ProductVisual({ product, colorName, className = '' }) {
  const color = product.colors.find((c) => c.name === colorName) ?? product.colors[0]
  if (product.images?.length) {
    return <img className={`product-photo ${className}`} src={product.images[0]} alt={product.name} />
  }
  return <ProductArt type={product.art} color={color.hex} title={`${product.name}, ${color.name}`} className={className} />
}

export function ProductCard({ product }) {
  const stock = product.sizes.reduce((a, s) => a + s.stock, 0)
  const from = minPrice(product)
  const hasRange = product.sizes.some((s) => s.price && s.price !== from)
  return (
    <Link to={`/producto/${product.slug}`} className="product-card">
      <div className="product-card-media">
        <ProductVisual product={product} />
        {stock <= 3 && <span className="tag tag-warn">Últimas unidades</span>}
      </div>
      <div className="product-card-body">
        <span className="mono brand-label">{product.brand} · {categoryName(product.category)}</span>
        <h3>{product.name}</h3>
        <div className="product-card-foot">
          <span className="price">{hasRange && <small>desde </small>}{moneyShort(from)}</span>
          <span className="swatches-mini" aria-label={`${product.colors.length} colores`}>
            {product.colors.map((c) => <i key={c.name} style={{ background: c.hex }} />)}
          </span>
        </div>
        {product.sizes.length > 1 && (
          <span className="sizes-line mono">{product.sizes.map((s) => s.label).join(' · ')}</span>
        )}
      </div>
    </Link>
  )
}

export function Swatches({ colors, value, onChange, name = 'color' }) {
  return (
    <div className="swatches" role="radiogroup" aria-label="Color">
      {colors.map((c) => (
        <label key={c.name} className={`swatch ${value === c.name ? 'on' : ''}`} title={c.name}>
          <input type="radio" name={name} value={c.name} checked={value === c.name} onChange={() => onChange(c.name)} />
          <i style={{ background: c.hex }} />
          <span className="sr-only">{c.name}</span>
        </label>
      ))}
    </div>
  )
}

export function SizePicker({ sizes, value, onChange, name = 'size', compact = false }) {
  return (
    <div className={`size-picker ${compact ? 'compact' : ''}`} role="radiogroup" aria-label="Talla">
      {sizes.map((s) => (
        <label key={s.label} className={`size ${value === s.label ? 'on' : ''} ${s.stock === 0 ? 'out' : ''}`}>
          <input type="radio" name={name} value={s.label} disabled={s.stock === 0} checked={value === s.label} onChange={() => onChange(s.label)} />
          <span className="size-label">{s.label}</span>
          {!compact && s.note && <span className="size-note">{s.note}</span>}
          {!compact && s.stock > 0 && s.stock <= 2 && <span className="size-stock">Quedan {s.stock}</span>}
          {s.stock === 0 && <span className="size-stock">Agotado</span>}
        </label>
      ))}
    </div>
  )
}

export function SizeGuideModal({ guideKey, onClose }) {
  const g = SIZE_GUIDES[guideKey]
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
  if (!g) return null
  return (
    <div className="modal-wrap" role="dialog" aria-modal="true" aria-label={g.title}>
      <div className="scrim show" onClick={onClose} />
      <div className="modal">
        <div className="modal-head">
          <h3>{g.title}</h3>
          <button className="icon-btn" aria-label="Cerrar" onClick={onClose}><IconClose /></button>
        </div>
        <p className="muted">{g.how}</p>
        <table className="spec-table">
          <thead><tr>{g.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
          <tbody>{g.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
        </table>
        <p className="tiny muted">¿Dudas entre dos tallas? Escríbenos por WhatsApp y te asesoramos antes de comprar.</p>
      </div>
    </div>
  )
}

export function ElevationProfile({ points, color = 'currentColor', className = '' }) {
  const w = 300; const h = 80
  const step = w / (points.length - 1)
  const coords = points.map((p, i) => [i * step, h - 6 - (p / 100) * (h - 16)])
  const line = coords.map((c, i) => (i ? 'L' : 'M') + c[0].toFixed(1) + ' ' + c[1].toFixed(1)).join(' ')
  const last = coords[coords.length - 1]
  return (
    <svg className={`elevation ${className}`} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" aria-hidden="true">
      <path d={`${line} L${w} ${h} L0 ${h}Z`} fill={color} opacity="0.14" />
      <path d={line} fill="none" stroke={color} strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
      <circle cx={last[0] - 2} cy={last[1]} r="3" fill={color} />
    </svg>
  )
}
