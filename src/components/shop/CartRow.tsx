import { Link } from 'react-router'
import type { Product } from '../../types/catalog.ts'
import { ONE_SIZE } from '../../data/sizes.ts'
import { inr } from '../../lib/format.ts'
import { removeFromCart, setQty, type CartLine } from '../../lib/cart.ts'
import { Picture } from '../ui/Picture.tsx'
import { Quantity } from './Quantity.tsx'

export function CartRow({ line, product, onLeave }: { line: CartLine; product: Product; onLeave: () => void }) {
  const colour = product.colours.find((c) => c.name === line.colour)
  const to = `/product/${product.slug}`
  return (
    <li className="cart-row">
      <Link to={to} onClick={onLeave} viewTransition tabIndex={-1} aria-hidden="true" className="cart-photo">
        <Picture photo={product.photos[colour?.photo ?? 0]} ratio={0.78} sizes="96px" quiet max={320} />
      </Link>
      <div className="cart-info">
        <h3>
          <Link to={to} onClick={onLeave} viewTransition>
            {product.name}
          </Link>
        </h3>
        <p className="muted">
          {line.colour}
          {line.size !== ONE_SIZE && `, size ${line.size}`}
        </p>
        <div className="cart-tools">
          <Quantity value={line.qty} onChange={(n) => setQty(line, n)} label={`Quantity of ${product.name}`} />
          <button type="button" className="cart-remove" onClick={() => removeFromCart(line, product)}>
            Remove<span className="hidden-text"> {product.name}</span>
          </button>
        </div>
      </div>
      <p className="cart-price num">{inr(product.price * line.qty)}</p>
    </li>
  )
}
