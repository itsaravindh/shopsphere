import { formatPrice, plural } from '../../utils/format'
import { FREE_SHIPPING_THRESHOLD } from '../../utils/constants'

export default function OrderSummary({ totals, children }) {
  return (
    <aside className="card h-fit p-5 lg:sticky lg:top-36">
      <h2 className="text-lg font-bold">Order summary</h2>
      <dl className="mt-4 space-y-3 text-sm">
        <div className="flex justify-between">
          <dt>Subtotal ({plural(totals.count, 'item')})</dt>
          <dd className="font-medium">{formatPrice(totals.subtotal)}</dd>
        </div>
        <div className="flex justify-between text-emerald-600">
          <dt>Discount</dt>
          <dd className="font-medium">−{formatPrice(totals.discount)}</dd>
        </div>
        <div className="flex justify-between">
          <dt>Shipping</dt>
          <dd className="font-medium">
            {totals.shipping ? formatPrice(totals.shipping) : 'Free'}
          </dd>
        </div>
        <div className="flex justify-between border-t border-slate-200 pt-3 text-base font-bold text-navy-900">
          <dt>Total</dt>
          <dd>{formatPrice(totals.total)}</dd>
        </div>
      </dl>
      {totals.shipping > 0 && (
        <p className="mt-3 text-xs text-slate-500">
          Free shipping on orders of {formatPrice(FREE_SHIPPING_THRESHOLD)} or more.
        </p>
      )}
      {children}
    </aside>
  )
}
