import { CircleAlert, RotateCw } from 'lucide-react'

export function EmptyState({ icon: Icon, title, message, children }) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-16 text-center">
      <span className="mb-5 flex size-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
        <Icon className="size-8" aria-hidden="true" />
      </span>
      <h2 className="text-xl font-bold">{title}</h2>
      {message && <p className="mt-2 text-sm text-slate-500">{message}</p>}
      {children && <div className="mt-6 flex flex-wrap justify-center gap-3">{children}</div>}
    </div>
  )
}

export function ErrorState({ error, onRetry }) {
  return (
    <div role="alert">
      <EmptyState icon={CircleAlert} title="We hit a snag" message={error.message}>
        <button type="button" onClick={onRetry} className="btn-primary">
          <RotateCw className="size-4" /> Try again
        </button>
      </EmptyState>
    </div>
  )
}
