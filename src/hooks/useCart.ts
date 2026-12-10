import { cart } from '../lib/cart.ts'
import { useCatalog } from './useCatalog.ts'

/** Cart lines joined to their products, with totals. */
export function useCart() {
  const { bySlug } = useCatalog()
  const stored = cart.useStore((s) => s.lines)
  const lines = stored.flatMap((line) => {
    const product = bySlug.get(line.slug)
    return product ? [{ line, product }] : []
  })
  return {
    lines,
    count: lines.reduce((n, l) => n + l.line.qty, 0),
    subtotal: lines.reduce((n, l) => n + l.line.qty * l.product.price, 0),
  }
}
