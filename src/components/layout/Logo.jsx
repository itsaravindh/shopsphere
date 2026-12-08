import { Link } from 'react-router-dom'
import logo from '../../assets/logo.svg'

export default function Logo({ light = false }) {
  return (
    <Link to="/" className="flex shrink-0 items-center gap-2" aria-label="ShopSphere home">
      <img src={logo} alt="" className="size-9" />
      <span
        className={`font-display text-xl font-extrabold tracking-tight ${light ? 'text-white' : 'text-navy-900'}`}
      >
        Shop<span className={light ? 'text-indigo-300' : 'text-indigo-600'}>Sphere</span>
      </span>
    </Link>
  )
}
