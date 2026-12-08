import { Link } from 'react-router-dom'
import { Heart, ShoppingBag, Trash2 } from 'lucide-react'
import SafeImage from '../components/common/SafeImage'
import Price from '../components/common/Price'
import { EmptyState } from '../components/common/StateMessage'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { usePageTitle } from '../hooks/usePageTitle'

export default function Wishlist() {
  usePageTitle('Wishlist')
  const { items, removeFromWishlist } = useWishlist()
  const { addToCart } = useCart()

  if (items.length === 0) {
    return (
      <EmptyState
        icon={Heart}
        title="Your wishlist is empty"
        message="Tap the heart on any product to save it for later."
      >
        <Link to="/products" className="btn-primary">
          Browse products
        </Link>
      </EmptyState>
    )
  }

  const moveToCart = (item) => {
    if (addToCart(item)) removeFromWishlist(item.id)
  }

  return (
    <div className="container-page py-8">
      <h1 className="page-title">
        My wishlist <span className="text-slate-400">({items.length})</span>
      </h1>
      <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
        {items.map((item) => (
          <li key={item.id} className="card flex min-w-0 flex-col overflow-hidden">
            <Link to={`/products/${item.id}`} className="aspect-square bg-slate-50">
              <SafeImage src={item.thumbnail} alt={item.title} className="h-full w-full p-4" />
            </Link>
            <div className="flex flex-1 flex-col p-3 sm:p-4">
              <h2 className="line-clamp-2 text-sm font-semibold">
                <Link to={`/products/${item.id}`}>{item.title}</Link>
              </h2>
              <div className="mt-auto pt-3">
                <Price product={item} />
                <button
                  type="button"
                  onClick={() => moveToCart(item)}
                  disabled={item.stock === 0}
                  className="btn-dark mt-3 w-full px-2 py-2"
                >
                  <ShoppingBag className="size-4" /> Move to cart
                </button>
                <button
                  type="button"
                  onClick={() => removeFromWishlist(item.id)}
                  className="btn-danger mt-2 w-full px-2 py-2"
                >
                  <Trash2 className="size-4" /> Remove
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
