import { formatPrice } from '../../utils/format'
import { getFinalPrice } from '../../utils/price'

export default function Price({ product, large = false }) {
  const discount = Math.round(product.discountPercentage ?? 0)

  return (
    <p className="flex flex-wrap items-baseline gap-x-2">
      <span className={`font-bold text-navy-900 ${large ? 'text-3xl' : 'text-lg'}`}>
        {formatPrice(getFinalPrice(product))}
      </span>
      {discount > 0 && (
        <>
          <del className={`text-slate-400 ${large ? 'text-lg' : 'text-xs'}`}>
            {formatPrice(product.price)}
          </del>
          <span className={`font-semibold text-emerald-600 ${large ? 'text-base' : 'text-xs'}`}>
            {discount}% off
          </span>
        </>
      )}
    </p>
  )
}
