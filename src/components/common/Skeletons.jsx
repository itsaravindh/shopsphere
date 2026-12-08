export function ProductCardSkeleton({ list = false }) {
  return (
    <div className={`card overflow-hidden ${list ? 'flex' : ''}`} aria-hidden="true">
      <div className={`skeleton rounded-none ${list ? 'w-32 sm:w-52' : 'aspect-square'}`} />
      <div className="flex-1 space-y-3 p-4">
        <div className="skeleton h-3 w-1/3" />
        <div className="skeleton h-4 w-4/5" />
        <div className="skeleton h-5 w-1/2" />
        <div className="skeleton h-9 w-full" />
      </div>
    </div>
  )
}

export function ProductDetailsSkeleton() {
  return (
    <div className="grid gap-10 lg:grid-cols-2" role="status" aria-label="Loading product">
      <div className="skeleton aspect-square" />
      <div className="space-y-5">
        <div className="skeleton h-4 w-24" />
        <div className="skeleton h-9 w-3/4" />
        <div className="skeleton h-8 w-1/3" />
        <div className="skeleton h-24 w-full" />
        <div className="skeleton h-12 w-2/3" />
      </div>
    </div>
  )
}
