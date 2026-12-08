import { NavLink } from 'react-router-dom'
import { Package, User } from 'lucide-react'

const TABS = [
  { to: '/profile', label: 'Profile', Icon: User },
  { to: '/orders', label: 'Orders', Icon: Package },
]

export default function AccountLayout({ title, children }) {
  return (
    <div className="container-page py-8">
      <h1 className="page-title">{title}</h1>
      <nav aria-label="Account" className="mt-5 mb-8 flex gap-2 border-b border-slate-200">
        {TABS.map(({ to, label, Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `-mb-px flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold ${
                isActive ? 'border-indigo-600 text-indigo-700' : 'border-transparent'
              }`
            }
          >
            <Icon className="size-4" /> {label}
          </NavLink>
        ))}
      </nav>
      {children}
    </div>
  )
}
