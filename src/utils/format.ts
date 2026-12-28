const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 })

export const formatPrice = (value: number) => money.format(value)

export const plural = (count: number, one: string, many = `${one}s`) => `${count} ${count === 1 ? one : many}`

export const cx = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join(' ')
