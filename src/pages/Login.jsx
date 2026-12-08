import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import AuthLayout from '../components/layout/AuthLayout'
import FormField from '../components/common/FormField'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { useForm } from '../hooks/useForm'
import { usePageTitle } from '../hooks/usePageTitle'
import { rules } from '../utils/validation'

export default function Login() {
  usePageTitle('Log in')
  const { user, login } = useAuth()
  const { state } = useLocation()
  const notify = useToast()
  const [busy, setBusy] = useState(false)
  const [formError, setFormError] = useState('')
  const { field, handleSubmit } = useForm(
    { email: '', password: '' },
    { email: rules.email, password: rules.required('Password') },
  )

  // Also handles the redirect after a successful login.
  if (user) return <Navigate to={state?.from ?? '/'} replace />

  const submit = async (values) => {
    setBusy(true)
    setFormError('')
    try {
      await login(values)
      notify('Welcome back!')
    } catch (error) {
      setFormError(error.message)
      setBusy(false)
    }
  }

  return (
    <AuthLayout title="Welcome back" subtitle="Log in to check out and view your orders.">
      <form noValidate onSubmit={handleSubmit(submit)} className="mt-5 space-y-4">
        {formError && (
          <p role="alert" className="text-sm font-medium text-rose-600">
            {formError}
          </p>
        )}
        <FormField label="Email" type="email" autoComplete="email" {...field('email')} />
        <FormField
          label="Password"
          type="password"
          autoComplete="current-password"
          {...field('password')}
        />
        <button type="submit" className="btn-primary w-full" disabled={busy}>
          {busy ? 'Logging in…' : 'Log in'}
        </button>
      </form>
      <p className="mt-5 text-center text-sm">
        New here?{' '}
        <Link to="/register" state={state} className="font-semibold text-indigo-600">
          Create an account
        </Link>
      </p>
    </AuthLayout>
  )
}
