import ProductCard from './ProductCard'
import { ProductCardSkeleton } from '../common/Skeletons'

const LAYOUTS = {
  grid: 'grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4',
  compact: 'grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3',
  list: 'grid grid-cols-1 gap-4',
}

export default function ProductGrid({ products, loading, layout = 'grid', skeletons = 4 }) {
  const list = layout === 'list'

  return (
    <div className={LAYOUTS[layout]} aria-busy={loading}>
      {loading
        ? Array.from({ length: skeletons }, (_, index) => (
            <ProductCardSkeleton key={index} list={list} />
          ))
        : products.map((product) => (
            <ProductCard key={product.id} product={product} list={list} />
          ))}
    </div>
  )
}
