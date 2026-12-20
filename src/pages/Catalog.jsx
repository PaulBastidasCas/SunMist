import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ProductCard } from '../components/Product.jsx'
import { IconClose, IconFilter } from '../components/Icons.jsx'
import { ACTIVITIES, CATEGORIES, minPrice, PRODUCTS } from '../data/products.js'

const BRANDS = [...new Set(PRODUCTS.map((p) => p.brand))]
const normalize = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

export default function Catalog() {
  const [params, setParams] = useSearchParams()
  const [sheet, setSheet] = useState(false)
  const q = params.get('q') ?? ''
  const cat = params.get('cat') ?? ''
  const act = params.get('act') ?? ''
  const brand = params.get('marca') ?? ''
  const sort = params.get('orden') ?? 'destacados'
  const stockOnly = params.get('stock') === '1'

  const set = (key, value) => {
    const next = new URLSearchParams(params)
    if (!value || next.get(key) === value) next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true })
  }

  const list = useMemo(() => {
    let l = PRODUCTS.filter((p) => {
      if (cat && p.category !== cat) return false
      if (act && !p.activities.includes(act)) return false
      if (brand && p.brand !== brand) return false
      if (stockOnly && !p.sizes.some((s) => s.stock > 0)) return false
      if (q) {
        const hay = normalize([p.name, p.brand, p.summary, CATEGORIES.find((c) => c.id === p.category)?.name].join(' '))
        if (!normalize(q).split(/\s+/).every((w) => hay.includes(w))) return false
      }
      return true
    })
    if (sort === 'precio-asc') l = [...l].sort((a, b) => minPrice(a) - minPrice(b))
    if (sort === 'precio-desc') l = [...l].sort((a, b) => minPrice(b) - minPrice(a))
    if (sort === 'nombre') l = [...l].sort((a, b) => a.name.localeCompare(b.name, 'es'))
    return l
  }, [q, cat, act, brand, sort, stockOnly])

  const activeCount = [cat, act, brand, stockOnly && '1'].filter(Boolean).length
  const title = cat ? CATEGORIES.find((c) => c.id === cat)?.name : act ? `Equipo para ${ACTIVITIES.find((a) => a.id === act)?.name.toLowerCase()}` : 'Catálogo'

  const filters = (
    <>
      <fieldset className="filter-group">
        <legend>Actividad</legend>
        {ACTIVITIES.map((a) => (
          <button key={a.id} className={`filter-opt ${act === a.id ? 'on' : ''}`} onClick={() => set('act', a.id)} aria-pressed={act === a.id}>{a.name}</button>
        ))}
      </fieldset>
      <fieldset className="filter-group">
        <legend>Categoría</legend>
        {CATEGORIES.map((c) => {
          const n = PRODUCTS.filter((p) => p.category === c.id).length
          return (
            <button key={c.id} className={`filter-opt ${cat === c.id ? 'on' : ''}`} onClick={() => set('cat', c.id)} aria-pressed={cat === c.id}>
              {c.name}<span className="mono muted">{n}</span>
            </button>
          )
        })}
      </fieldset>
      <fieldset className="filter-group">
        <legend>Marca</legend>
        {BRANDS.map((b) => (
          <button key={b} className={`filter-opt ${brand === b ? 'on' : ''}`} onClick={() => set('marca', b)} aria-pressed={brand === b}>{b}</button>
        ))}
      </fieldset>
      <label className="check">
        <input type="checkbox" checked={stockOnly} onChange={() => set('stock', '1')} />
        <span>Solo con existencias</span>
      </label>
      {activeCount > 0 && <button className="link-btn" onClick={() => setParams({}, { replace: true })}>Limpiar filtros</button>}
    </>
  )

  return (
    <div className="container page">
      <div className="page-head">
        <span className="eyebrow">Tienda</span>
        <h1>{title}</h1>
        {q && <p className="muted">Resultados para “{q}” <button className="link-btn" onClick={() => set('q', '')}>quitar búsqueda</button></p>}
      </div>

      <div className="cat-tabs" role="tablist" aria-label="Categorías">
        <button className={!cat ? 'on' : ''} onClick={() => set('cat', '')}>Todo</button>
        {CATEGORIES.map((c) => <button key={c.id} className={cat === c.id ? 'on' : ''} onClick={() => set('cat', c.id)}>{c.name}</button>)}
      </div>

      <div className="catalog">
        <aside className="filters hide-md" aria-label="Filtros">{filters}</aside>
        <div>
          <div className="catalog-bar">
            <span className="mono muted">{list.length} {list.length === 1 ? 'producto' : 'productos'}</span>
            <div className="catalog-bar-right">
              <button className="btn btn-ghost btn-sm only-md" onClick={() => setSheet(true)}>
                <IconFilter width={17} height={17} /> Filtros{activeCount ? ` (${activeCount})` : ''}
              </button>
              <label className="select">
                <span className="sr-only">Ordenar</span>
                <select value={sort} onChange={(e) => set('orden', e.target.value === 'destacados' ? '' : e.target.value)}>
                  <option value="destacados">Destacados</option>
                  <option value="precio-asc">Precio: menor a mayor</option>
                  <option value="precio-desc">Precio: mayor a menor</option>
                  <option value="nombre">Nombre A–Z</option>
                </select>
              </label>
            </div>
          </div>
          {list.length ? (
            <div className="product-grid">{list.map((p) => <ProductCard key={p.id} product={p} />)}</div>
          ) : (
            <div className="empty">
              <p>No encontramos equipo con esos filtros.</p>
              <button className="btn btn-ghost" onClick={() => setParams({}, { replace: true })}>Ver todo el catálogo</button>
            </div>
          )}
        </div>
      </div>

      {sheet && (
        <div className="sheet-wrap" role="dialog" aria-modal="true" aria-label="Filtros">
          <div className="scrim show" onClick={() => setSheet(false)} />
          <div className="sheet">
            <div className="modal-head">
              <h3>Filtros</h3>
              <button className="icon-btn" aria-label="Cerrar filtros" onClick={() => setSheet(false)}><IconClose /></button>
            </div>
            <div className="sheet-body">{filters}</div>
            <button className="btn btn-primary btn-block" onClick={() => setSheet(false)}>Ver {list.length} productos</button>
          </div>
        </div>
      )}
    </div>
  )
}
