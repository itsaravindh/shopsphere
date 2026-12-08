import { useCallback, useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { LayoutGrid, List, PackageSearch, SlidersHorizontal, X } from 'lucide-react'
import ProductGrid from '../components/products/ProductGrid'
import FilterPanel from '../components/products/FilterPanel'
import Pagination from '../components/common/Pagination'
import Breadcrumbs from '../components/common/Breadcrumbs'
import { EmptyState, ErrorState } from '../components/common/StateMessage'
import { useFetch } from '../hooks/useFetch'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { usePageTitle } from '../hooks/usePageTitle'
import { getProductPage } from '../services/productService'
import { PAGE_SIZE, SORT_OPTIONS, STORAGE_KEYS } from '../utils/constants'
import { formatCategory, plural } from '../utils/format'

export default function Products() {
  // The URL is the single source of truth, so results can be shared, refreshed and "backed" to.
  const [params, setParams] = useSearchParams()
  const q = params.get('q')?.trim() ?? ''
  const category = params.get('category') ?? ''
  const sort = SORT_OPTIONS.some((o) => o.value === params.get('sort')) ? params.get('sort') : ''
  const min = params.get('min') ?? ''
  const max = params.get('max') ?? ''
  const page = Math.max(1, Math.floor(Number(params.get('page'))) || 1)

  const [view, setView] = useLocalStorage(STORAGE_KEYS.view, 'grid', (v) =>
    ['grid', 'list'].includes(v),
  )
  const [filtersOpen, setFiltersOpen] = useState(false)

  const fetcher = useCallback(
    (signal) => getProductPage({ q, category, sort, min, max, page }, signal),
    [q, category, sort, min, max, page],
  )
  const { data, loading, error, retry } = useFetch(fetcher)
  const total = data?.total ?? 0
  const totalPages = Math.ceil(total / PAGE_SIZE)

  const update = useCallback(
    (changes, options) => {
      setParams((current) => {
        const next = new URLSearchParams(current)
        // Changing any filter returns to page 1.
        next.delete('page')
        for (const [key, value] of Object.entries(changes)) {
          if (value === '' || (key === 'page' && value === 1)) next.delete(key)
          else next.set(key, value)
        }
        return next
      }, options)
    },
    [setParams],
  )

  // A hand-typed ?page=999 falls back to the last real page.
  useEffect(() => {
    if (totalPages > 0 && page > totalPages) update({ page: totalPages }, { replace: true })
  }, [page, totalPages, update])

  const title = q ? `Results for “${q}”` : category ? formatCategory(category) : 'All products'
  usePageTitle(title)

  const chips = [
    q && { label: `Search: ${q}`, clear: { q: '' } },
    category && { label: formatCategory(category), clear: { category: '' } },
    (min || max) && { label: `Price: $${min || 0} – ${max ? `$${max}` : 'any'}`, clear: { min: '', max: '' } },
  ].filter(Boolean)

  const clearAll = () => setParams({})

  return (
    <div className="container-page py-6">
      <Breadcrumbs items={[{ label: 'Products' }]} />
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <h1 className="page-title break-words">{title}</h1>
          <p className="mt-1 text-sm text-slate-500" aria-live="polite">
            {loading ? 'Loading products…' : `${plural(total, 'product')} found`}
          </p>
        </div>
        <div className="flex w-full items-center gap-2 sm:w-auto">
          <button
            type="button"
            className="btn-outline lg:hidden"
            onClick={() => setFiltersOpen((open) => !open)}
            aria-expanded={filtersOpen}
          >
            <SlidersHorizontal className="size-4" /> Filters
          </button>
          <select
            value={sort}
            onChange={(event) => update({ sort: event.target.value })}
            aria-label="Sort products"
            className="input min-w-0 flex-1 sm:w-52"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <div className="flex rounded-xl border border-slate-300 p-1">
            {[
              { value: 'grid', Icon: LayoutGrid, label: 'Grid view' },
              { value: 'list', Icon: List, label: 'List view' },
            ].map(({ value, Icon, label }) => (
              <button
                key={value}
                type="button"
                onClick={() => setView(value)}
                aria-label={label}
                aria-pressed={view === value}
                className={`rounded-lg p-1.5 ${view === value ? 'bg-indigo-600 text-white' : ''}`}
              >
                <Icon className="size-4.5" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {chips.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {chips.map(({ label, clear }) => (
            <button
              key={label}
              type="button"
              onClick={() => update(clear)}
              aria-label={`Remove filter ${label}`}
              className="flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700"
            >
              {label} <X className="size-3.5" />
            </button>
          ))}
          <button type="button" onClick={clearAll} className="text-xs font-semibold underline">
            Clear all
          </button>
        </div>
      )}

      <div className="mt-6 grid gap-8 lg:grid-cols-[16rem_minmax(0,1fr)]">
        <aside className={`${filtersOpen ? 'card p-4' : 'hidden'} h-fit lg:block lg:border-0 lg:p-0 lg:shadow-none`}>
          <FilterPanel category={category} min={min} max={max} onChange={update} />
        </aside>

        <div className="min-w-0">
          {error ? (
            <ErrorState error={error} onRetry={retry} />
          ) : !loading && total === 0 ? (
            <EmptyState
              icon={PackageSearch}
              title="No products match"
              message="Try a different search term or remove some filters."
            >
              <button type="button" onClick={clearAll} className="btn-primary">
                Clear all filters
              </button>
            </EmptyState>
          ) : (
            <>
              <ProductGrid
                products={data?.products}
                loading={loading}
                layout={view === 'list' ? 'list' : 'compact'}
                skeletons={6}
              />
              <Pagination
                page={page}
                totalPages={totalPages}
                onChange={(next) => update({ page: next })}
              />
            </>
          )}
        </div>
      </div>
    </div>
  )
}
