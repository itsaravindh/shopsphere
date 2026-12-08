import { createContext, useCallback, useContext, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { useToast } from './ToastContext'
import { STORAGE_KEYS } from '../utils/constants'

const WishlistContext = createContext(null)

export function WishlistProvider({ children }) {
  const [items, setItems] = useLocalStorage(STORAGE_KEYS.wishlist, [], Array.isArray)
  const notify = useToast()

  const isWishlisted = useCallback((id) => items.some((item) => item.id === id), [items])

  const removeFromWishlist = useCallback(
    (id) => setItems((list) => list.filter((item) => item.id !== id)),
    [setItems],
  )

  const toggleWishlist = useCallback(
    (product) => {
      if (isWishlisted(product.id)) {
        removeFromWishlist(product.id)
        notify('Removed from wishlist', 'info')
        return
      }
      const { id, title, price, discountPercentage, thumbnail, category, stock, rating } = product
      const entry = { id, title, price, discountPercentage, thumbnail, category, stock, rating }
      setItems((list) => [...list, entry])
      notify('Saved to wishlist')
    },
    [isWishlisted, removeFromWishlist, setItems, notify],
  )

  const value = useMemo(
    () => ({ items, isWishlisted, toggleWishlist, removeFromWishlist }),
    [items, isWishlisted, toggleWishlist, removeFromWishlist],
  )

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}

export const useWishlist = () => useContext(WishlistContext)
