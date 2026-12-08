import api from './api'
import { PAGE_SIZE } from '../utils/constants'
import { getFinalPrice } from '../utils/price'

const get = async (url, config) => (await api.get(url, config)).data

export const getProducts = (params = {}, signal) =>
  get('/products', { params: { limit: 30, skip: 0, ...params }, signal })

export const getProduct = (id, signal) => get(`/products/${encodeURIComponent(id)}`, { signal })

export const searchProducts = (q, params = {}, signal) =>
  get('/products/search', { params: { q: q.toLowerCase(), ...params }, signal })

export const getProductsByCategory = (category, params = {}, signal) =>
  get(`/products/category/${encodeURIComponent(category)}`, { params, signal })

// Categories and category artwork rarely change, so each is requested once per visit.
function once(loader) {
  let promise
  return () => {
    promise ??= loader().catch((error) => {
      promise = undefined // allow a retry after a failure
      throw error
    })
    return promise
  }
}

export const getCategories = once(() => get('/products/categories'))

/** One real product image per category, taken from a single lightweight request. */
export const getCategoryImages = once(async () => {
  const { products } = await get('/products', {
    params: { limit: 0, select: 'category,thumbnail' },
  })
  const images = {}
  for (const { category, thumbnail } of products) images[category] ??= thumbnail
  return images
})

function fetchList({ q, category }, params, signal) {
  if (q) return searchProducts(q, params, signal)
  if (category) return getProductsByCategory(category, params, signal)
  return getProducts(params, signal)
}

/**
 * Returns one page of products for the catalogue screen.
 *
 * The API paginates (limit/skip) and sorts by rating, so that is used whenever possible.
 * It cannot filter by price, sort by *discounted* price, or search inside a category.
 * For those cases the full match list is fetched once and processed here.
 */
export async function getProductPage(
  { q, category, sort, min, max, page = 1 },
  signal,
) {
  const skip = (page - 1) * PAGE_SIZE
  const hasPriceFilter = min !== '' || max !== ''
  const needsClientSide = hasPriceFilter || sort.startsWith('price') || Boolean(q && category)

  if (!needsClientSide) {
    const params = { limit: PAGE_SIZE, skip }
    if (sort === 'rating') Object.assign(params, { sortBy: 'rating', order: 'desc' })
    const data = await fetchList({ q, category }, params, signal)
    return { products: data.products, total: data.total }
  }

  const data = await fetchList({ q, category }, { limit: 0 }, signal)
  let products = data.products.filter((product) => {
    const price = getFinalPrice(product)
    return (
      (!category || product.category === category) &&
      (min === '' || price >= Number(min)) &&
      (max === '' || price <= Number(max))
    )
  })

  const comparators = {
    'price-asc': (a, b) => getFinalPrice(a) - getFinalPrice(b),
    'price-desc': (a, b) => getFinalPrice(b) - getFinalPrice(a),
    rating: (a, b) => b.rating - a.rating,
  }
  if (comparators[sort]) products = [...products].sort(comparators[sort])

  return { products: products.slice(skip, skip + PAGE_SIZE), total: products.length }
}
