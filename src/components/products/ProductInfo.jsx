import StarRating from '../common/StarRating'
import { formatCategory, formatDate } from '../../utils/format'

export function ProductSpecs({ product }) {
  const { dimensions } = product
  const rows = [
    ['Brand', product.brand],
    ['Category', formatCategory(product.category)],
    ['SKU', product.sku],
    ['Weight', product.weight],
    [
      'Dimensions (W × H × D)',
      dimensions && `${dimensions.width} × ${dimensions.height} × ${dimensions.depth}`,
    ],
    ['Warranty', product.warrantyInformation],
    ['Shipping', product.shippingInformation],
    ['Returns', product.returnPolicy],
    ['Tags', product.tags?.join(', ')],
  ].filter(([, value]) => value)

  return (
    <section>
      <h2 className="text-xl font-extrabold">Specifications</h2>
      <dl className="card mt-4 divide-y divide-slate-100">
        {rows.map(([label, value]) => (
          <div key={label} className="grid grid-cols-5 gap-3 px-4 py-3 text-sm">
            <dt className="col-span-2 text-slate-500">{label}</dt>
            <dd className="col-span-3 font-medium break-words text-navy-900">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export function ProductReviews({ reviews = [] }) {
  return (
    <section>
      <h2 className="text-xl font-extrabold">Customer reviews ({reviews.length})</h2>
      {reviews.length === 0 && <p className="mt-4 text-sm text-slate-500">No reviews yet.</p>}
      <ul className="mt-4 space-y-3">
        {reviews.map((review) => (
          <li key={`${review.reviewerName}-${review.comment}`} className="card p-4">
            <div className="flex items-center justify-between gap-3">
              <p className="font-semibold text-navy-900">{review.reviewerName}</p>
              <time dateTime={review.date} className="text-xs text-slate-400">
                {formatDate(review.date)}
              </time>
            </div>
            <StarRating rating={review.rating} showValue={false} />
            <p className="mt-1 text-sm">{review.comment}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
