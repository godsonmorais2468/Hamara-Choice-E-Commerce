import { useState } from 'react'
import { ONE_SIZE } from '../data/sizes.ts'
import type { Product } from '../types/catalog.ts'
import { addToCart } from '../lib/cart.ts'
import { openCart } from '../lib/ui.ts'

/** Colour, size and quantity for one product, and the rule that a size must be picked before it goes in the cart. */
export function useChoice(product: Product) {
  const [colour, setColour] = useState(product.colours[0].name)
  const [size, setSizeRaw] = useState(product.sizeChart === 'one' ? ONE_SIZE : '')
  const [qty, setQty] = useState(1)
  const [missing, setMissing] = useState(false)
  const [added, setAdded] = useState(false)

  const setSize = (id: string) => {
    setSizeRaw(id)
    setMissing(false)
  }
  const add = () => {
    if (!size) {
      setMissing(true)
      return
    }
    addToCart({ slug: product.slug, colour, size, qty })
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1800)
    openCart()
  }
  return { colour, setColour, size, setSize, qty, setQty, missing, added, add }
}
