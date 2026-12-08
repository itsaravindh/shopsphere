import { useState } from 'react'
import { useCategories } from '../../hooks/useCategories'
import { PRICE_PRESETS } from '../../utils/constants'

function PriceForm({ min, max, onApply }) {
  const [range, setRange] = useState({ min, max })

  const submit = (event) => {
    event.preventDefault()
    let { min: low, max: high } = range
    if (low !== '' && high !== '' && Number(low) > Number(high)) [low, high] = [high, low]
    onApply({ min: low, max: high })
  }

  const input = (key, label) => (
    <input
      type="number"
      min="0"
      step="any"
      inputMode="decimal"
      value={range[key]}
      onChange={(event) => setRange({ ...range, [key]: event.target.value })}
      placeholder={label}
      aria-label={`${label}imum price`}
      className="input min-w-0 px-2.5 py-2"
    />
  )

  return (
    <form onSubmit={submit} className="flex items-center gap-2">
      {input('min', 'Min')}
      <span aria-hidden="true">–</span>
      {input('max', 'Max')}
      <button type="submit" className="btn-primary px-3 py-2">
        Go
      </button>
    </form>
  )
}

export default function FilterPanel({ category, min, max, onChange }) {
  const { categories, loading } = useCategories()
  const heading = 'mb-3 text-sm font-bold text-navy-900'

  return (
    <div className="space-y-8">
      <section>
        <h2 className={heading}>Price range</h2>
        <PriceForm key={`${min}-${max}`} min={min} max={max} onApply={onChange} />
        <div className="mt-3 flex flex-wrap gap-2">
          {PRICE_PRESETS.map((preset) => {
            const active = preset.min === min && preset.max === max
            return (
              <button
                key={preset.label}
                type="button"
                aria-pressed={active}
                onClick={() =>
                  onChange(active ? { min: '', max: '' } : { min: preset.min, max: preset.max })
                }
                className={`rounded-full border px-3 py-1.5 text-xs font-medium ${
                  active
                    ? 'border-indigo-600 bg-indigo-600 text-white'
                    : 'border-slate-300 hover:border-indigo-400'
                }`}
              >
                {preset.label}
              </button>
            )
          })}
        </div>
      </section>

      <fieldset>
        <legend className={heading}>Category</legend>
        <div className="max-h-96 space-y-1 overflow-y-auto pr-1">
          {[{ slug: '', name: 'All categories' }, ...categories].map(({ slug, name }) => (
            <label
              key={slug}
              className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm hover:bg-slate-50"
            >
              <input
                type="radio"
                name="category"
                checked={category === slug}
                onChange={() => onChange({ category: slug })}
                className="accent-indigo-600"
              />
              {name}
            </label>
          ))}
          {loading && <div className="skeleton h-32" />}
        </div>
      </fieldset>
    </div>
  )
}
