export const money = (n) =>
  '$' + Number(n).toLocaleString('es-EC', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

export const moneyShort = (n) =>
  Number.isInteger(n) ? '$' + n : money(n)

export const dateLong = (iso) =>
  new Date(iso).toLocaleDateString('es-EC', { day: 'numeric', month: 'long', year: 'numeric' })

export const dateTime = (iso) =>
  new Date(iso).toLocaleString('es-EC', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })

export const daysUntil = (isoDate) => {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const d = new Date(isoDate + 'T00:00:00')
  return Math.round((d - today) / 86400000)
}

export const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`
