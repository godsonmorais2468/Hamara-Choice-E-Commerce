import { CATEGORY_NAME } from '../data/collections.ts'
import type { Category, Product } from '../types/catalog.ts'

export type Sort = 'new' | 'popular' | 'low' | 'high'

export const SORTS: { id: Sort; name: string }[] = [
  { id: 'new', name: 'Newest' },
  { id: 'popular', name: 'Most loved' },
  { id: 'low', name: 'Price, low to high' },
  { id: 'high', name: 'Price, high to low' },
]

export interface Filters {
  category: Category | ''
  edit: string
  sort: Sort
  q: string
}

export function readFilters(p: URLSearchParams): Filters {
  const category = p.get('category') ?? ''
  const sort = p.get('sort') ?? ''
  return {
    category: category in CATEGORY_NAME ? (category as Category) : '',
    edit: p.get('edit') ?? '',
    sort: SORTS.some((s) => s.id === sort) ? (sort as Sort) : 'new',
    q: p.get('q') ?? '',
  }
}

const sorters: Record<Sort, (a: Product, b: Product) => number> = {
  new: (a, b) => b.added.localeCompare(a.added) || b.popularity - a.popularity,
  popular: (a, b) => b.popularity - a.popularity,
  low: (a, b) => a.price - b.price,
  high: (a, b) => b.price - a.price,
}

const haystack = (p: Product) =>
  [p.name, p.summary, CATEGORY_NAME[p.category], p.fabric, ...p.colours.map((c) => c.name)].join(' ').toLowerCase()

export function applyFilters(products: Product[], { category, edit, sort, q }: Filters) {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean)
  return products
    .filter((p) => !category || p.category === category)
    .filter((p) => !edit || p.collections.includes(edit))
    .filter((p) => {
      if (!words.length) return true
      const text = haystack(p)
      return words.every((w) => text.includes(w))
    })
    .sort(sorters[sort])
}
