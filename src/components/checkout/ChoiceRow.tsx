interface Props {
  name: string
  value: string
  checked: boolean
  onChange: () => void
  title: string
  detail: string
  aside?: string
}

export function ChoiceRow({ name, value, checked, onChange, title, detail, aside }: Props) {
  return (
    <label className="flex cursor-pointer items-center gap-4 border border-line p-4 transition-colors has-checked:border-ink has-checked:shadow-[inset_0_0_0_1px_var(--color-ink)] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 hover:border-ink">
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange} className="h-5 w-5 shrink-0 accent-ink outline-none" />
      <span className="flex-1">
        <span className="type-name block">{title}</span>
        <span className="block text-sm text-graphite">{detail}</span>
      </span>
      {aside && <span className="nums">{aside}</span>}
    </label>
  )
}
