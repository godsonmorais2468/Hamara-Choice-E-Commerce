/** Cards and tiles lean a few degrees towards the pointer. One delegated listener, two custom properties, no re-render. */
const TARGETS = '.card, .edit-photo'
const mouse = matchMedia('(hover: hover) and (pointer: fine)')
const calm = matchMedia('(prefers-reduced-motion: reduce)')

let current: HTMLElement | null = null
const clear = () => {
  current?.style.removeProperty('--tx')
  current?.style.removeProperty('--ty')
  current = null
}

if (mouse.matches && !calm.matches) {
  document.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return
      const el = (e.target as Element | null)?.closest<HTMLElement>(TARGETS) ?? null
      if (el !== current) clear()
      if (!el) return
      current = el
      const box = el.getBoundingClientRect()
      el.style.setProperty('--tx', (((e.clientX - box.left) / box.width) * 2 - 1).toFixed(2))
      el.style.setProperty('--ty', (((e.clientY - box.top) / box.height) * 2 - 1).toFixed(2))
    },
    { passive: true },
  )
  document.addEventListener('pointerleave', clear)
}
