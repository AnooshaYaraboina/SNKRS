import type { CartLine, Product } from '../types/index.ts'
import { addToCart, lineId, removeLine } from './cart.ts'
import { showAdded, showToast } from './ui.ts'

/** Adds a pair and opens the bag with a confirmation. */
export function buy(product: Product, size: number) {
  addToCart(product, size)
  showAdded(lineId(product.slug, size))
}

export function removeWithUndo(line: CartLine) {
  removeLine(line.id)
  showToast(`${line.name} removed from your bag`, line)
}
