import { Link } from 'react-router-dom'
import ProductArt from '../components/ProductArt.jsx'

export default function NotFound() {
  return (
    <div className="container page narrow center-page">
      <div className="nf-art"><ProductArt type="carabiner" color="var(--ember)" title="" /></div>
      <span className="eyebrow">Error 404</span>
      <h1>Esta ruta no está en el mapa</h1>
      <p className="muted">La página que buscas no existe o cambió de lugar.</p>
      <div className="hero-ctas center"><Link className="btn btn-primary" to="/">Volver al inicio</Link><Link className="btn btn-ghost" to="/catalogo">Ver catálogo</Link></div>
    </div>
  )
}
