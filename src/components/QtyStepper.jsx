import { IconMinus, IconPlus } from './Icons.jsx'

export default function QtyStepper({ value, onChange, min = 0, max = 20, small = false }) {
  return (
    <div className={`stepper ${small ? 'small' : ''}`}>
      <button type="button" aria-label="Restar" onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min}><IconMinus width={15} height={15} /></button>
      <span aria-live="polite">{value}</span>
      <button type="button" aria-label="Sumar" onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max}><IconPlus width={15} height={15} /></button>
    </div>
  )
}
