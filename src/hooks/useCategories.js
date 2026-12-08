import { useFetch } from './useFetch'
import { getCategories } from '../services/productService'

export function useCategories() {
  const { data, loading, error, retry } = useFetch(getCategories)
  return { categories: data ?? [], loading, error, retry }
}
