import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext.jsx'
import { DESTINATIONS, DOUBLE_POINTS_DAYS, LEVELS, nextLevel, REWARDS } from '../data/store.js'
import { getKit } from '../data/kits.js'
import { getProduct } from '../data/products.js'
import { dateLong } from '../lib/format.js'
import ProductArt from '../components/ProductArt.jsx'
import Topo from '../components/Topo.jsx'
import { IconCalendar, IconCheck, IconPeak, IconStar } from '../components/Icons.jsx'

const RIDGE = [[0, 128], [80, 118], [160, 110], [240, 92], [300, 86], [380, 62], [460, 50], [524, 32], [600, 14]]
const MAX = 1200

function ridgeAt(x) {
  for (let i = 1; i < RIDGE.length; i++) {
    const [x0, y0] = RIDGE[i - 1]; const [x1, y1] = RIDGE[i]
    if (x <= x1) return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0)
  }
  return RIDGE[RIDGE.length - 1][1]
}

function Ascent({ lifetime }) {
  const pos = (v) => Math.min(594, (v / MAX) * 600 + 6)
  const x = pos(lifetime)
  return (
    <svg className="ascent" viewBox="0 0 600 140" aria-label={`Progreso: ${lifetime} puntos acumulados`}>
      <path d={'M' + RIDGE.map((p) => p.join(' ')).join(' L') + ' L600 140 L0 140Z'} fill="currentColor" opacity="0.08" />
      <path d={'M' + RIDGE.map((p) => p.join(' ')).join(' L')} fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d={'M' + RIDGE.filter((p) => p[0] <= x).map((p) => p.join(' ')).join(' L') + ` L${x} ${ridgeAt(x)}`} fill="none" stroke="var(--ember)" strokeWidth="2.6" />
      {LEVELS.map((l) => {
        const lx = pos(l.min); const ly = ridgeAt(lx)
        return (
          <g key={l.id}>
            <line x1={lx} y1={ly} x2={lx} y2={ly - 18} stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 2" />
            <text x={Math.min(lx + 4, 530)} y={ly - 22} fontSize="10" fill="currentColor" className="mono-svg">{l.name}</text>
          </g>
        )
      })}
      <circle cx={x} cy={ridgeAt(x)} r="5" fill="var(--ember)" stroke="var(--paper)" strokeWidth="2" />
    </svg>
  )
}

