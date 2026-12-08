import { Minus, Plus } from 'lucide-react'

export default function QuantitySelector({ value, max, onChange, label }) {
  const button =
    'flex size-10 items-center justify-center transition hover:bg-slate-100 disabled:opacity-30'

  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex items-center overflow-hidden rounded-xl border border-slate-300"
    >
      <button
        type="button"
        className={button}
        onClick={() => onChange(value - 1)}
        disabled={value <= 1}
        aria-label="Decrease quantity"
      >
        <Minus className="size-4" />
      </button>
      <output className="w-9 text-center text-sm font-bold text-navy-900">{value}</output>
      <button
        type="button"
        className={button}
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label="Increase quantity"
      >
        <Plus className="size-4" />
      </button>
    </div>
  )
}
