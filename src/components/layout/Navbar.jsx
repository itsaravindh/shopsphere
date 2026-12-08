import { useCallback, useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, LogOut, Menu, ShoppingBag, User } from 'lucide-react'
import Logo from './Logo'
import SearchBar from './SearchBar'
import CategoryNav from './CategoryNav'
import MobileMenu from './MobileMenu'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'
import { useToast } from '../../context/ToastContext'

function IconLink({ to, label, icon: Icon, count = 0 }) {
  return (
    <Link
      to={to}
      aria-label={count ? `${label}, ${count} items` : label}
      className="relative flex size-10 items-center justify-center rounded-full text-navy-900 transition hover:bg-indigo-50 hover:text-indigo-700"
    >
      <Icon className="size-5" />
      {count > 0 && (
        <span className="absolute top-0 right-0 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-indigo-600 px-1 text-[10px] font-bold text-white">
          {count > 99 ? '99+' : count}
        </span>
      )}
    </Link>
  )
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = useCallback(() => setMenuOpen(false), [])
  const { user, logout } = useAuth()
  const { totals } = useCart()
  const { items: wishlist } = useWishlist()
  const notify = useToast()

  const handleLogout = () => {
    logout()
    notify('You have been logged out', 'info')
  }

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="container-page flex h-16 items-center gap-2 sm:gap-6">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className="-ml-2 p-2 text-navy-900 lg:hidden"
          >
            <Menu className="size-6" />
          </button>
          <Logo />
          <div className="mx-auto hidden max-w-xl flex-1 md:block">
            <SearchBar />
          </div>
          <div className="ml-auto flex items-center sm:gap-1">
            <div className="hidden sm:block">
              <IconLink to="/wishlist" label="Wishlist" icon={Heart} count={wishlist.length} />
            </div>
            <IconLink to="/cart" label="Cart" icon={ShoppingBag} count={totals.count} />
            {user ? (
              <>
                <IconLink to="/profile" label="My profile" icon={User} />
                <button
                  type="button"
                  onClick={handleLogout}
                  aria-label="Log out"
                  className="hidden size-10 items-center justify-center rounded-full text-navy-900 hover:bg-rose-50 hover:text-rose-600 lg:flex"
                >
                  <LogOut className="size-5" />
                </button>
              </>
            ) : (
              <Link to="/login" className="btn-dark ml-1 px-4 py-2">
                Log in
              </Link>
            )}
          </div>
        </div>
        <div className="container-page pb-3 md:hidden">
          <SearchBar />
        </div>
        <div className="hidden lg:block">
          <CategoryNav />
        </div>
      </header>
      {/* Outside <header>: its backdrop-filter would trap a fixed-position drawer. */}
      {menuOpen && <MobileMenu onClose={closeMenu} />}
    </>
  )
}
