import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { CircleCheck } from 'lucide-react'
import FormField from '../components/common/FormField'
import SafeImage from '../components/common/SafeImage'
import OrderSummary from '../components/cart/OrderSummary'
import { EmptyState } from '../components/common/StateMessage'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { useForm } from '../hooks/useForm'
import { usePageTitle } from '../hooks/usePageTitle'
import { PAYMENT_METHODS } from '../utils/constants'
import { saveOrder } from '../utils/orders'
import { rules } from '../utils/validation'

const SCHEMA = {
  name: rules.name,
  email: rules.email,
  phone: rules.phone,
  address: rules.required('Address'),
  city: rules.required('City'),
  state: rules.required('State'),
  postalCode: rules.postalCode,
  country: rules.required('Country'),
}

export default function Checkout() {
  usePageTitle('Checkout')
  const { user } = useAuth()
  const { items, totals, clearCart } = useCart()
  const notify = useToast()
  const [payment, setPayment] = useState(PAYMENT_METHODS[0].value)
  const [order, setOrder] = useState(null)
  const { field, handleSubmit } = useForm(
    {
      name: user.name,
      email: user.email,
      phone: user.phone ?? '',
      address: '',
      city: '',
      state: '',
      postalCode: '',
      country: 'India',
    },
    SCHEMA,
  )

  if (order) {
    return (
      <EmptyState
        icon={CircleCheck}
        title="Order placed successfully!"
        message={`Your demo order ${order.id} is confirmed. No payment was taken and nothing will be shipped.`}
      >
        <Link to={`/orders/${order.id}`} className="btn-primary">
          View order
        </Link>
        <Link to="/products" className="btn-outline">
          Continue shopping
        </Link>
      </EmptyState>
    )
  }

  if (items.length === 0) return <Navigate to="/cart" replace />

  const placeOrder = (values) => {
    try {
      const saved = saveOrder(user.id, { items, totals, payment, shipping: values })
      setOrder(saved)
      clearCart()
      window.scrollTo(0, 0)
    } catch (error) {
      notify(error.message, 'error')
    }
  }

  return (
    <div className="container-page py-8">
      <h1 className="page-title">Checkout</h1>
      <form
        noValidate
        onSubmit={handleSubmit(placeOrder)}
        className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]"
      >
        <div className="space-y-6">
          <fieldset className="card grid gap-4 p-5 sm:grid-cols-2">
            <legend className="sr-only">Customer details</legend>
            <h2 className="text-lg font-bold sm:col-span-2">Customer details</h2>
            <FormField label="Full name" autoComplete="name" {...field('name')} />
            <FormField label="Phone" type="tel" autoComplete="tel" {...field('phone')} />
            <FormField
              label="Email"
              type="email"
              autoComplete="email"
              className="sm:col-span-2"
              {...field('email')}
            />
          </fieldset>

          <fieldset className="card grid gap-4 p-5 sm:grid-cols-2">
            <legend className="sr-only">Shipping address</legend>
            <h2 className="text-lg font-bold sm:col-span-2">Shipping address</h2>
            <FormField
              label="Street address"
              autoComplete="street-address"
              className="sm:col-span-2"
              {...field('address')}
            />
            <FormField label="City" autoComplete="address-level2" {...field('city')} />
            <FormField label="State" autoComplete="address-level1" {...field('state')} />
            <FormField label="PIN / Postal code" autoComplete="postal-code" {...field('postalCode')} />
            <FormField label="Country" autoComplete="country-name" {...field('country')} />
          </fieldset>

          <fieldset className="card space-y-3 p-5">
            <legend className="sr-only">Payment method</legend>
            <h2 className="text-lg font-bold">Payment method</h2>
            {PAYMENT_METHODS.map(({ value, label, hint }) => (
              <label
                key={value}
                className={`flex cursor-pointer gap-3 rounded-xl border p-4 ${
                  payment === value ? 'border-indigo-600 bg-indigo-50' : 'border-slate-200'
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  value={value}
                  checked={payment === value}
                  onChange={() => setPayment(value)}
                  className="mt-1 accent-indigo-600"
                />
                <span>
                  <span className="block text-sm font-semibold text-navy-900">{label}</span>
                  <span className="block text-xs text-slate-500">{hint}</span>
                </span>
              </label>
            ))}
          </fieldset>
        </div>

        <OrderSummary totals={totals}>
          <ul className="mt-4 max-h-56 space-y-3 overflow-y-auto border-t border-slate-200 pt-4">
            {items.map((item) => (
              <li key={item.id} className="flex items-center gap-3 text-sm">
                <SafeImage src={item.thumbnail} alt="" className="size-12 shrink-0 rounded-lg bg-slate-50" />
                <span className="line-clamp-2 flex-1">{item.title}</span>
                <span className="text-slate-500">× {item.quantity}</span>
              </li>
            ))}
          </ul>
          <button type="submit" className="btn-primary mt-5 w-full">
            Place order
          </button>
          <p className="mt-2 text-center text-xs text-slate-500">Demo checkout. No real charges.</p>
        </OrderSummary>
      </form>
    </div>
  )
}
