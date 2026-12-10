import { useId } from 'react'
import type { Product } from '../../types/catalog.ts'
import { sizeLabel, sizesOf } from '../../data/sizes.ts'

/** Sizes as a row of squares. The line under them says what the chosen size measures. */
export function SizePicker({
  product,
  value,
  onChange,
  missing,
}: {
  product: Product
  value: string
  onChange: (id: string) => void
  missing?: boolean
}) {
  const name = useId()
  const note = useId()
  const sizes = sizesOf(product)
  if (!sizes.length) return null
  const chosen = sizes.find((s) => s.id === value)

  return (
    <fieldset className="sizes" data-missing={missing || undefined} aria-describedby={note}>
      <legend>{sizeLabel(product)}</legend>
      <div className="sizes-row">
        {sizes.map((s) => {
          const gone = product.soldOut?.includes(s.id)
          return (
            <label key={s.id} data-gone={gone || undefined}>
              <input
                type="radio"
                name={name}
                checked={value === s.id}
                disabled={gone}
                onChange={() => onChange(s.id)}
                aria-label={gone ? `${s.id}, sold out` : s.id}
              />
              <span>{s.id}</span>
            </label>
          )
        })}
      </div>
      <p id={note} className="sizes-note" role="status">
        {missing ? 'Choose a size first.' : chosen ? chosen.fits : 'Pick a size to see what it measures.'}
      </p>
    </fieldset>
  )
}
