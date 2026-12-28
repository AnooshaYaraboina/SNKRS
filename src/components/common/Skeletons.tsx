export function CardSkeleton() {
  return (
    <div>
      <div className="skeleton aspect-[4/5]" />
      <div className="skeleton mt-4 h-4 w-2/3" />
      <div className="skeleton mt-2 h-4 w-1/3" />
    </div>
  )
}

export function PageSkeleton() {
  return (
    <div className="shell py-10" role="status">
      <span className="sr-only">Loading</span>
      <div className="skeleton mb-10 h-14 w-1/2 max-w-md" />
      <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
        {Array.from({ length: 8 }, (_, i) => (
          <CardSkeleton key={i} />
        ))}
      </div>
    </div>
  )
}
