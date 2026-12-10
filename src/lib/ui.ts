import { createStore } from './createStore.ts'

export interface Toast {
  id: number
  text: string
  action?: { label: string; run: () => void }
}

interface Ui {
  cartOpen: boolean
  toast: Toast | null
}

export const ui = createStore<Ui>({ cartOpen: false, toast: null })

export const openCart = () => ui.set({ cartOpen: true })
export const closeCart = () => ui.set({ cartOpen: false })

let timer = 0
let n = 0
export function say(text: string, action?: Toast['action']) {
  clearTimeout(timer)
  ui.set({ toast: { id: ++n, text, action } })
  timer = window.setTimeout(hush, 4200)
}
export function hush() {
  clearTimeout(timer)
  ui.set({ toast: null })
}
