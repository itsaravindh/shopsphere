import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-5 text-sm text-slate-500">
      <ol className="flex flex-wrap items-center gap-1">
        {[{ label: 'Home', to: '/' }, ...items].map(({ label, to }, index) => (
          <li key={label} className="flex items-center gap-1">
            {index > 0 && <ChevronRight className="size-3.5" aria-hidden="true" />}
            {to ? (
              <Link to={to} className="hover:text-indigo-600">
                {label}
              </Link>
            ) : (
              <span aria-current="page" className="font-medium text-navy-900">
                {label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
