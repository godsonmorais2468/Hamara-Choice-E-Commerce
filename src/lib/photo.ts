import type { Photo } from '../types/catalog.ts'

const WIDTHS = [320, 480, 640, 860, 1100, 1440, 1920, 2400]

/** One image address at a given width. `ratio` is width over height; without it the whole frame is served. */
export function photoUrl({ id, x = 0.5, y = 0.5, zoom }: Photo, width: number, ratio?: number) {
  const q = new URLSearchParams({ auto: 'format', q: '72', w: String(width) })
  if (ratio || zoom) {
    q.set('fit', 'crop')
    q.set('crop', 'focalpoint')
    q.set('fp-x', String(x))
    q.set('fp-y', String(y))
    q.set('h', String(Math.round(width / (ratio ?? 0.8))))
    if (zoom) q.set('fp-z', String(zoom))
  }
  return `https://images.unsplash.com/photo-${id}?${q}`
}

export const photoSet = (photo: Photo, ratio?: number, max = 2400) =>
  WIDTHS.filter((w) => w <= max)
    .map((w) => `${photoUrl(photo, w, ratio)} ${w}w`)
    .join(', ')
