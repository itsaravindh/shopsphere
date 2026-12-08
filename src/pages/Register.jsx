import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import AuthLayout from '../components/layout/AuthLayout'
import FormField from '../components/common/FormField'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { useForm } from '../hooks/useForm'
import { usePageTitle } from '../hooks/usePageTitle'
import { rules } from '../utils/validation'

const SCHEMA = {
  name: rules.name,
  email: rules.email,
  password: rules.password,
  confirm: (value, values) => (value === values.password ? '' : 'Passwords do not match'),
}

export default function Register() {
  usePageTitle('Register')
  const { user, register } = useAuth()
  const { state } = useLocation()
  const notify = useToast()
  const [busy, setBusy] = useState(false)
  const [formError, setFormError] = useState('')
  const { field, handleSubmit } = useForm(
    { name: '', email: '', password: '', confirm: '' },
    SCHEMA,
  )

  if (user) return <Navigate to={state?.from ?? '/'} replace />

  const submit = async (values) => {
    setBusy(true)
    setFormError('')
    try {
      await register(values)
      notify('Account created. Happy shopping!')
    } catch (error) {
      setFormError(error.message)
      setBusy(false)
    }
  }

  return (
    <AuthLayout title="Create account" subtitle="It takes less than a minute.">
      <form noValidate onSubmit={handleSubmit(submit)} className="mt-5 space-y-4">
        {formError && (
          <p role="alert" className="text-sm font-medium text-rose-600">
            {formError}
          </p>
        )}
        <FormField label="Full name" autoComplete="name" {...field('name')} />
        <FormField label="Email" type="email" autoComplete="email" {...field('email')} />
        <FormField
          label="Password"
          type="password"
          autoComplete="new-password"
          {...field('password')}
        />
        <FormField
          label="Confirm password"
          type="password"
          autoComplete="new-password"
          {...field('confirm')}
        />
        <button type="submit" className="btn-primary w-full" disabled={busy}>
          {busy ? 'Creating account…' : 'Create account'}
        </button>
      </form>
      <p className="mt-5 text-center text-sm">
        Already registered?{' '}
        <Link to="/login" state={state} className="font-semibold text-indigo-600">
          Log in
        </Link>
      </p>
    </AuthLayout>
  )
}
