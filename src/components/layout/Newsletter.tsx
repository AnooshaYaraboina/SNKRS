import { ArrowRight, Check } from 'lucide-react'
import { useId, useState } from 'react'
import { isEmail } from '../../utils/validation.ts'

export function Newsletter() {
  const id = useId()
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'error' | 'done'>('idle')
  return (
    <section aria-labelledby={`${id}-title`} className="grid gap-8 lg:grid-cols-2 lg:items-end lg:gap-16">
      <div>
        <h2 id={`${id}-title`} className="type-title text-[clamp(2.25rem,4.6vw,4.5rem)]">
          Know before the queue does.
        </h2>
        <p className="mt-4 max-w-md text-ash">One email when something worth wearing arrives. Usually twice a month.</p>
      </div>
      {state === 'done' ? (
        <p role="status" className="flex items-start gap-3 border-t-3 border-white pt-5">
          <Check size={22} className="mt-0.5 shrink-0" aria-hidden="true" />
          <span>
            That address works. This prototype has no mailing list yet, so nothing was sent or stored.
          </span>
        </p>
      ) : (
        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault()
            setState(isEmail(email) ? 'done' : 'error')
          }}
        >
          <label htmlFor={id} className="text-sm text-ash">
            Email address
          </label>
          <div className="flex items-center border-b-3 border-white">
            <input
              id={id}
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                setState('idle')
              }}
              aria-invalid={state === 'error'}
              aria-describedby={`${id}-error`}
              placeholder="you@example.com"
              className="h-16 min-w-0 flex-1 bg-transparent text-xl outline-none placeholder:text-ash/70"
            />
            <button type="submit" className="type-name group flex h-16 items-center gap-2 pl-4">
              Sign up
              <ArrowRight size={20} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </button>
          </div>
          <p id={`${id}-error`} role="alert" className="mt-2 min-h-6 text-sm">
            {state === 'error' && 'Enter an email address like you@example.com.'}
          </p>
        </form>
      )}
    </section>
  )
}
