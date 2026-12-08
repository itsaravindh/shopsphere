import { ChevronLeft, ChevronRight } from 'lucide-react'

// e.g. 1 … 4 5 6 … 17
function getPages(current, total) {
  const wanted = [...new Set([1, current - 1, current, current + 1, total])]
    .filter((page) => page >= 1 && page <= total)
    .sort((a, b) => a - b)

  return wanted.flatMap((page, index) =>
    index > 0 && page - wanted[index - 1] > 1 ? [`gap-${page}`, page] : [page],
  )
}

export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null

  const base =
    'flex h-10 min-w-9 items-center justify-center rounded-lg px-2 text-sm font-semibold transition disabled:opacity-40 sm:min-w-10'

  return (
    <nav aria-label="Pagination" className="mt-10 flex flex-wrap justify-center gap-1">
      <button
        type="button"
        className={`${base} hover:bg-slate-100`}
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
        aria-label="Previous page"
      >
        <ChevronLeft className="size-5" />
      </button>
      {getPages(page, totalPages).map((item) =>
        typeof item === 'string' ? (
          <span key={item} className="flex h-10 w-5 items-center justify-center">
            …
          </span>
        ) : (
          <button
            key={item}
            type="button"
            onClick={() => onChange(item)}
            aria-current={item === page ? 'page' : undefined}
            className={`${base} ${item === page ? 'bg-indigo-600 text-white' : 'hover:bg-slate-100'}`}
          >
            {item}
          </button>
        ),
      )}
      <button
        type="button"
        className={`${base} hover:bg-slate-100`}
        disabled={page === totalPages}
        onClick={() => onChange(page + 1)}
        aria-label="Next page"
      >
        <ChevronRight className="size-5" />
      </button>
    </nav>
  )
}
