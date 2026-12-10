/**
 * Glide to a section so its sticky filter bar (if it has one) lands exactly under the header.
 * Waits a beat so filter changes have re-laid the page before the distance is measured.
 */
export function glideTo(id: string) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  const go = () => {
    const section = document.getElementById(id)
    if (!section) return
    const target = section.querySelector<HTMLElement>('.bar') ?? section
    const header = document.querySelector<HTMLElement>('.header')?.offsetHeight ?? 0
    const top = target.getBoundingClientRect().top + window.scrollY - header
    scrollTo({ top: Math.max(0, Math.round(top)), behavior: calm ? 'auto' : 'smooth' })
  }
  requestAnimationFrame(() => requestAnimationFrame(go))
}
