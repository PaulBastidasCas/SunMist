import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Topo from '../components/Topo.jsx'
import ProductArt from '../components/ProductArt.jsx'
import { ElevationProfile, ProductCard } from '../components/Product.jsx'
import { IconArrow, IconCalendar, IconRuler, IconStar, IconTruck, IconKit } from '../components/Icons.jsx'
import { KITS } from '../data/kits.js'
import { CATEGORIES, PRODUCTS } from '../data/products.js'
import { BUSINESS } from '../data/store.js'
import { kitInitialSelection, kitTotals } from '../lib/kit.js'
import { moneyShort } from '../lib/format.js'
import { useStore } from '../context/StoreContext.jsx'

const FEATURED = ['meteor', 'corax-lt', 'tikka-core', 'mochila-trek', 'chaleco', 'saco-alpine', 'gafas', 'refugio']

const PILLARS = [
  { n: '01', icon: IconRuler, title: 'Tallas y fichas técnicas', text: 'Cada pieza con su guía de tallas, peso, materiales y certificación. Sin adivinar antes de pagar.' },
  { n: '02', icon: IconKit, title: 'Kits por actividad', text: 'Escalada, alta montaña, trekking o trail: cada pieza que eliges se suma al pedido, con descuento por kit.' },
  { n: '03', icon: IconTruck, title: 'Seguimiento del envío', text: 'Desde Quito a cualquier provincia. Consulta en qué tramo va tu paquete con tu código de pedido.' },
  { n: '04', icon: IconStar, title: 'Club Cumbre', text: 'Suma puntos en cada compra y recibe puntos dobles cuando registras tu próxima salida.' },
]

export default function Home() {
  const { club, level } = useStore()
  const navigate = useNavigate()
  const [code, setCode] = useState('')

  return (
    <>
      <section className="hero">
        <Topo className="hero-topo" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow light">SunMist Outdoor · {BUSINESS.city}</span>
            <h1 className="display">Equipamos<br />todas tus<br /><em>aventuras</em></h1>
            <p className="lead">
              Cascos Petzl, arneses, mochilas, chalecos y gafas, con tallas y fichas técnicas claras.
              Arma tu kit por actividad y recíbelo en cualquier provincia del Ecuador.
            </p>
            <div className="hero-ctas">
              <Link to="/kits" className="btn btn-accent">Armar mi kit <IconArrow width={18} height={18} /></Link>
              <Link to="/catalogo" className="btn btn-outline-light">Ver catálogo</Link>
            </div>
            <dl className="hero-stats">
              <div><dt>Envíos</dt><dd>24 provincias</dd></div>
              <div><dt>Kits</dt><dd>4 actividades</dd></div>
              <div><dt>Club</dt><dd>1 pt = $1</dd></div>
            </dl>
          </div>
          <div className="hero-figure" aria-hidden="true">
            <div className="hero-disc">
              <ProductArt type="helmet" color="#D9541E" title="" />
            </div>
            <span className="callout c1"><i /><b>EN 12492 · UIAA</b></span>
            <span className="callout c2"><i /><b>225 g</b></span>
            <span className="callout c3"><i /><b>Talla S/M · M/L</b></span>
            <span className="coords mono">0°13′S · 78°31′O · 2.850 m</span>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Kits por actividad</span>
            <h2>¿A dónde vas este fin de semana?</h2>
          </div>
          <p className="muted section-aside">Quien sale a una ruta casi nunca compra una sola cosa. Elige tu actividad, ajusta tallas y quita lo que ya tienes.</p>
        </div>
        <div className="activity-grid">
          {KITS.map((k) => {
            const t = kitTotals(kitInitialSelection(k))
            return (
              <Link key={k.id} to={`/kits/${k.id}`} className="activity-card" style={{ '--kit': k.accent }}>
                <ElevationProfile points={k.profile} color={k.accent} />
                <span className="mono muted small">{k.routes.join(' · ')}</span>
                <h3>{k.name}</h3>
                <p>{k.tagline}</p>
                <div className="activity-foot">
                  <span><b>{moneyShort(Math.round(t.total))}</b> · {t.pieces} piezas</span>
                  {t.pct > 0 && <span className="tag">−{t.pct}% en kit</span>}
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      <section className="section section-paper">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Recién llegado</span>
              <h2>Lo nuevo del lote</h2>
            </div>
            <Link to="/catalogo" className="link-arrow">Ver todo el catálogo <IconArrow width={16} height={16} /></Link>
          </div>
          <div className="product-grid">
            {FEATURED.map((id) => <ProductCard key={id} product={PRODUCTS.find((p) => p.id === id)} />)}
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Por qué comprar aquí</span>
            <h2>Una tienda pensada para la montaña</h2>
          </div>
        </div>
        <div className="pillars">
          {PILLARS.map((p) => (
            <article key={p.n} className="pillar">
              <span className="mono pillar-n">{p.n}</span>
              <p.icon width={26} height={26} />
              <h3>{p.title}</h3>
              <p className="muted">{p.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="band">
        <Topo className="band-topo" peaks={[[20, 40, 3], [85, 90, 9]]} rings={10} spacing={26} />
        <div className="container band-grid">
          <div>
            <span className="eyebrow light">Club Cumbre</span>
            <h2 className="display-sm">Vuelve antes de cada salida</h2>
            <p className="lead">
              Registra tu próxima ruta y durante los 14 días previos tus compras suman <b>puntos dobles</b>.
              Canjéalos por descuentos en tu siguiente pedido.
            </p>
            <div className="hero-ctas">
              <Link to="/club" className="btn btn-accent"><IconCalendar width={18} height={18} /> Registrar mi salida</Link>
            </div>
          </div>
          <div className="band-card">
            <span className="mono small">Tu cuenta demo</span>
            <strong className="band-points">{club.balance}<small> pts</small></strong>
            <span>Nivel <b>{level.name}</b> · {level.altitude}</span>
            <ol className="levels-mini">
              {['Campamento base', 'Refugio', 'Cumbre'].map((n) => <li key={n} className={n === level.name ? 'on' : ''}>{n}</li>)}
            </ol>
          </div>
        </div>
      </section>

      <section className="section container split">
        <div>
          <span className="eyebrow">Seguimiento</span>
          <h2>¿Dónde está mi pedido?</h2>
          <p className="muted">Ingresa el código que recibiste al confirmar tu compra. Para probar, usa <button className="code-chip" onClick={() => setCode('SM-24817')}>SM-24817</button></p>
          <form className="inline-form" onSubmit={(e) => { e.preventDefault(); navigate(`/seguimiento?codigo=${encodeURIComponent(code)}`) }}>
            <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="SM-00000" aria-label="Código de pedido" />
            <button className="btn btn-primary" type="submit">Rastrear</button>
          </form>
        </div>
        <div className="cat-cloud">
          <span className="eyebrow">Categorías</span>
          <div className="chips">
            {CATEGORIES.map((c) => <Link key={c.id} to={`/catalogo?cat=${c.id}`} className="chip">{c.name}</Link>)}
          </div>
        </div>
      </section>
    </>
  )
}
