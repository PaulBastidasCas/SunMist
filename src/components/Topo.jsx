import { useMemo } from 'react'

// Curvas de nivel generadas: el motivo gráfico de la marca (mapa topográfico).
function contour(cx, cy, r, seed, wobble) {
  const pts = []
  const n = 72
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2
    const k = 1
      + wobble * Math.sin(a * 3 + seed)
      + wobble * 0.6 * Math.sin(a * 5 + seed * 1.7)
      + wobble * 0.35 * Math.cos(a * 2 + seed * 0.6)
    pts.push([cx + Math.cos(a) * r * k * 1.35, cy + Math.sin(a) * r * k])
  }
  return 'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + 'Z'
}

const DEFAULT_PEAKS = [[78, 30, 7], [18, 80, 5]]

export default function Topo({ className = '', peaks = DEFAULT_PEAKS, rings = 14, spacing = 22 }) {
  const paths = useMemo(() => {
    const out = []
    peaks.forEach(([px, py, seed], pi) => {
      for (let i = 1; i <= rings; i++) {
        out.push({ d: contour(px * 10, py * 6, i * spacing, seed + i * 0.13, 0.08 + i * 0.006), major: i % 5 === 0, key: `${pi}-${i}` })
      }
    })
    return out
  }, [peaks, rings, spacing])

  return (
    <svg className={`topo ${className}`} viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {paths.map((p) => (
        <path key={p.key} d={p.d} fill="none" stroke="currentColor" strokeWidth={p.major ? 1.3 : 0.6} />
      ))}
    </svg>
  )
}
