import { ShieldAlert } from 'lucide-react'

export default function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="container-page flex justify-center py-12">
      <div className="card w-full max-w-md p-6 sm:p-8">
        <h1 className="page-title">{title}</h1>
        <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
        <p className="mt-5 flex gap-2 rounded-xl bg-amber-50 p-3 text-xs text-amber-900">
          <ShieldAlert className="size-4 shrink-0" aria-hidden="true" />
          Demo authentication only. It is not secure: accounts are stored in this browser. Do not
          use a real password.
        </p>
        {children}
      </div>
    </div>
  )
}
