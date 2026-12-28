import { EmptyState } from '../components/common/EmptyState.tsx'

export default function ErrorPage() {
  return (
    <EmptyState page title="That did not load" text="Something broke on our side. Reloading usually sorts it out, and your bag is safe.">
      <button type="button" className="btn btn-ink" onClick={() => window.location.reload()}>
        Reload the page
      </button>
      <a href="/" className="btn btn-line">
        Go to the homepage
      </a>
    </EmptyState>
  )
}
