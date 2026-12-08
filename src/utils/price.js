import { FREE_SHIPPING_THRESHOLD, SHIPPING_FEE } from './constants'

// Money is added up in whole cents to avoid floating point errors (0.1 + 0.2 !== 0.3).
const toCents = (amount) => Math.round(amount * 100)

/** DummyJSON's `price` is the list price; the discount is applied on top of it. */
export const getFinalPrice = ({ price, discountPercentage = 0 }) =>
  Math.round(toCents(price) * (1 - discountPercentage / 100)) / 100

export function getCartTotals(items) {
  let subtotal = 0
  let discounted = 0
  let count = 0

  for (const item of items) {
    subtotal += toCents(item.price) * item.quantity
    discounted += toCents(getFinalPrice(item)) * item.quantity
    count += item.quantity
  }

  const shipping =
    count === 0 || discounted >= toCents(FREE_SHIPPING_THRESHOLD) ? 0 : toCents(SHIPPING_FEE)

  return {
    count,
    subtotal: subtotal / 100,
    discount: (subtotal - discounted) / 100,
    shipping: shipping / 100,
    total: (discounted + shipping) / 100,
  }
}
