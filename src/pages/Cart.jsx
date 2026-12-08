import { Link } from 'react-router-dom'
import { ArrowLeft, ShoppingBag, Trash2 } from 'lucide-react'
import CartItem from '../components/cart/CartItem'
import OrderSummary from '../components/cart/OrderSummary'
import { EmptyState } from '../components/common/StateMessage'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { usePageTitle } from '../hooks/usePageTitle'

export default function Cart() {
  usePageTitle('Cart')
  const { items, totals, clearCart } = useCart()
  const notify = useToast()

  if (items.length === 0) {
    return (
      <EmptyState
        icon={ShoppingBag}
        title="Your cart is empty"
        message="Find something you love and it will show up here."
      >
        <Link to="/products" className="btn-primary">
          Start shopping
        </Link>
      </EmptyState>
    )
  }

  const handleClear = () => {
    if (window.confirm('Remove all items from your cart?')) {
      clearCart()
      notify('Cart cleared', 'info')
    }
  }

  return (
    <div className="container-page py-8">
      <div className="mb-6 flex items-center justify-between gap-3">
        <h1 className="page-title">Shopping cart</h1>
        <button type="button" onClick={handleClear} className="btn-danger px-3 py-2">
          <Trash2 className="size-4" /> Clear cart
        </button>
      </div>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div>
          <ul className="space-y-3">
            {items.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </ul>
          <Link
            to="/products"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600"
          >
            <ArrowLeft className="size-4" /> Continue shopping
          </Link>
        </div>
        <OrderSummary totals={totals}>
          <Link to="/checkout" className="btn-primary mt-5 w-full">
            Proceed to checkout
          </Link>
        </OrderSummary>
      </div>
    </div>
  )
}
