import { Link } from 'react-router-dom'
import { Heart, ShoppingBag } from 'lucide-react'
import SafeImage from '../common/SafeImage'
import StarRating from '../common/StarRating'
import Price from '../common/Price'
import WishlistButton from './WishlistButton'
import { useCart } from '../../context/CartContext'
import { formatCategory } from '../../utils/format'

export default function ProductCard({ product, list = false }) {
  const { addToCart } = useCart()
  const link = `/products/${product.id}`
  const soldOut = product.stock === 0

  return (
    <article
      className={`card group relative flex min-w-0 overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-lift ${
        list ? 'flex-row' : 'flex-col'
      }`}
    >
      <Link
        to={link}
        tabIndex={-1}
        aria-hidden="true"
        className={`block shrink-0 bg-slate-50 ${list ? 'w-28 sm:w-56' : 'aspect-square'}`}
      >
        <SafeImage
          src={product.thumbnail}
          alt=""
          className="h-full w-full p-4 transition duration-500 group-hover:scale-105"
        />
      </Link>

      <WishlistButton
        product={product}
        icon={Heart}
        className="absolute top-2 left-2 size-9 rounded-full bg-white shadow-card"
      />

      <div className="flex min-w-0 flex-1 flex-col p-3 sm:p-4">
        <p className="truncate text-xs font-medium tracking-wide text-indigo-600 uppercase">
          {formatCategory(product.category)}
        </p>
        <h3 className="mt-1 line-clamp-2 text-sm font-semibold sm:text-base">
          <Link to={link} className="hover:text-indigo-700">
            {product.title}
          </Link>
        </h3>
        <div className="mt-1.5">
          <StarRating rating={product.rating} />
        </div>
        {list && (
          <p className="mt-2 hidden text-sm text-slate-500 sm:line-clamp-2">
            {product.description}
          </p>
        )}
        <div className="mt-auto pt-3">
          <Price product={product} />
          <button
            type="button"
            onClick={() => addToCart(product)}
            disabled={soldOut}
            className={`btn-dark mt-3 px-3 py-2 ${list ? 'w-full sm:w-44' : 'w-full'}`}
          >
            <ShoppingBag className="size-4" />
            {soldOut ? 'Sold out' : 'Add to cart'}
          </button>
        </div>
      </div>
    </article>
  )
}
