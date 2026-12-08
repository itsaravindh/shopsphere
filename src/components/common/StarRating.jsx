import { Star } from 'lucide-react'

export default function StarRating({ rating, showValue = true }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="flex" role="img" aria-label={`Rated ${rating.toFixed(1)} out of 5`}>
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`size-3.5 ${
              star <= Math.round(rating)
                ? 'fill-amber-400 text-amber-400'
                : 'fill-slate-200 text-slate-200'
            }`}
          />
        ))}
      </span>
      {showValue && <span className="text-xs font-semibold">{rating.toFixed(1)}</span>}
    </span>
  )
}