export default function Club() {
  const { club, level, multiplier, doublePoints, outingDays, setOuting, resetDemo } = useStore()
  const next = nextLevel(club.lifetime)
  const [dest, setDest] = useState(club.outing?.destination ?? DESTINATIONS[0].name)
  const [date, setDate] = useState(club.outing?.date ?? '')
  const minDate = new Date().toISOString().slice(0, 10)
  const outingDest = DESTINATIONS.find((d) => d.name === club.outing?.destination)
  const kit = outingDest ? getKit(outingDest.kit) : null
  const checked = club.outing?.checked ?? []

  const toggleCheck = (id) => setOuting({ ...club.outing, checked: checked.includes(id) ? checked.filter((c) => c !== id) : [...checked, id] })

  return (
    <>
      <section className="club-hero">
        <Topo className="hero-topo" peaks={[[75, 50, 6]]} rings={16} spacing={20} />
        <div className="container club-hero-grid">
          <div>
            <span className="eyebrow light">Club Cumbre · programa de puntos</span>
            <h1 className="display-sm">Cada salida suma</h1>
            <p className="lead">Ganas 1 punto por cada dólar. Subes de nivel como en una ascensión: del campamento base a la cumbre.</p>
          </div>
          <div className="club-balance">
            <span className="mono small">Saldo disponible</span>
            <strong>{club.balance}<small> pts</small></strong>
            <span>Nivel <b>{level.name}</b> · {level.altitude}</span>
            <span className="mono small">Multiplicador actual ×{multiplier.toFixed(1).replace('.', ',')}{doublePoints ? ' (incluye puntos dobles)' : ''}</span>
          </div>
        </div>
      </section>

      <div className="container page club">
        <section className="club-card ascent-card">
          <div className="club-card-head">
            <h2>Tu ascenso</h2>
            <span className="mono muted small">{club.lifetime} pts acumulados</span>
          </div>
          <Ascent lifetime={club.lifetime} />
          <p className="muted">{next ? <>Te faltan <b>{next.min - club.lifetime} puntos</b> para llegar a <b>{next.name}</b>.</> : 'Llegaste a la cumbre: disfruta todos los beneficios.'}</p>
          <div className="levels">
            {LEVELS.map((l) => (
              <article key={l.id} className={`level ${l.id === level.id ? 'on' : ''}`}>
                <span className="mono small">{l.altitude} · desde {l.min} pts</span>
                <h3>{l.name}</h3>
                <ul>{l.perks.map((p) => <li key={p}>{p}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section className="club-card outing-card">
          <div className="club-card-head">
            <h2><IconPeak width={22} height={22} /> Tu próxima salida</h2>
            {doublePoints && <span className="tag tag-accent">Puntos dobles activos</span>}
          </div>
          {!club.outing ? (
            <>
              <p className="muted">Registra a dónde vas y cuándo. Durante los {DOUBLE_POINTS_DAYS} días previos tus compras suman el doble, y te armamos la lista de equipo.</p>
              <form className="outing-form" onSubmit={(e) => { e.preventDefault(); if (date) setOuting({ destination: dest, date, checked: [] }) }}>
                <label className="field-block">
                  <span>Destino</span>
                  <select value={dest} onChange={(e) => setDest(e.target.value)}>
                    {DESTINATIONS.map((d) => <option key={d.name} value={d.name}>{d.name} · {d.altitude}</option>)}
                  </select>
                </label>
                <label className="field-block">
                  <span>Fecha</span>
                  <input type="date" value={date} min={minDate} onChange={(e) => setDate(e.target.value)} required />
                </label>
                <button className="btn btn-primary" type="submit"><IconCalendar width={18} height={18} /> Registrar salida</button>
              </form>
            </>
          ) : (
            <div className="outing">
              <div className="outing-main">
                <div className="countdown">
                  <strong>{outingDays < 0 ? '✓' : outingDays}</strong>
                  <span>{outingDays < 0 ? 'Salida realizada' : outingDays === 0 ? '¡Es hoy!' : outingDays === 1 ? 'día' : 'días'}</span>
                </div>
                <div>
                  <h3>{club.outing.destination}</h3>
                  <span className="muted">{outingDest?.altitude} · {dateLong(club.outing.date + 'T12:00:00')}</span>
                  <p className="small">
                    {doublePoints
                      ? 'Tus compras de estos días suman puntos dobles.'
                      : outingDays > DOUBLE_POINTS_DAYS
                        ? `Los puntos dobles se activan ${outingDays - DOUBLE_POINTS_DAYS} días antes de tu salida.`
                        : 'Registra tu siguiente salida para volver a activar los puntos dobles.'}
                  </p>
                  <button className="link-btn" onClick={() => setOuting(null)}>Cambiar salida</button>
                </div>
              </div>
              {kit && (
                <div className="checklist">
                  <span className="eyebrow">Lista de equipo · kit {kit.name}</span>
                  <ul>
                    {kit.items.map((it) => {
                      const p = getProduct(it.productId)
                      const on = checked.includes(it.productId)
                      return (
                        <li key={it.productId} className={on ? 'on' : ''}>
                          <label>
                            <input type="checkbox" checked={on} onChange={() => toggleCheck(it.productId)} />
                            <span className="box">{on && <IconCheck width={13} height={13} />}</span>
                            <span className="thumb-xs"><ProductArt type={p.art} color={p.colors[0].hex} title="" /></span>
                            <span>{p.name}{it.optional ? <small className="muted"> · opcional</small> : ''}</span>
                          </label>
                        </li>
                      )
                    })}
                  </ul>
                  <Link to={`/kits/${kit.id}`} className="btn btn-primary btn-sm">Completar lo que me falta</Link>
                </div>
              )}
            </div>
          )}
        </section>

        <section className="club-card">
          <div className="club-card-head"><h2>Canjea tus puntos</h2></div>
          <div className="rewards">
            {REWARDS.map((r) => {
              const can = club.balance >= r.points
              return (
                <article key={r.id} className={`reward ${can ? '' : 'locked'}`}>
                  <strong>${r.value}</strong>
                  <span>de descuento</span>
                  <span className="mono small">{r.points} pts</span>
                  <span className="tiny muted">{can ? 'Disponible al confirmar tu pedido' : `Te faltan ${r.points - club.balance} pts`}</span>
                </article>
              )
            })}
          </div>
        </section>

        <section className="club-card">
          <div className="club-card-head"><h2>Movimientos</h2><button className="link-btn" onClick={resetDemo}>Reiniciar demo</button></div>
          <ul className="history">
            {club.history.map((h, i) => (
              <li key={i}>
                <span className="mono tiny muted">{dateLong(h.date + 'T12:00:00')}</span>
                <span>{h.label}</span>
                <span className={h.points >= 0 ? 'plus' : 'minus'}><IconStar width={13} height={13} /> {h.points > 0 ? '+' : ''}{h.points}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  )
}
