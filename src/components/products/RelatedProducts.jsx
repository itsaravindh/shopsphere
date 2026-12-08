import { useCallback } from 'react'
import ProductGrid from './ProductGrid'
import { ErrorState } from '../common/StateMessage'
import { useFetch } from '../../hooks/useFetch'
import { getProductsByCategory } from '../../services/productService'

export default function RelatedProducts({ category, excludeId }) {
  const fetcher = useCallback(
    (signal) => getProductsByCategory(category, { limit: 5 }, signal),
    [category],
  )
  const { data, loading, error, retry } = useFetch(fetcher)
  const related = data?.products.filter((item) => item.id !== excludeId).slice(0, 4) ?? []

  if (!loading && !error && related.length === 0) return null

  return (
    <section>
      <h2 className="mb-5 text-xl font-extrabold">Related products</h2>
      {error ? (
        <ErrorState error={error} onRetry={retry} />
      ) : (
        <ProductGrid products={related} loading={loading} />
      )}
    </section>
  )
}
