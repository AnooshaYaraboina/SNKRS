import { EmptyState } from '../components/common/EmptyState.tsx'
import { Link } from '../components/common/Link.tsx'
import { useTitle } from '../hooks/useTitle.ts'

export default function NotFoundPage() {
  useTitle('Page not found')
  return (
    <div className="shell py-16">
      <EmptyState page title="Wrong box" text="There is no page at this address. The shoe you wanted may have moved.">
        <Link to="/shop" className="btn btn-ink">
          Shop all sneakers
        </Link>
        <Link to="/" className="btn btn-line">
          Homepage
        </Link>
      </EmptyState>
    </div>
  )
}
