export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`wordmark ${className}`} role="img" aria-label="SNKRS">
      <span aria-hidden="true">SNKRS</span>
      <span aria-hidden="true">SNKRS</span>
    </span>
  )
}
