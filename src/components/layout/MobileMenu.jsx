import { useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { X } from 'lucide-react'
import Logo from './Logo'
import { useAuth } from '../../context/AuthContext'
import { useCategories } from '../../hooks/useCategories'

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'All Products' },
  { to: '/wishlist', label: 'Wishlist' },
  { to: '/cart', label: 'Cart' },
  { to: '/orders', label: 'My Orders' },
  { to: '/profile', label: 'My Profile' },
]

export default function MobileMenu({ onClose }) {
  const { user, logout } = useAuth()
  const { categories } = useCategories()

  useEffect(() => {
    const onKey = (event) => event.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  // Any link click inside the drawer closes it.
  const closeOnLink = (event) => event.target.closest('a') && onClose()

  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
      <div className="absolute inset-0 bg-navy-950/50" onClick={onClose} />
      <div
        className="relative flex h-full w-80 max-w-[85%] flex-col overflow-y-auto bg-white p-5"
        onClick={closeOnLink}
      >
        <div className="flex items-center justify-between">
          <Logo />
          <button type="button" onClick={onClose} aria-label="Close menu" autoFocus>
            <X className="size-6" />
          </button>
        </div>

        <ul className="mt-6 space-y-1">
          {LINKS.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end
                className={({ isActive }) =>
                  `block rounded-lg px-3 py-2.5 font-medium ${isActive ? 'bg-indigo-50 text-indigo-700' : 'text-navy-900'}`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        <h2 className="mt-6 px-3 text-xs font-bold tracking-wider text-slate-400 uppercase">
          Categories
        </h2>
        <ul className="mt-2 grid grid-cols-2 gap-1">
          {categories.map(({ slug, name }) => (
            <li key={slug}>
              <Link to={`/products?category=${slug}`} className="block px-3 py-1.5 text-sm">
                {name}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-6 border-t border-slate-200 pt-5">
          {user ? (
            <button
              type="button"
              className="btn-outline w-full"
              onClick={() => {
                logout()
                onClose()
              }}
            >
              Log out
            </button>
          ) : (
            <Link to="/login" className="btn-primary w-full">
              Log in or register
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
