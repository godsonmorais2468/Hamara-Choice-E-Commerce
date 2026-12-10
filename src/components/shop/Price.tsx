import type { Product } from '../../types/catalog.ts'
import { inr } from '../../lib/format.ts'

export function Price({ product }: { product: Product }) {
  return (
    <span className="price num">
      {product.was && (
        <>
          <span className="hidden-text">Was </span>
          <s>{inr(product.was)}</s>
          <span className="hidden-text">, now </span>
        </>
      )}
      <span>{inr(product.price)}</span>
    </span>
  )
}
