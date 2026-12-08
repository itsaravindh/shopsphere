import { useWishlist } from '../../context/WishlistContext'

export default function WishlistButton({ product, icon: Icon, className = '', children }) {
  const { isWishlisted, toggleWishlist } = useWishlist()
  const saved = isWishlisted(product.id)

  return (
    <button
      type="button"
      onClick={() => toggleWishlist(product)}
      aria-pressed={saved}
      aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
      className={`flex items-center justify-center gap-2 transition hover:text-rose-500 ${saved ? 'text-rose-500' : 'text-slate-500'} ${className}`}
    >
      <Icon className={`size-4.5 ${saved ? 'fill-current' : ''}`} />
      {children?.(saved)}
    </button>
  )
}
