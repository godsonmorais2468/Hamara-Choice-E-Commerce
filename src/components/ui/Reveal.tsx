import type { ComponentProps, ElementType } from 'react'

let watcher: IntersectionObserver | undefined
function watch(el: Element | null) {
  if (!el) return
  watcher ??= new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        ;(e.target as HTMLElement).dataset.seen = ''
        watcher!.unobserve(e.target)
      }
    },
    { rootMargin: '0px 0px -6% 0px' },
  )
  watcher.observe(el)
}

type Props<T extends ElementType> = { as?: T; delay?: number } & ComponentProps<T>

/** Rises gently into place the first time it is scrolled to. */
export function Reveal<T extends ElementType = 'div'>({ as, delay, className = '', style, ...rest }: Props<T>) {
  const Tag = (as ?? 'div') as ElementType
  return (
    <Tag
      ref={watch}
      className={`reveal ${className}`}
      style={delay ? { ...style, '--delay': `${delay}ms` } : style}
      {...rest}
    />
  )
}
