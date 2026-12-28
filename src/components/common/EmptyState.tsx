import type { ReactNode } from 'react'

/** An empty shoebox: outline drawing plus a way forward. */
export function EmptyState({ title, text, page, children }: { title: string; text: string; /** Use when this is the page's only heading. */ page?: boolean; children?: ReactNode }) {
  const Heading = page ? 'h1' : 'h2'
  return (
    <div className="flex flex-col items-center px-4 py-16 text-center">
      <svg viewBox="0 0 160 96" className="mb-8 w-40" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M14 40h132v48H14z" />
        <path d="M14 40 30 14h100l16 26" />
        <path d="M30 14v26M130 14v26" strokeDasharray="3 4" />
        <path d="M94 62h38v14H94z" />
        <path d="M100 67h16M100 71h10" />
      </svg>
      <Heading className="type-title text-3xl">{title}</Heading>
      <p className="mt-3 max-w-sm text-graphite">{text}</p>
      {children && <div className="mt-8 flex flex-wrap justify-center gap-3">{children}</div>}
    </div>
  )
}
