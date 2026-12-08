import { Mail } from 'lucide-react'
import { useForm } from '../../hooks/useForm'
import { useToast } from '../../context/ToastContext'
import { rules } from '../../utils/validation'

export default function Newsletter() {
  const { field, handleSubmit, setValues } = useForm({ email: '' }, { email: rules.email })
  const notify = useToast()
  const { error, ...inputProps } = field('email')

  const subscribe = () => {
    setValues({ email: '' })
    notify('Thanks for subscribing! (Demo: no email is sent)')
  }

  return (
    <section className="container-page">
      <div className="rounded-3xl bg-indigo-50 px-6 py-10 text-center sm:px-12">
        <Mail className="mx-auto size-8 text-indigo-600" aria-hidden="true" />
        <h2 className="mt-3 text-2xl font-extrabold">Get the best deals first</h2>
        <p className="mt-2 text-sm text-slate-600">
          Join our newsletter for new arrivals and member-only offers.
        </p>
        <form
          noValidate
          onSubmit={handleSubmit(subscribe)}
          className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row"
        >
          <input
            type="email"
            placeholder="you@example.com"
            aria-label="Email address"
            aria-invalid={Boolean(error)}
            className="input"
            {...inputProps}
          />
          <button type="submit" className="btn-primary">
            Subscribe
          </button>
        </form>
        {error && <p className="mt-2 text-xs font-medium text-rose-600">{error}</p>}
      </div>
    </section>
  )
}
