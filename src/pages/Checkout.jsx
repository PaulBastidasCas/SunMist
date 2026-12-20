import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useStore } from '../context/StoreContext.jsx'
import { BUSINESS, FREE_SHIPPING_FROM, PICKUP, PROVINCES, REWARDS, TRACK_STEPS } from '../data/store.js'
import { money } from '../lib/format.js'
import ProductArt from '../components/ProductArt.jsx'
import { TrackRoute, TrackTimeline } from './Tracking.jsx'
import { IconChat, IconCheck, IconStar } from '../components/Icons.jsx'

const PAYMENTS = [
  { id: 'transferencia', label: 'Transferencia bancaria', note: 'Te mostramos los datos al confirmar. Envía el comprobante por WhatsApp.' },
  { id: 'tarjeta', label: 'Tarjeta de crédito o débito', note: 'En la versión final se conecta una pasarela de pago local. En el prototipo se simula.' },
  { id: 'whatsapp', label: 'Coordinar por WhatsApp', note: 'Confirmamos existencias y forma de pago contigo antes de despachar.' },
]

export default function Checkout() {
  const { summary, club, shippingFor, pointsFor, placeOrder, level, doublePoints } = useStore()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', phone: '', email: '', mode: 'envio', province: 'Pichincha', city: 'Quito', address: '', reference: '' })
  const [payment, setPayment] = useState('transferencia')
  const [rewardId, setRewardId] = useState('')
  const [touched, setTouched] = useState(false)

  const option = form.mode === 'retiro' ? PICKUP : PROVINCES.find((p) => p.name === form.province)
  const reward = REWARDS.find((r) => r.id === rewardId) ?? null
  const shipping = shippingFor(option, summary.total)
  const afterReward = Math.max(0, summary.total - (reward?.value ?? 0))
  const total = afterReward + shipping
  const earn = pointsFor(afterReward)

  const errors = useMemo(() => {
    const e = {}
    if (form.name.trim().length < 3) e.name = 'Escribe tu nombre y apellido'
    if (!/^0?9\d{8}$/.test(form.phone.replace(/\s/g, ''))) e.phone = 'Número celular de 10 dígitos, ej. 0991234567'
    if (form.mode === 'envio' && form.city.trim().length < 2) e.city = 'Indica tu ciudad'
    if (form.mode === 'envio' && form.address.trim().length < 6) e.address = 'Escribe la dirección de entrega'
    return e
  }, [form])

  const up = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  if (!summary.count) {
    return (
      <div className="container page narrow center-page">
        <h1>Tu pedido está vacío</h1>
        <p className="muted">Agrega equipo desde el catálogo o arma un kit por actividad.</p>
        <div className="hero-ctas center"><Link className="btn btn-primary" to="/kits">Ver kits</Link><Link className="btn btn-ghost" to="/catalogo">Catálogo</Link></div>
      </div>
    )
  }

  const submit = (e) => {
    e.preventDefault()
    setTouched(true)
    if (Object.keys(errors).length) {
      requestAnimationFrame(() => document.querySelector('.field-error')?.scrollIntoView({ behavior: 'smooth', block: 'center' }))
      return
    }
    const order = placeOrder({
      customer: {
        name: form.name.trim(), phone: form.phone.trim(), email: form.email.trim(),
        province: form.mode === 'retiro' ? 'Pichincha' : form.province,
        city: form.mode === 'retiro' ? 'Quito' : form.city.trim(),
        address: form.mode === 'retiro' ? 'Retiro en Quito' : form.address.trim(),
        reference: form.reference.trim(),
      },
      shipping: { name: option.name, cost: option.cost, days: option.days },
      payment,
      reward,
    })
    navigate(`/pedido/${order.code}`)
  }

  const err = (k) => touched && errors[k] ? <span className="field-error">{errors[k]}</span> : null

  return (
    <div className="container page">
      <div className="page-head">
        <span className="eyebrow">Finalizar pedido</span>
        <h1>Confirma tu pedido</h1>
      </div>
      <form className="checkout" onSubmit={submit} noValidate>
        <div className="checkout-main">
          <section className="co-step">
            <h2><span className="step-n">1</span> Tus datos</h2>
            <div className="grid-2">
              <label className="field-block"><span>Nombre y apellido</span><input value={form.name} onChange={up('name')} autoComplete="name" />{err('name')}</label>
              <label className="field-block"><span>WhatsApp</span><input value={form.phone} onChange={up('phone')} inputMode="tel" placeholder="0991234567" autoComplete="tel" />{err('phone')}</label>
              <label className="field-block span-2"><span>Correo (opcional)</span><input type="email" value={form.email} onChange={up('email')} autoComplete="email" /></label>
            </div>
          </section>

          <section className="co-step">
            <h2><span className="step-n">2</span> Entrega</h2>
            <div className="seg">
              <button type="button" className={form.mode === 'envio' ? 'on' : ''} onClick={() => setForm((f) => ({ ...f, mode: 'envio' }))}>Envío a domicilio</button>
              <button type="button" className={form.mode === 'retiro' ? 'on' : ''} onClick={() => setForm((f) => ({ ...f, mode: 'retiro' }))}>Retiro en Quito</button>
            </div>
            {form.mode === 'envio' ? (
              <div className="grid-2">
                <label className="field-block">
                  <span>Provincia</span>
                  <select value={form.province} onChange={up('province')}>
                    {PROVINCES.map((p) => <option key={p.name} value={p.name}>{p.name}</option>)}
                  </select>
                </label>
                <label className="field-block"><span>Ciudad</span><input value={form.city} onChange={up('city')} />{err('city')}</label>
                <label className="field-block span-2"><span>Dirección</span><input value={form.address} onChange={up('address')} placeholder="Calle principal, número, calle secundaria" autoComplete="street-address" />{err('address')}</label>
                <label className="field-block span-2"><span>Referencia (opcional)</span><input value={form.reference} onChange={up('reference')} placeholder="Casa esquinera, portón negro…" /></label>
                <p className="ship-info span-2">
                  <b>{option.region}</b> · {option.days} · {shipping === 0 ? <b className="ok">Envío gratis</b> : money(option.cost)}
                  {shipping > 0 && <span className="muted"> — gratis desde {money(FREE_SHIPPING_FROM)}{level.id === 'refugio' ? ' (o desde $100 por tu nivel Refugio)' : ''}</span>}
                </p>
              </div>
            ) : (
              <p className="ship-info">Coordinamos la hora y el punto de entrega en Quito por WhatsApp. Sin costo.</p>
            )}
          </section>

          <section className="co-step">
            <h2><span className="step-n">3</span> Pago</h2>
            <div className="pay-options">
              {PAYMENTS.map((p) => (
                <label key={p.id} className={`pay ${payment === p.id ? 'on' : ''}`}>
                  <input type="radio" name="payment" value={p.id} checked={payment === p.id} onChange={() => setPayment(p.id)} />
                  <span className="radio" />
                  <span><strong>{p.label}</strong><span className="muted small">{p.note}</span></span>
                </label>
              ))}
            </div>
          </section>

          <section className="co-step">
            <h2><span className="step-n">4</span> Puntos Club Cumbre</h2>
            <p className="muted small">Tienes <b>{club.balance} puntos</b>. Elige un canje para este pedido (opcional).</p>
            <div className="reward-pick">
              <label className={`reward-opt ${!rewardId ? 'on' : ''}`}>
                <input type="radio" name="reward" checked={!rewardId} onChange={() => setRewardId('')} /> Sin canje
              </label>
              {REWARDS.map((r) => {
                const disabled = club.balance < r.points || r.value > summary.total
                return (
                  <label key={r.id} className={`reward-opt ${rewardId === r.id ? 'on' : ''} ${disabled ? 'disabled' : ''}`}>
                    <input type="radio" name="reward" disabled={disabled} checked={rewardId === r.id} onChange={() => setRewardId(r.id)} />
                    −${r.value} <span className="mono tiny">{r.points} pts</span>
                  </label>
                )
              })}
            </div>
          </section>
        </div>

        <aside className="checkout-summary">
          <div className="summary-card">
            <span className="eyebrow">Resumen</span>
            <ul className="sum-items">
              {summary.lines.map((l) => (
                <li key={l.key}>
                  <span className="thumb-xs"><ProductArt type={l.product.art} color={l.product.colors.find((c) => c.name === l.color)?.hex} title="" /></span>
                  <span className="sum-name">{l.qty}× {l.product.name}<small className="muted">{[l.color, l.size !== 'Única' && l.size].filter(Boolean).join(' · ')}</small></span>
                  <span>{money(l.total)}</span>
                </li>
              ))}
            </ul>
            <div className="row"><span>Subtotal</span><span>{money(summary.subtotal)}</span></div>
            {summary.kitDiscounts.map((d) => <div className="row accent" key={d.kitId}><span>Kit {d.name} (−{d.pct}%)</span><span>−{money(d.amount)}</span></div>)}
            {reward && <div className="row accent"><span>Canje de puntos</span><span>−{money(reward.value)}</span></div>}
            <div className="row"><span>Envío</span><span>{shipping === 0 ? 'Gratis' : money(shipping)}</span></div>
            <div className="row total"><span>Total</span><span>{money(total)}</span></div>
            <div className="row points"><span><IconStar width={14} height={14} /> Ganarás{doublePoints ? ' (puntos dobles)' : ''}</span><span>+{earn} pts</span></div>
            <button className="btn btn-primary btn-block" type="submit">Confirmar pedido</button>
            <p className="tiny muted center">Prototipo: no se realiza ningún cobro real.</p>
          </div>
        </aside>
      </form>
    </div>
  )
}

