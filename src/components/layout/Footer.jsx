import { Link } from 'react-router-dom'
import Logo from './Logo'
import { useCategories } from '../../hooks/useCategories'

function FooterColumn({ title, links }) {
  return (
    <div>
      <h2 className="text-sm font-bold tracking-wider text-white uppercase">{title}</h2>
      <ul className="mt-4 space-y-2.5 text-sm">
        {links.map(({ to, label }) => (
          <li key={to}>
            <Link to={to} className="hover:text-white">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Footer() {
  const { categories } = useCategories()

  return (
    <footer className="mt-20 bg-navy-950 text-slate-300">
      <div className="container-page grid grid-cols-2 gap-10 py-12 lg:grid-cols-4">
        <div className="col-span-2 lg:col-span-1">
          <Logo light />
          <p className="mt-4 max-w-xs text-sm">
            A modern storefront demo built with React. Products are sample data from DummyJSON.
          </p>
        </div>
        <FooterColumn
          title="Shop"
          links={[
            { to: '/products', label: 'All Products' },
            ...categories.slice(0, 4).map(({ slug, name }) => ({
              to: `/products?category=${slug}`,
              label: name,
            })),
          ]}
        />
        <FooterColumn
          title="Account"
          links={[
            { to: '/profile', label: 'My Profile' },
            { to: '/orders', label: 'Order History' },
            { to: '/login', label: 'Log in' },
            { to: '/register', label: 'Register' },
          ]}
        />
        <FooterColumn
          title="Your Bag"
          links={[
            { to: '/cart', label: 'Shopping Cart' },
            { to: '/wishlist', label: 'Wishlist' },
            { to: '/checkout', label: 'Checkout' },
          ]}
        />
      </div>
      <p className="border-t border-white/10 px-4 py-5 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} ShopSphere. Portfolio project: no real orders or payments.
      </p>
    </footer>
  )
}
