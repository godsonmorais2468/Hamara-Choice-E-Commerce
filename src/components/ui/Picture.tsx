import type { CSSProperties } from 'react'
import type { Photo } from '../../types/catalog.ts'
import { photoSet, photoUrl } from '../../lib/photo.ts'

interface Props {
  photo: Photo
  /** Width over height. Leave out to fill the parent box. */
  ratio?: number
  sizes: string
  /** Above the fold: fetch now, at high priority. */
  eager?: boolean
  /** Needed soon but not first: fetch now, without crowding the first picture. */
  soon?: boolean
  /** Treat as decoration: nothing is read out. */
  quiet?: boolean
  className?: string
  style?: CSSProperties
  max?: number
}

/** Every photograph on the site goes through here: right size, right crop, soft arrival, no broken icons. */
export function Picture({ photo, ratio, sizes, eager, soon, quiet, className = '', style, max }: Props) {
  return (
    <span className={`photo ${className}`} data-fill={ratio ? undefined : ''} style={{ aspectRatio: ratio, ...style }}>
      <img
        src={photoUrl(photo, 860, ratio)}
        srcSet={photoSet(photo, ratio, max)}
        sizes={sizes}
        alt={quiet ? '' : photo.alt}
        loading={eager || soon ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : soon ? 'low' : 'auto'}
        decoding="async"
        draggable={false}
        style={ratio ? undefined : { objectPosition: `${(photo.x ?? 0.5) * 100}% ${(photo.y ?? 0.5) * 100}%` }}
        ref={(img) => {
          // A cached picture can finish before React attaches onLoad.
          if (img?.complete && img.naturalWidth) img.dataset.ready = ''
        }}
        onLoad={(e) => {
          e.currentTarget.dataset.ready = ''
        }}
        onError={(e) => {
          e.currentTarget.parentElement!.dataset.broken = ''
        }}
      />
    </span>
  )
}
