const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
const date = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

export const formatPrice = (value) => currency.format(value)

export const formatDate = (value) => date.format(new Date(value))

export const plural = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`

export const formatCategory = (slug = '') =>
  slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
