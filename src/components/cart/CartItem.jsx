import { Link } from 'react-router-dom'
import { Trash2 } from 'lucide-react'
import SafeImage from '../common/SafeImage'
import QuantitySelector from '../common/QuantitySelector'
import { getMaxQuantity, useCart } from '../../context/CartContext'
import { formatPrice } from '../../utils/format'
import { getFinalPrice } from '../../utils/price'

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart()
  const link = `/products/${item.id}`
  const lineTotal = (Math.round(getFinalPrice(item) * 100) * item.quantity) / 100

  return (
    <li className="card flex gap-3 p-3 sm:gap-5 sm:p-4">
      <Link to={link} className="size-24 shrink-0 rounded-xl bg-slate-50 sm:size-28">
        <SafeImage src={item.thumbnail} alt={item.title} className="h-full w-full p-2" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h2 className="line-clamp-2 text-sm font-semibold sm:text-base">
              <Link to={link} className="hover:text-indigo-700">
                {item.title}
              </Link>
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">{formatPrice(getFinalPrice(item))} each</p>
          </div>
          <button
            type="button"
            onClick={() => removeFromCart(item.id)}
            aria-label={`Remove ${item.title}`}
            className="p-1 text-slate-400 hover:text-rose-600"
          >
            <Trash2 className="size-4.5" />
          </button>
        </div>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3">
          <QuantitySelector
            label={`Quantity of ${item.title}`}
            value={item.quantity}
            max={getMaxQuantity(item)}
            onChange={(quantity) => updateQuantity(item.id, quantity)}
          />
          <p className="font-bold text-navy-900">{formatPrice(lineTotal)}</p>
        </div>
      </div>
    </li>
  )
}
