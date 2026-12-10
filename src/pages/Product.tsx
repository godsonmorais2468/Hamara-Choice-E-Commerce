import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router'
import { ProductCard } from '../components/shop/ProductCard.tsx'
import { Price } from '../components/shop/Price.tsx'
import { Quantity } from '../components/shop/Quantity.tsx'
import { SizePicker } from '../components/shop/SizePicker.tsx'
import { Swatches } from '../components/shop/Swatches.tsx'
import { Icon } from '../components/ui/Icon.tsx'
import { Reveal } from '../components/ui/Reveal.tsx'
import { CATEGORY_NAME } from '../data/collections.ts'
import { ONE_SIZE } from '../data/sizes.ts'
import { useCatalog } from '../hooks/useCatalog.ts'
import { useChoice } from '../hooks/useChoice.ts'
import { useTitle } from '../hooks/useTitle.ts'
import { FREE_DELIVERY, inr, shortDate, workingDays } from '../lib/format.ts'
import type { Product as Piece } from '../types/catalog.ts'
import NotFound from './NotFound.tsx'
import { Gallery } from './product/Gallery.tsx'
import './product/product.css'

export default function Product() {
  const { slug = '' } = useParams()
  const product = useCatalog().bySlug.get(slug)
  return product ? <Body key={slug} product={product} /> : <NotFound />
}

/** Pieces chosen to go with this one, then others of its kind, four in all. */
function partners(product: Piece, products: Piece[], bySlug: Map<string, Piece>) {
  const chosen = (product.pairs ?? []).flatMap((s) => bySlug.get(s) ?? [])
  const kin = products.filter((p) => p.category === product.category && p !== product && !chosen.includes(p))
  const rest = products.filter((p) => p !== product && !chosen.includes(p) && !kin.includes(p))
  return [...chosen, ...kin, ...rest].slice(0, 4)
}

function Body({ product }: { product: Piece }) {
  const { products, bySlug } = useCatalog()
  const c = useChoice(product)
  const [shot, setShot] = useState(0)
  const track = useRef<HTMLDivElement>(null)
  const add = useRef<HTMLButtonElement>(null)
  const form = useRef<HTMLDivElement>(null)
  const [pastAdd, setPastAdd] = useState(false)
  useTitle(product.name)

  // On a phone, once the button has scrolled out of reach, a bar takes over.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setPastAdd(!e.isIntersecting))
    io.observe(add.current!)
    return () => io.disconnect()
  }, [])

  // On a phone the pictures are a strip to swipe; elsewhere they are stacked and fade.
  const show = (i: number) => {
    const el = track.current!
    if (el.scrollWidth > el.clientWidth + 2) el.scrollTo({ left: el.clientWidth * i, behavior: 'smooth' })
    else setShot(i)
  }
  const pickColour = (name: string) => {
    c.setColour(name)
    const photo = product.colours.find((x) => x.name === name)?.photo
    if (photo !== undefined) show(photo)
  }
  const pictured = product.colours.find((x) => x.photo === shot)
  const addFromBar = () => {
    c.add()
    if (!c.size) form.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  const goesWith = partners(product, products, bySlug)
  const soon = workingDays(4)
  const late = workingDays(6)

  return (
    <>
      <article className="pdp">
        <Gallery product={product} shot={shot} track={track} onShot={setShot} onShow={show} />

        <div className="pdp-info">
          <nav aria-label="Breadcrumb" className="crumbs">
            <Link to="/" viewTransition>
              <Icon name="left" />
              Dashboard
            </Link>
            <i aria-hidden="true" />
            <Link to={`/?category=${product.category}#wardrobe`} viewTransition>
              {CATEGORY_NAME[product.category]}
            </Link>
          </nav>

          <h1 className="display">{product.name}</h1>
          <p className="pdp-price">
            <Price product={product} />
            <span className="muted">Taxes included</span>
          </p>
          <p className="pdp-text">{product.description}</p>

          <div className="pdp-form" ref={form}>
            <div>
              <Swatches colours={product.colours} value={c.colour} onChange={pickColour} />
              {pictured && pictured.name !== c.colour && (
                <p className="pdp-shown muted">The picture shows {pictured.name.toLowerCase()}.</p>
              )}
            </div>
            <SizePicker product={product} value={c.size} onChange={c.setSize} missing={c.missing} />
            <div className="pdp-act">
              <Quantity value={c.qty} onChange={c.setQty} label="Quantity" />
              <button type="button" className="btn pdp-add" ref={add} onClick={c.add} data-added={c.added || undefined}>
                {c.added ? (
                  <>
                    <Icon name="check" />
                    Added to cart
                  </>
                ) : (
                  <>
                    Add to cart
                    <Icon name="right" className="icon-arrow" />
                  </>
                )}
              </button>
            </div>
          </div>

          <ul className="pdp-promises">
            <li>
              <Icon name="bag" />
              <span>
                Arrives {shortDate(soon)} to {shortDate(late)}
              </span>
            </li>
            <li>
              <Icon name="check" />
              <span>Free delivery over {inr(FREE_DELIVERY)}, and fourteen days to return</span>
            </li>
          </ul>

          <div className="specs">
            <details name="specs" open>
              <summary>
                Fabric and care
                <Icon name="plus" />
              </summary>
              <dl>
                <dt>Fabric</dt>
                <dd>{product.fabric}</dd>
                <dt>Fit</dt>
                <dd>{product.fit}</dd>
                <dt>Care</dt>
                <dd>{product.care}</dd>
              </dl>
            </details>
            <details name="specs">
              <summary>
                Details
                <Icon name="plus" />
              </summary>
              <ul>
                {product.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
                {product.sizeChart !== 'one' && <li>Model wears the smallest size that fits her bust and waist</li>}
                {product.sizeChart === 'one' && <li>{ONE_SIZE}</li>}
              </ul>
            </details>
          </div>
        </div>
      </article>

      <section className="with wrap" aria-labelledby="with-title">
        <h2 id="with-title" className="display">
          You may also love
        </h2>
        <ul>
          {goesWith.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={i * 70}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </ul>
      </section>

      <div className="buy-bar" data-on={pastAdd || undefined} inert={!pastAdd}>
        <p>
          <span>{product.name}</span>
          <span className="muted num">
            {inr(product.price)}
            {c.size && c.size !== ONE_SIZE && `, size ${c.size}`}
          </span>
        </p>
        <button type="button" className="btn" onClick={addFromBar}>
          {c.size ? 'Add to cart' : 'Choose size'}
        </button>
      </div>
    </>
  )
}
