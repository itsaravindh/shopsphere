import { useCallback } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import ProductGrid from './ProductGrid'
import { ErrorState } from '../common/StateMessage'
import { useFetch } from '../../hooks/useFetch'
import { getProducts } from '../../services/productService'

export default function ProductSection({ title, subtitle, sortBy, link = '/products' }) {
  const fetcher = useCallback(
    (signal) => getProducts({ limit: 4, sortBy, order: 'desc' }, signal),
    [sortBy],
  )
  const { data, loading, error, retry } = useFetch(fetcher)

  return (
    <section className="container-page">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight">{title}</h2>
          <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
        </div>
        <Link
          to={link}
          className="flex shrink-0 items-center gap-1 text-sm font-semibold text-indigo-600 hover:gap-2"
        >
          View all <ArrowRight className="size-4" />
        </Link>
      </div>
      {error ? (
        <ErrorState error={error} onRetry={retry} />
      ) : (
        <ProductGrid products={data?.products} loading={loading} />
      )}
    </section>
  )
}
