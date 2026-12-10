import type { Product } from '../types/catalog.ts'
import { createStore } from './createStore.ts'
import { say } from './ui.ts'

export interface CartLine {
  slug: string
  colour: string
  size: string
  qty: number
}

/** Everything a shopper would be annoyed to lose on refresh. */
export const cart = createStore<{ lines: CartLine[] }>({ lines: [] }, 'hamara-choice-cart')

export const MAX_QTY = 10
const same = (a: CartLine, b: CartLine) => a.slug === b.slug && a.colour === b.colour && a.size === b.size

export function addToCart(line: CartLine) {
  cart.set(({ lines }) => ({
    lines: lines.some((l) => same(l, line))
      ? lines.map((l) => (same(l, line) ? { ...l, qty: Math.min(MAX_QTY, l.qty + line.qty) } : l))
      : [{ ...line }, ...lines],
  }))
}

export const setQty = (line: CartLine, qty: number) =>
  cart.set(({ lines }) => ({
    lines: lines.map((l) => (same(l, line) ? { ...l, qty: Math.min(MAX_QTY, Math.max(1, qty)) } : l)),
  }))

export function removeFromCart(line: CartLine, product: Product) {
  const before = cart.get().lines
  cart.set({ lines: before.filter((l) => !same(l, line)) })
  say(`${product.name} removed`, { label: 'Undo', run: () => cart.set({ lines: before }) })
}

export const lineKey = (l: CartLine) => `${l.slug}/${l.colour}/${l.size}`
