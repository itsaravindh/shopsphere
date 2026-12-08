import { useEffect } from 'react'

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ShopSphere` : 'ShopSphere – Shop smarter'
  }, [title])
}
