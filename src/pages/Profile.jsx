import { LogOut, Trash2 } from 'lucide-react'
import AccountLayout from '../components/layout/AccountLayout'
import FormField from '../components/common/FormField'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { useForm } from '../hooks/useForm'
import { usePageTitle } from '../hooks/usePageTitle'
import { formatDate } from '../utils/format'
import { rules } from '../utils/validation'

function DetailsForm() {
  const { user, updateProfile } = useAuth()
  const notify = useToast()
  const { field, handleSubmit } = useForm(
    { name: user.name, phone: user.phone ?? '' },
    { name: rules.name, phone: (value) => (value.trim() ? rules.phone(value) : '') },
  )

  const save = (values) => {
    try {
      updateProfile(values)
      notify('Profile updated')
    } catch (error) {
      notify(error.message, 'error')
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit(save)} className="card space-y-4 p-5">
      <h2 className="text-lg font-bold">Personal details</h2>
      <FormField label="Full name" {...field('name')} />
      <FormField label="Phone (optional)" type="tel" {...field('phone')} />
      <button type="submit" className="btn-primary">
        Save changes
      </button>
    </form>
  )
}

function PasswordForm() {
  const { changePassword } = useAuth()
  const notify = useToast()
  const empty = { currentPassword: '', newPassword: '' }
  const { field, handleSubmit, setValues } = useForm(empty, {
    currentPassword: rules.required('Current password'),
    newPassword: rules.password,
  })

  const save = async (values) => {
    try {
      await changePassword(values)
      setValues(empty)
      notify('Password changed')
    } catch (error) {
      notify(error.message, 'error')
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit(save)} className="card space-y-4 p-5">
      <h2 className="text-lg font-bold">Change password</h2>
      <FormField
        label="Current password"
        type="password"
        autoComplete="current-password"
        {...field('currentPassword')}
      />
      <FormField
        label="New password"
        type="password"
        autoComplete="new-password"
        {...field('newPassword')}
      />
      <button type="submit" className="btn-primary">
        Update password
      </button>
    </form>
  )
}

export default function Profile() {
  usePageTitle('My profile')
  const { user, logout, deleteAccount } = useAuth()
  const notify = useToast()

  const handleDelete = () => {
    if (!window.confirm('Delete this demo account and its order history?')) return
    deleteAccount()
    notify('Account deleted', 'info')
  }

  return (
    <AccountLayout title="My account">
      <div className="card mb-6 flex flex-wrap items-center gap-4 p-5">
        <span className="flex size-14 items-center justify-center rounded-full bg-indigo-600 text-xl font-bold text-white">
          {user.name.charAt(0).toUpperCase()}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-lg font-bold break-words text-navy-900">{user.name}</p>
          <p className="text-sm break-all text-slate-500">
            {user.email} · Member since {formatDate(user.createdAt)}
          </p>
        </div>
        <button type="button" onClick={logout} className="btn-outline">
          <LogOut className="size-4" /> Log out
        </button>
      </div>
      <div className="grid items-start gap-6 md:grid-cols-2">
        <DetailsForm />
        <PasswordForm />
      </div>
      <div className="mt-8">
        <button type="button" onClick={handleDelete} className="btn-danger">
          <Trash2 className="size-4" /> Delete demo account
        </button>
      </div>
    </AccountLayout>
  )
}
