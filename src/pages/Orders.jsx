import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ChevronRight, Package } from 'lucide-react'
import AccountLayout from '../components/layout/AccountLayout'
import SafeImage from '../components/common/SafeImage'
import { EmptyState } from '../components/common/StateMessage'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { usePageTitle } from '../hooks/usePageTitle'
import { PAYMENT_METHODS } from '../utils/constants'
import { formatDate, formatPrice, plural } from '../utils/format'
import { cancelOrder, getOrders } from '../utils/orders'
import { getFinalPrice } from '../utils/price'

function StatusBadge({ status }) {
  const style =
    status === 'Cancelled' ? 'bg-rose-50 text-rose-700' : 'bg-emerald-50 text-emerald-700'
  return <span className={`rounded-full px-3 py-1 text-xs font-bold ${style}`}>{status}</span>
}

function OrderList({ orders }) {
  if (orders.length === 0) {
    return (
      <EmptyState icon={Package} title="No orders yet" message="Your demo orders will appear here.">
        <Link to="/products" className="btn-primary">
          Start shopping
        </Link>
      </EmptyState>
    )
  }

  return (
    <ul className="space-y-3">
      {orders.map((order) => (
        <li key={order.id}>
          <Link
            to={`/orders/${order.id}`}
            className="card flex items-center gap-4 p-4 transition hover:border-indigo-300"
          >
            <SafeImage
              src={order.items[0]?.thumbnail}
              alt=""
              className="size-16 shrink-0 rounded-xl bg-slate-50"
            />
            <div className="min-w-0 flex-1">
              <p className="font-bold text-navy-900">{order.id}</p>
              <p className="text-xs text-slate-500">
                {formatDate(order.createdAt)} · {plural(order.totals.count, 'item')} ·{' '}
                {formatPrice(order.totals.total)}
              </p>
              <div className="mt-2">
                <StatusBadge status={order.status} />
              </div>
            </div>
            <ChevronRight className="size-5 text-slate-400" />
          </Link>
        </li>
      ))}
    </ul>
  )
}

function OrderDetails({ order, onCancel }) {
  const { addToCart } = useCart()
  const { shipping, totals } = order
  const payment = PAYMENT_METHODS.find((method) => method.value === order.payment)?.label

  return (
    <div>
      <Link to="/orders" className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600">
        <ArrowLeft className="size-4" /> All orders
      </Link>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <h2 className="text-xl font-extrabold">Order {order.id}</h2>
        <StatusBadge status={order.status} />
        <p className="text-sm text-slate-500">Placed {formatDate(order.createdAt)}</p>
      </div>

      <div className="mt-5 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <ul className="card divide-y divide-slate-100">
          {order.items.map((item) => (
            <li key={item.id} className="flex gap-3 p-4">
              <SafeImage src={item.thumbnail} alt="" className="size-16 shrink-0 rounded-xl bg-slate-50" />
              <div className="min-w-0 flex-1">
                <Link to={`/products/${item.id}`} className="text-sm font-semibold text-navy-900">
                  {item.title}
                </Link>
                <p className="text-xs text-slate-500">
                  {item.quantity} × {formatPrice(getFinalPrice(item))}
                </p>
                <button
                  type="button"
                  onClick={() => addToCart(item)}
                  className="mt-1 text-xs font-bold text-indigo-600"
                >
                  Buy again
                </button>
              </div>
            </li>
          ))}
        </ul>

        <div className="space-y-4">
          <div className="card p-5 text-sm">
            <h3 className="font-bold">Delivery address</h3>
            <address className="mt-2 break-words not-italic">
              {shipping.name}
              <br />
              {shipping.address}
              <br />
              {shipping.city}, {shipping.state} {shipping.postalCode}
              <br />
              {shipping.country}
              <br />
              {shipping.phone}
              <br />
              {shipping.email}
            </address>
            <h3 className="mt-4 font-bold">Payment</h3>
            <p className="mt-1">{payment} (simulated)</p>
          </div>
          <dl className="card space-y-2 p-5 text-sm">
            {[
              ['Subtotal', formatPrice(totals.subtotal)],
              ['Discount', `−${formatPrice(totals.discount)}`],
              ['Shipping', totals.shipping ? formatPrice(totals.shipping) : 'Free'],
              ['Total', formatPrice(totals.total)],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between last:font-bold">
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          {order.status !== 'Cancelled' && (
            <button type="button" onClick={() => onCancel(order.id)} className="btn-danger w-full">
              Cancel order
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Orders() {
  const { orderId } = useParams()
  const { user } = useAuth()
  const notify = useToast()
  const [orders, setOrders] = useState(() => getOrders(user.id))
  usePageTitle(orderId ? `Order ${orderId}` : 'My orders')

  const order = orders.find((entry) => entry.id === orderId)

  const handleCancel = (id) => {
    if (!window.confirm('Cancel this order?')) return
    setOrders(cancelOrder(user.id, id))
    notify('Order cancelled', 'info')
  }

  return (
    <AccountLayout title="My account">
      {!orderId ? (
        <OrderList orders={orders} />
      ) : order ? (
        <OrderDetails order={order} onCancel={handleCancel} />
      ) : (
        <EmptyState icon={Package} title="Order not found">
          <Link to="/orders" className="btn-primary">
            Back to orders
          </Link>
        </EmptyState>
      )}
    </AccountLayout>
  )
}
