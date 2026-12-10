import type { Product } from '../types/catalog.ts'

const DAY = 86_400_000

/** Pieces listed in the two weeks before the newest one. */
export function freshSlugs(products: Product[]) {
  const times = products.map((p) => Date.parse(p.added))
  const newest = Math.max(...times)
  return new Set(products.filter((_, i) => newest - times[i] <= 14 * DAY).map((p) => p.slug))
}
