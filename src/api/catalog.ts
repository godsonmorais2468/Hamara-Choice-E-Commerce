import { COLLECTIONS } from '../data/collections.ts'
import { PRODUCTS } from '../data/products.ts'
import type { Catalog, Collection, Product } from '../types/catalog.ts'

/**
 * The only place that knows where products come from.
 *
 * Today it reads the sample data in src/data. To move to Django REST, set
 * VITE_API_URL in .env and serve the same shapes from /products/ and
 * /collections/. Nothing else in the app has to change.
 */
const API = import.meta.env.VITE_API_URL as string | undefined

async function get<T>(path: string, sample: T): Promise<T> {
  if (!API) return sample
  const res = await fetch(`${API}${path}`)
  if (!res.ok) throw new Error(`The catalogue did not load (${res.status}).`)
  return (await res.json()) as T
}

export const listProducts = () => get<Product[]>('/products/', PRODUCTS)
export const listCollections = () => get<Collection[]>('/collections/', COLLECTIONS)

let cached: Promise<Catalog> | undefined

export function loadCatalog(): Promise<Catalog> {
  cached ??= Promise.all([listProducts(), listCollections()])
    .then(([products, collections]) => ({
      products,
      collections,
      bySlug: new Map(products.map((p) => [p.slug, p])),
    }))
    .catch((error: unknown) => {
      cached = undefined
      throw error
    })
  return cached
}
