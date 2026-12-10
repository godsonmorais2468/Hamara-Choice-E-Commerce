import { useState } from 'react'
import { Link, useLocation, useViewTransitionState } from 'react-router'
import { ONE_SIZE, sizesOf } from '../../data/sizes.ts'
import type { Product } from '../../types/catalog.ts'
import { addToCart } from '../../lib/cart.ts'
import { openCart, say } from '../../lib/ui.ts'
import { Picture } from '../ui/Picture.tsx'
import { ColourDots } from './Swatches.tsx'
import { Price } from './Price.tsx'
import './card.css'

interface Props {
  product: Product
  fresh?: boolean
  /** Place in a ranked list: shown as a big outlined number. */
  rank?: number
  sizes?: string
}

/** Hover: the second photograph fades in, the picture leans closer, and a row of sizes slides up to add in one tap. */
export function ProductCard({ product, fresh, rank, sizes = '(max-width: 700px) 50vw, (max-width: 1100px) 33vw, 25vw' }: Props) {
  const to = `/product/${product.slug}`
  const [front, back] = product.photos
  // The second photograph is only fetched once someone shows interest.
  const [peek, setPeek] = useState(false)
  // The pressed picture travels to the product page. Only that one, so names never clash.
  const [pressed, setPressed] = useState(false)
  const going = useViewTransitionState(to)
  const fromProduct = useLocation().pathname.startsWith('/product/')
  const travels = pressed && going && !fromProduct
  const options = sizesOf(product)

  const add = (size: string) => {
    addToCart({ slug: product.slug, colour: product.colours[0].name, size, qty: 1 })
    say(`${product.name} added to cart`, { label: 'View cart', run: openCart })
  }

  return (
    <article className="card" onPointerEnter={() => setPeek(true)} onFocus={() => setPeek(true)}>
      <div className="card-visual">
        <Link to={to} viewTransition onClick={() => setPressed(true)} tabIndex={-1} aria-hidden="true">
          <Picture
            photo={front}
            ratio={0.78}
            sizes={sizes}
            quiet
            className="card-front"
            style={travels ? { viewTransitionName: 'product-photo' } : undefined}
          />
          {back && peek && <Picture photo={back} ratio={0.78} sizes={sizes} quiet className="card-back" />}
        </Link>
        {fresh && !rank && <span className="card-new">New</span>}
        {rank && (
          <span className="card-rank display" aria-hidden="true">
            {rank}
          </span>
        )}
        <div className="card-add" role="group" aria-label={`Quick add ${product.name}`}>
          {options.length ? (
            <>
              <span className="card-add-label">Quick add</span>
              <div className="card-sizes">
                {options.map((s) => {
                  const gone = product.soldOut?.includes(s.id)
                  return (
                    <button
                      key={s.id}
                      type="button"
                      disabled={gone}
                      aria-label={gone ? `${s.id}, sold out` : `Add size ${s.id}`}
                      onClick={() => add(s.id)}
                    >
                      {s.id}
                    </button>
                  )
                })}
              </div>
            </>
          ) : (
            <button type="button" className="card-one" onClick={() => add(ONE_SIZE)}>
              Add to cart
            </button>
          )}
        </div>
      </div>
      <div className="card-text">
        <h3>
          <Link to={to} viewTransition onClick={() => setPressed(true)}>
            {product.name}
          </Link>
        </h3>
        <div className="card-meta">
          <Price product={product} />
          <ColourDots colours={product.colours} />
        </div>
      </div>
    </article>
  )
}
