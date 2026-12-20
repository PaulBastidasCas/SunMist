import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useStore } from '../context/StoreContext.jsx'
import { BUSINESS, DEMO_ORDERS, TRACK_STEPS } from '../data/store.js'
import { dateTime, money } from '../lib/format.js'
import { IconCheck, IconPin, IconTruck } from '../components/Icons.jsx'

export function TrackRoute({ order }) {
  const pct = (order.status / (TRACK_STEPS.length - 1)) * 100
  const dest = order.customer.city || order.customer.province
  return (
    <div className="route">
      <div className="route-ends">
        <span><IconPin width={16} height={16} /> Quito · bodega SunMist</span>
        <span>{dest} <IconPin width={16} height={16} /></span>
      </div>
      <div className="route-line">
        <i style={{ width: `${pct}%` }} />
        <span className="route-truck" style={{ left: `${pct}%` }}><IconTruck width={18} height={18} /></span>
      </div>
    </div>
  )
}

export function TrackTimeline({ order }) {
  return (
    <ol className="timeline">
      {TRACK_STEPS.map((step, i) => {
        const state = i < order.status ? 'done' : i === order.status ? 'current' : 'todo'
        return (
          <li key={step.id} className={state}>
            <span className="dot">{state !== 'todo' && <IconCheck width={13} height={13} />}</span>
            <div>
              <strong>{step.label}</strong>
              <span className="muted small">{state === 'todo' ? 'Pendiente' : step.detail}</span>
            </div>
            <span className="mono tiny muted">{order.history[i] ? dateTime(order.history[i]) : ''}</span>
          </li>
        )
      })}
    </ol>
  )
}

export default function Tracking() {
  const { findOrder, orders, advanceOrder } = useStore()
  const [params, setParams] = useSearchParams()
  const [code, setCode] = useState(params.get('codigo') ?? '')
  const query = params.get('codigo') ?? ''
  const order = query ? findOrder(query) : null
  const isOwn = order && orders.some((o) => o.code === order.code)

  useEffect(() => { setCode(query) }, [query])

  const search = (c) => setParams(c ? { codigo: c.trim().toUpperCase() } : {}, { replace: true })

  return (
    <div className="container page narrow">
      <div className="page-head">
        <span className="eyebrow">Seguimiento de envío</span>
        <h1>¿Dónde va tu equipo?</h1>
      </div>

      <form className="inline-form big" onSubmit={(e) => { e.preventDefault(); search(code) }}>
        <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Código de pedido, ej. SM-24817" aria-label="Código de pedido" />
        <button className="btn btn-primary" type="submit">Rastrear</button>
      </form>
      <div className="demo-codes">
        <span className="muted small">Códigos de prueba:</span>
        {[...orders.slice(0, 2), ...DEMO_ORDERS].map((o) => (
          <button key={o.code} className="code-chip" onClick={() => search(o.code)}>{o.code}</button>
        ))}
      </div>

      {query && !order && (
        <div className="empty">
          <p>No encontramos el pedido <b>{query}</b>. Revisa el código o escríbenos por WhatsApp al {BUSINESS.whatsappDisplay}.</p>
        </div>
      )}

      {order && (
        <section className="track-card">
          <header className="track-head">
            <div>
              <span className="mono muted small">Pedido</span>
              <h2>{order.code}</h2>
              <span className="muted small">{order.customer.name} · {order.customer.city}, {order.customer.province}</span>
            </div>
            <div className="track-status">
              <span className={`status-pill s${order.status}`}>{TRACK_STEPS[order.status].label}</span>
              <span className="small">Llegada estimada: <b>{order.eta}</b></span>
            </div>
          </header>

          <TrackRoute order={order} />

          <div className="track-grid">
            <TrackTimeline order={order} />
            <div className="track-side">
              <dl className="kv">
                <div><dt>Courier</dt><dd>{order.courier}</dd></div>
                <div><dt>Guía</dt><dd className="mono">{order.guide}</dd></div>
                <div><dt>Fecha del pedido</dt><dd>{dateTime(order.createdAt)}</dd></div>
              </dl>
              <h3 className="small-title">Contenido</h3>
              <ul className="mini-items">
                {order.items.map((it, i) => (
                  <li key={i}><span>{it.qty}× {it.name}<small className="muted"> {it.variant}</small></span><span>{money(it.price * it.qty)}</span></li>
                ))}
              </ul>
              {isOwn && order.status < TRACK_STEPS.length - 1 && (
                <div className="admin-demo">
                  <span className="mono tiny">Vista del negocio (demo)</span>
                  <p className="small muted">Así actualizaría SunMist el estado desde su panel. El cliente lo ve al instante.</p>
                  <button className="btn btn-ghost btn-sm" onClick={() => advanceOrder(order.code)}>Avanzar a “{TRACK_STEPS[order.status + 1].label}”</button>
                </div>
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
