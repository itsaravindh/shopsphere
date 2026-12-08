import { createContext, useCallback, useContext, useRef, useState } from 'react'
import { CircleAlert, CircleCheck, Info, X } from 'lucide-react'

const ToastContext = createContext(null)

const STYLES = {
  success: { Icon: CircleCheck, color: 'text-emerald-400' },
  error: { Icon: CircleAlert, color: 'text-rose-400' },
  info: { Icon: Info, color: 'text-indigo-300' },
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const nextId = useRef(0)

  const dismiss = useCallback((id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }, [])

  const notify = useCallback(
    (message, type = 'success') => {
      const id = ++nextId.current
      setToasts((current) => [...current.slice(-2), { id, message, type }])
      setTimeout(() => dismiss(id), 3000)
    },
    [dismiss],
  )

  return (
    <ToastContext.Provider value={notify}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-4 bottom-4 z-60 flex flex-col items-center gap-2 sm:left-auto sm:items-end"
      >
        {toasts.map(({ id, message, type }) => {
          const { Icon, color } = STYLES[type]
          return (
            <div
              key={id}
              className="pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-xl bg-navy-900 px-4 py-3 text-sm text-white shadow-lift"
            >
              <Icon className={`size-5 shrink-0 ${color}`} aria-hidden="true" />
              <p className="flex-1">{message}</p>
              <button type="button" onClick={() => dismiss(id)} aria-label="Dismiss notification">
                <X className="size-4 text-slate-300" />
              </button>
            </div>
          )
        })}
      </div>
    </ToastContext.Provider>
  )
}

export const useToast = () => useContext(ToastContext)
