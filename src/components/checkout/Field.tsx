import type { InputHTMLAttributes } from 'react'
import { cx } from '../../utils/format.ts'

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  name: string
  label: string
  error?: string
  hint?: string
  className?: string
}

export function Field({ name, label, error, hint, className, required = true, ...input }: Props) {
  return (
    <div className={cx('min-w-0', className)}>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium">
        {label} {!required && <span className="font-normal text-graphite">(optional)</span>}
      </label>
      <input id={name} name={name} className="field" aria-required={required} aria-invalid={!!error} aria-describedby={cx(error && `${name}-error`, hint && `${name}-hint`) || undefined} {...input} />
      {hint && !error && (
        <p id={`${name}-hint`} className="mt-1.5 text-sm text-graphite">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-sm font-medium text-sale">
          {error}
        </p>
      )}
    </div>
  )
}