export function OrderConfirmed() {
  const { code } = useParams()
  const { findOrder, club } = useStore()
  const order = findOrder(code)
  if (!order) return <div className="container page narrow"><h1>Pedido no encontrado</h1><Link to="/seguimiento">Ir a seguimiento</Link></div>

  const lines = order.items.map((it) => `• ${it.qty}× ${it.brand ? it.brand + ' ' : ''}${it.name}${it.variant ? ` (${it.variant})` : ''} — ${money(it.price * it.qty)}`).join('\n')
  const msg = `Hola SunMist, acabo de hacer el pedido ${order.code} en la tienda web.\n\n${lines}\n\nTotal: ${money(order.total)}\nEntrega: ${order.shipping?.name ?? ''}${order.customer.address ? ` · ${order.customer.address}, ${order.customer.city}` : ''}\nPago: ${PAYMENTS.find((p) => p.id === order.payment)?.label ?? ''}\nNombre: ${order.customer.name}`
  const wa = `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(msg)}`

  return (
    <div className="container page narrow">
      <div className="confirm-head">
        <span className="confirm-check"><IconCheck width={28} height={28} /></span>
        <span className="eyebrow">Pedido recibido</span>
        <h1>¡Gracias, {order.customer.name.split(' ')[0]}!</h1>
        <p className="muted">Tu código de pedido es <b className="mono">{order.code}</b>. Guárdalo para rastrear tu envío.</p>
        <div className="confirm-points"><IconStar width={16} height={16} /> Sumaste <b>+{order.earned} puntos</b>{order.doublePoints ? ' (puntos dobles)' : ''} · saldo {club.balance} pts</div>
      </div>

      {order.payment === 'transferencia' && (
        <div className="notice">
          <strong>Datos para la transferencia</strong>
          <p className="small">Aquí aparecerán los datos bancarios de SunMist (banco, tipo y número de cuenta, titular). Envía el comprobante por WhatsApp con tu código {order.code}.</p>
        </div>
      )}

      <div className="confirm-actions">
        <a className="btn btn-accent" href={wa} target="_blank" rel="noreferrer"><IconChat width={18} height={18} /> Enviar pedido por WhatsApp</a>
        <Link className="btn btn-ghost" to={`/seguimiento?codigo=${order.code}`}>Ver seguimiento</Link>
      </div>

      <section className="track-card">
        <header className="track-head">
          <div><span className="mono muted small">Estado</span><h2>{TRACK_STEPS[order.status].label}</h2></div>
          <div className="track-status"><span className="small">Llegada estimada: <b>{order.eta}</b></span></div>
        </header>
        <TrackRoute order={order} />
        <div className="track-grid">
          <TrackTimeline order={order} />
          <div className="track-side">
            <h3 className="small-title">Detalle</h3>
            <ul className="mini-items">
              {order.items.map((it, i) => <li key={i}><span>{it.qty}× {it.name}<small className="muted"> {it.variant}</small></span><span>{money(it.price * it.qty)}</span></li>)}
            </ul>
            <div className="row"><span>Subtotal</span><span>{money(order.subtotal)}</span></div>
            {order.discount > 0 && <div className="row accent"><span>Descuento kit</span><span>−{money(order.discount)}</span></div>}
            {order.redeem > 0 && <div className="row accent"><span>Canje de puntos</span><span>−{money(order.redeem)}</span></div>}
            <div className="row"><span>Envío</span><span>{order.shipping.cost ? money(order.shipping.cost) : 'Gratis'}</span></div>
            <div className="row total"><span>Total</span><span>{money(order.total)}</span></div>
          </div>
        </div>
      </section>
    </div>
  )
}
