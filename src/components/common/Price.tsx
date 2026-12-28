import { cx, formatPrice } from '../../utils/format.ts'

export function Price({ price, compareAt, className }: { price: number; compareAt?: number; className?: string }) {
  if (!compareAt) return <span className={cx('nums', className)}>{formatPrice(price)}</span>
  return (
    <span className={cx('nums inline-flex flex-wrap gap-x-2', className)}>
      <span className="text-sale">
        <span className="sr-only">Sale price </span>
        {formatPrice(price)}
      </span>
      <s className="font-normal text-graphite">
        <span className="sr-only">Was </span>
        {formatPrice(compareAt)}
      </s>
    </span>
  )
}
