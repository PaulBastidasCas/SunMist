import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useStore } from '../context/StoreContext.jsx'
import { BUSINESS } from '../data/store.js'
import {
  IconBag, IconClose, IconGrid, IconHome, IconInstagram, IconKit, IconMenu, IconSearch, IconStar, IconTiktok, IconTruck,
} from './Icons.jsx'
import CartDrawer from './CartDrawer.jsx'

const NAV = [
  { to: '/catalogo', label: 'Catálogo' },
  { to: '/kits', label: 'Kits por actividad' },
  { to: '/seguimiento', label: 'Seguimiento' },
  { to: '/club', label: 'Club Cumbre' },
]

function Header() {
  const { summary, setCartOpen, club } = useStore()
  const [menu, setMenu] = useState(false)
  const [search, setSearch] = useState(false)
  const [q, setQ] = useState('')
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => { setMenu(false); setSearch(false) }, [location.pathname])

  const submit = (e) => {
    e.preventDefault()
    navigate(`/catalogo${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ''}`)
    setQ('')
  }

  return (
    <header className="site-header">
      <div className="announce">
        <span><IconTruck width={15} height={15} /> Envíos a todo el Ecuador · gratis desde $150</span>
        <span className="announce-sep">·</span>
        <span className="hide-sm">Asesoría de equipo por WhatsApp</span>
      </div>
      <div className="header-bar container">
        <button className="icon-btn only-md" aria-label="Abrir menú" onClick={() => setMenu(true)}><IconMenu /></button>
        <Link to="/" className="brand" aria-label="SunMist, inicio">
          <img src="/logo-sunmist.png" alt="" width="44" height="44" />
          <span className="brand-word">Sun<b>Mist</b></span>
        </Link>
        <nav className="main-nav hide-md" aria-label="Principal">
          {NAV.map((n) => <NavLink key={n.to} to={n.to}>{n.label}</NavLink>)}
        </nav>
        <div className="header-actions">
          <form className={`header-search ${search ? 'open' : ''}`} onSubmit={submit} role="search">
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar casco, arnés, saco…" aria-label="Buscar productos" />
          </form>
          <button className="icon-btn" aria-label="Buscar" onClick={() => setSearch((v) => !v)}><IconSearch /></button>
          <Link to="/club" className="points-chip hide-sm" title="Tus puntos Club Cumbre">
            <IconStar width={15} height={15} /> {club.balance} pts
          </Link>
          <button className="icon-btn cart-btn" aria-label={`Abrir carrito, ${summary.count} artículos`} onClick={() => setCartOpen(true)}>
            <IconBag />
            {summary.count > 0 && <span className="badge">{summary.count}</span>}
          </button>
        </div>
      </div>

      <div className={`mobile-menu ${menu ? 'open' : ''}`} aria-hidden={!menu}>
        <div className="mobile-menu-head">
          <span className="eyebrow">Menú</span>
          <button className="icon-btn" aria-label="Cerrar menú" onClick={() => setMenu(false)}><IconClose /></button>
        </div>
        <nav aria-label="Menú móvil">
          <NavLink to="/" end>Inicio</NavLink>
          {NAV.map((n) => <NavLink key={n.to} to={n.to}>{n.label}</NavLink>)}
        </nav>
        <div className="mobile-menu-foot">
          <span className="mono">{club.balance} puntos Club Cumbre</span>
        </div>
      </div>
      {menu && <div className="scrim" onClick={() => setMenu(false)} />}
    </header>
  )
}

function TabBar() {
  const { summary, setCartOpen } = useStore()
  return (
    <nav className="tabbar" aria-label="Navegación rápida">
      <NavLink to="/" end><IconHome /><span>Inicio</span></NavLink>
      <NavLink to="/catalogo"><IconGrid /><span>Catálogo</span></NavLink>
      <NavLink to="/kits"><IconKit /><span>Kits</span></NavLink>
      <NavLink to="/club"><IconStar /><span>Club</span></NavLink>
      <button onClick={() => setCartOpen(true)}>
        <span className="tab-ico"><IconBag />{summary.count > 0 && <span className="badge">{summary.count}</span>}</span>
        <span>Pedido</span>
      </button>
    </nav>
  )
}

function Footer() {
  const { resetDemo } = useStore()
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <img src="/logo-sunmist.png" alt="Logo SunMist" width="72" height="72" />
          <p className="footer-slogan">{BUSINESS.slogan}.</p>
          <p className="muted">Equipo outdoor y de montaña desde {BUSINESS.city}. Envíos a nivel nacional.</p>
        </div>
        <div>
          <h4>Tienda</h4>
          <Link to="/catalogo">Catálogo completo</Link>
          <Link to="/kits">Kits por actividad</Link>
          <Link to="/catalogo?cat=cascos">Cascos</Link>
          <Link to="/catalogo?cat=mochilas">Mochilas</Link>
        </div>
        <div>
          <h4>Tu pedido</h4>
          <Link to="/seguimiento">Seguimiento de envío</Link>
          <Link to="/club">Club Cumbre</Link>
          <Link to="/envios">Envíos y cambios</Link>
        </div>
        <div>
          <h4>Contacto</h4>
          <a href={`https://wa.me/${BUSINESS.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp {BUSINESS.whatsappDisplay}</a>
          <a href={`https://instagram.com/${BUSINESS.instagram}`} target="_blank" rel="noreferrer"><IconInstagram width={16} height={16} /> @{BUSINESS.instagram}</a>
          <a href={`https://www.tiktok.com/@${BUSINESS.tiktok}`} target="_blank" rel="noreferrer"><IconTiktok width={16} height={16} /> TikTok SunMist</a>
        </div>
      </div>
      <div className="container footer-legal">
        <span>Prototipo de demostración · precios y existencias referenciales</span>
        <button className="link-btn" onClick={resetDemo}>Reiniciar demostración</button>
      </div>
    </footer>
  )
}

function Toast() {
  const { toast, setToast } = useStore()
  return (
    <div className="toast-region" aria-live="polite">
      {toast && (
        <div className="toast" key={toast.id}>
          <span>{toast.message}</span>
          {toast.action && (
            <button className="link-btn" onClick={() => { toast.action.onClick(); setToast(null) }}>{toast.action.label}</button>
          )}
        </div>
      )}
    </div>
  )
}

export default function Layout({ children }) {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0 }) }, [pathname])
  return (
    <div className="app">
      <a href="#contenido" className="skip">Saltar al contenido</a>
      <Header />
      <main id="contenido">{children}</main>
      <Footer />
      <TabBar />
      <CartDrawer />
      <Toast />
    </div>
  )
}
