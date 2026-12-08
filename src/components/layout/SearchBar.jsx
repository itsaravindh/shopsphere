import { useState } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'

function SearchForm({ initialQuery }) {
  const [query, setQuery] = useState(initialQuery)
  const navigate = useNavigate()

  const submit = (event) => {
    event.preventDefault()
    const q = query.trim()
    navigate(q ? `/products?q=${encodeURIComponent(q)}` : '/products')
  }

  return (
    <form role="search" onSubmit={submit} className="relative w-full">
      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search for products…"
        aria-label="Search products"
        className="input rounded-full bg-slate-50 pr-12 pl-5"
      />
      <button
        type="submit"
        aria-label="Search"
        className="absolute inset-y-1 right-1 flex w-9 items-center justify-center rounded-full bg-indigo-600 text-white hover:bg-indigo-700"
      >
        <Search className="size-4" />
      </button>
    </form>
  )
}

export default function SearchBar() {
  const { pathname } = useLocation()
  const [params] = useSearchParams()
  const query = pathname === '/products' ? (params.get('q') ?? '') : ''

  // The key resets the input whenever the query in the URL changes.
  return <SearchForm key={query} initialQuery={query} />
}
