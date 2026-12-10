import { useState, type MouseEvent, type RefObject } from 'react'
import { Icon } from '../../components/ui/Icon.tsx'
import { Picture } from '../../components/ui/Picture.tsx'
import type { Photo, Product } from '../../types/catalog.ts'

interface Props {
  product: Product
  shot: number
  track: RefObject<HTMLDivElement | null>
  /** The picture on show has changed (by swiping). */
  onShot: (i: number) => void
  /** Ask for a picture. */
  onShow: (i: number) => void
}

/** The stage is taller than most of the photographs, so keep people's heads in the frame. */
const framed = (p: Photo, { category }: Product): Photo =>
  p.zoom || category === 'accessories' || (p.y ?? 0.5) > 0.52 ? p : { ...p, y: 0.04 }

/**
 * Pictures stacked in one frame: the next one fades in over the last. Click to look closer, move to look around.
 * On a phone the same pictures are a strip to swipe.
 */
export function Gallery({ product, shot, track, onShot, onShow }: Props) {
  const { photos } = product
  const [zoomed, setZoomed] = useState(false)

  const go = (i: number) => {
    setZoomed(false)
    onShow((i + photos.length) % photos.length)
  }
  const look = (e: MouseEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--px', ((e.clientX - box.left) / box.width).toFixed(3))
    e.currentTarget.style.setProperty('--py', ((e.clientY - box.top) / box.height).toFixed(3))
  }
  const press = (e: MouseEvent<HTMLDivElement>) => {
    if ((e.nativeEvent as PointerEvent).pointerType !== 'mouse') return
    look(e)
    setZoomed(!zoomed)
  }
  const swiped = () => {
    const el = track.current!
    if (el.scrollWidth <= el.clientWidth + 2) return
    const i = Math.round(el.scrollLeft / el.clientWidth)
    if (i !== shot) onShot(i)
  }

  return (
    <div className="gallery">
      <ul className="thumbs">
        {photos.map((p, i) => (
          <li key={i}>
            <button
              type="button"
              aria-label={`Picture ${i + 1}`}
              aria-pressed={i === shot}
              onClick={() => go(i)}
              onPointerEnter={(e) => e.pointerType === 'mouse' && i !== shot && go(i)}
            >
              <Picture photo={p} ratio={0.78} sizes="84px" quiet max={320} />
            </button>
          </li>
        ))}
      </ul>

      <div className="stage-box">
        <div
          className="stage"
          ref={track}
          data-zoomed={zoomed || undefined}
          onClick={press}
          onPointerMove={zoomed ? look : undefined}
          onPointerLeave={() => setZoomed(false)}
          onScroll={swiped}
        >
          {photos.map((p, i) => (
            <div key={i} className="shot" data-on={i === shot || undefined}>
              <Picture photo={framed(p, product)} sizes="(max-width: 900px) 100vw, 52vw" eager={i === 0} soon={i > 0} />
            </div>
          ))}
        </div>
        {photos.length > 1 && (
          <>
            <div className="stage-nav">
              <button type="button" className="icon-btn" aria-label="Previous picture" onClick={() => go(shot - 1)}>
                <Icon name="left" />
              </button>
              <button type="button" className="icon-btn" aria-label="Next picture" onClick={() => go(shot + 1)}>
                <Icon name="right" />
              </button>
            </div>
            <p className="stage-count num" aria-live="polite">
              {shot + 1} / {photos.length}
            </p>
          </>
        )}
      </div>
    </div>
  )
}
