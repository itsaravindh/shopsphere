import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'
import { EmptyState } from '../components/common/StateMessage'
import { usePageTitle } from '../hooks/usePageTitle'

export default function NotFound() {
  usePageTitle('Page not found')

  return (
    <EmptyState
      icon={Compass}
      title="404: Page not found"
      message="The page you are looking for does not exist or has moved."
    >
      <Link to="/" className="btn-primary">
        Go home
      </Link>
      <Link to="/products" className="btn-outline">
        Browse products
      </Link>
    </EmptyState>
  )
}
