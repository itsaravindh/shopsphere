import { createContext, useCallback, useContext, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { useToast } from './ToastContext'
import { MAX_PER_ITEM, STORAGE_KEYS } from '../utils/constants'
import { getCartTotals } from '../utils/price'

const CartContext = createContext(null)

export const getMaxQuantity = (product) => Math.min(product.stock, MAX_PER_ITEM)

export function CartProvider({ children }) {
  const [items, setItems] = useLocalStorage(STORAGE_KEYS.cart, [], Array.isArray)
  const notify = useToast()

  /** Returns true if something was added, so callers can react (e.g. wishlist "move"). */
  const addToCart = useCallback(
    (product, quantity = 1) => {
      const { id, title, price, discountPercentage, thumbnail, category, stock } = product
      const existing = items.find((item) => item.id === id)
      const current = existing?.quantity ?? 0
      const next = Math.min(current + quantity, getMaxQuantity(product))

      if (next <= current) {
        notify(stock === 0 ? 'This item is out of stock' : 'Maximum quantity reached', 'error')
        return false
      }

      const entry = {
        id,
        title,
        price,
        discountPercentage,
        thumbnail,
        category,
        stock,
        quantity: next,
      }
      setItems((list) =>
        list.some((item) => item.id === id)
          ? list.map((item) => (item.id === id ? entry : item))
          : [...list, entry],
      )
      notify(
        next - current < quantity
          ? `Only ${next - current} more could be added (limit ${getMaxQuantity(product)})`
          : `${title} added to cart`,
      )
      return true
    },
    [items, setItems, notify],
  )

  const updateQuantity = useCallback(
    (id, quantity) => {
      setItems((list) =>
        list.map((item) =>
          item.id === id
            ? { ...item, quantity: Math.max(1, Math.min(quantity, getMaxQuantity(item))) }
            : item,
        ),
      )
    },
    [setItems],
  )

  const removeFromCart = useCallback(
    (id) => {
      setItems((list) => list.filter((item) => item.id !== id))
      notify('Item removed from cart', 'info')
    },
    [setItems, notify],
  )

  const clearCart = useCallback(() => setItems([]), [setItems])

  const value = useMemo(
    () => ({
      items,
      totals: getCartTotals(items),
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
    }),
    [items, addToCart, updateQuantity, removeFromCart, clearCart],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)
