import { useCallback, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Heart, ShoppingBag, Truck } from 'lucide-react'
import ProductGallery from '../components/products/ProductGallery'
import { ProductReviews, ProductSpecs } from '../components/products/ProductInfo'
import RelatedProducts from '../components/products/RelatedProducts'
import WishlistButton from '../components/products/WishlistButton'
import Breadcrumbs from '../components/common/Breadcrumbs'
import StarRating from '../components/common/StarRating'
import Price from '../components/common/Price'
import QuantitySelector from '../components/common/QuantitySelector'
import { ProductDetailsSkeleton } from '../components/common/Skeletons'
import { ErrorState } from '../components/common/StateMessage'
import NotFound from './NotFound'
import { getMaxQuantity, useCart } from '../context/CartContext'
import { useFetch } from '../hooks/useFetch'
import { usePageTitle } from '../hooks/usePageTitle'
import { getProduct } from '../services/productService'
import { formatCategory } from '../utils/format'

function StockBadge({ stock }) {
  const [label, style] =
    stock === 0
      ? ['Out of stock', 'bg-rose-50 text-rose-700']
      : stock <= 10
        ? [`Only ${stock} left`, 'bg-amber-50 text-amber-800']
        : [`In stock (${stock} available)`, 'bg-emerald-50 text-emerald-700']

  return <p className={`w-fit rounded-full px-3 py-1 text-xs font-bold ${style}`}>{label}</p>
}

function PurchasePanel({ product }) {
  const [quantity, setQuantity] = useState(1)
  const { addToCart } = useCart()
  const navigate = useNavigate()
  const soldOut = product.stock === 0

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-3">
        <QuantitySelector
          label="Quantity"
          value={quantity}
          max={getMaxQuantity(product)}
          onChange={setQuantity}
        />
        <button
          type="button"
          className="btn-primary flex-1"
          disabled={soldOut}
          onClick={() => addToCart(product, quantity)}
        >
          <ShoppingBag className="size-4" /> Add to cart
        </button>
      </div>
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          className="btn-dark flex-1"
          disabled={soldOut}
          onClick={() => {
            addToCart(product, quantity)
            navigate('/cart')
          }}
        >
          Buy now
        </button>
        <WishlistButton product={product} icon={Heart} className="btn-outline flex-1">
          {(saved) => (saved ? 'Saved' : 'Add to wishlist')}
        </WishlistButton>
      </div>
    </div>
  )
}

export default function ProductDetails() {
  const { id } = useParams()
  const fetcher = useCallback((signal) => getProduct(id, signal), [id])
  const { data: product, loading, error, retry } = useFetch(fetcher)
  usePageTitle(product?.title ?? 'Product')

  if (error) {
    // DummyJSON answers 404 for unknown IDs.
    if (error.status === 404) return <NotFound />
    return <ErrorState error={error} onRetry={retry} />
  }

  if (loading) {
    return (
      <div className="container-page py-8">
        <ProductDetailsSkeleton />
      </div>
    )
  }

  return (
    <div className="container-page py-6">
      <Breadcrumbs
        items={[
          { label: 'Products', to: '/products' },
          {
            label: formatCategory(product.category),
            to: `/products?category=${product.category}`,
          },
          { label: product.title },
        ]}
      />
      {/* key resets the selected image and quantity when moving between products */}
      <div key={product.id} className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <ProductGallery product={product} />
        <div className="min-w-0 space-y-5">
          {product.brand && (
            <p className="text-sm font-bold tracking-wider text-indigo-600 uppercase">
              {product.brand}
            </p>
          )}
          <h1 className="page-title">{product.title}</h1>
          <p className="flex items-center gap-2 text-sm text-slate-500">
            <StarRating rating={product.rating} />
            <span>· {product.reviews?.length ?? 0} reviews</span>
          </p>
          <Price product={product} large />
          <StockBadge stock={product.stock} />
          <p className="leading-relaxed">{product.description}</p>
          <PurchasePanel product={product} />
          {product.shippingInformation && (
            <p className="flex items-center gap-2 text-sm text-slate-500">
              <Truck className="size-4" /> {product.shippingInformation}
            </p>
          )}
        </div>
      </div>

      <div className="mt-14 grid gap-10 lg:grid-cols-2">
        <ProductSpecs product={product} />
        <ProductReviews reviews={product.reviews} />
      </div>

      <div className="mt-14">
        <RelatedProducts category={product.category} excludeId={product.id} />
      </div>
    </div>
  )
}
