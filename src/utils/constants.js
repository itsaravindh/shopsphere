export const PAGE_SIZE = 12
export const FREE_SHIPPING_THRESHOLD = 50
export const SHIPPING_FEE = 5.99
export const MAX_PER_ITEM = 10

export const STORAGE_KEYS = {
  cart: 'shopsphere:cart',
  wishlist: 'shopsphere:wishlist',
  users: 'shopsphere:users',
  session: 'shopsphere:session',
  orders: 'shopsphere:orders',
  view: 'shopsphere:view',
}

export const SORT_OPTIONS = [
  { value: '', label: 'Recommended' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
]

export const PRICE_PRESETS = [
  { label: 'Under $25', min: '', max: '25' },
  { label: '$25 – $100', min: '25', max: '100' },
  { label: '$100 – $1,000', min: '100', max: '1000' },
  { label: 'Over $1,000', min: '1000', max: '' },
]

export const PAYMENT_METHODS = [
  { value: 'card', label: 'Credit / Debit Card', hint: 'Simulated. No card details are collected.' },
  { value: 'upi', label: 'UPI', hint: 'Simulated. No payment request is sent.' },
  { value: 'cod', label: 'Cash on Delivery', hint: 'Pay when your demo order arrives.' },
]
