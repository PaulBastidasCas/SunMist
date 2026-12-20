import { FREE_SHIPPING_FROM, PROVINCES } from '../data/store.js'
import { money } from '../lib/format.js'

const regions = ['Quito y valles', 'Sierra', 'Costa', 'Amazonía', 'Insular']

export default function Shipping() {
  return (
    <div className="container page narrow">
      <div className="page-head">
        <span className="eyebrow">Ayuda</span>
        <h1>Envíos y cambios</h1>
        <p className="muted lead-dark">Despachamos desde Quito a las 24 provincias. Envío gratis en pedidos desde {money(FREE_SHIPPING_FROM)}.</p>
      </div>
      <table className="spec-table wide">
        <thead><tr><th>Región</th><th>Tiempo estimado</th><th>Costo</th></tr></thead>
        <tbody>
          {regions.map((r) => {
            const list = PROVINCES.filter((p) => p.region === r)
            const costs = [...new Set(list.map((p) => p.cost))]
            const days = [...new Set(list.map((p) => p.days))]
            return <tr key={r}><th scope="row">{r}</th><td>{days.join(' / ')}</td><td>{costs.map(money).join(' – ')}</td></tr>
          })}
          <tr><th scope="row">Retiro en Quito</th><td>Coordinado por WhatsApp</td><td>Gratis</td></tr>
        </tbody>
      </table>
      <div className="prose">
        <h2>Cambios de talla</h2>
        <p>Si la talla no te queda, puedes cambiarla dentro de los 7 días posteriores a la entrega, con el producto sin uso, con etiquetas y en su empaque original. El costo de reenvío del cambio corre por cuenta del cliente.</p>
        <h2>Equipo de protección</h2>
        <p>Por seguridad, cascos, arneses, mosquetones y aseguradores solo se cambian si no han sido usados. Todo el equipo es original y cuenta con la garantía del fabricante.</p>
        <p className="tiny muted">Políticas de ejemplo para el prototipo: SunMist define las definitivas.</p>
      </div>
    </div>
  )
}
