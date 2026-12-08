import { useRef } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useCategories } from '../../hooks/useCategories'

export default function CategoryNav() {
  const { categories, loading, error, retry } = useCategories()
  const { pathname } = useLocation()
  const [params] = useSearchParams()
  const active = pathname === '/products' ? (params.get('category') ?? 'all') : null

  const listRef = useRef(null)
  const scroll = (direction) =>
    listRef.current.scrollBy({ left: direction * 480, behavior: 'smooth' })
  const arrow = 'shrink-0 rounded-full border border-slate-200 p-1.5 hover:bg-indigo-50'

  const links = [{ slug: 'all', name: 'All Products' }, ...categories]

  return (
    <nav aria-label="Categories" className="border-t border-slate-100">
      <div className="container-page flex items-center gap-2 py-2">
        <button type="button" onClick={() => scroll(-1)} aria-label="Scroll categories left" className={arrow}>
          <ChevronLeft className="size-4" />
        </button>
        <ul ref={listRef} className="scrollbar-none flex min-w-0 flex-1 gap-1 overflow-x-auto">
        {links.map(({ slug, name }) => (
          <li key={slug} className="shrink-0">
            <Link
              to={slug === 'all' ? '/products' : `/products?category=${slug}`}
              className={`block rounded-full px-3.5 py-1.5 text-sm font-medium whitespace-nowrap transition ${
                active === slug
                  ? 'bg-navy-900 text-white'
                  : 'text-slate-600 hover:bg-indigo-50 hover:text-indigo-700'
              }`}
            >
              {name}
            </Link>
          </li>
        ))}
        {loading &&
          [1, 2, 3, 4, 5].map((n) => <li key={n} className="skeleton h-8 w-24 shrink-0" />)}
        {error && (
          <li>
            <button type="button" onClick={retry} className="px-3 py-1.5 text-sm text-rose-600">
              Categories failed to load. Retry
            </button>
          </li>
        )}
        </ul>
        <button type="button" onClick={() => scroll(1)} aria-label="Scroll categories right" className={arrow}>
          <ChevronRight className="size-4" />
        </button>
      </div>
    </nav>
  )
}
