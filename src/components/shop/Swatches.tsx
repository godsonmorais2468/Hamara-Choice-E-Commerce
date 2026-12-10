import { useId } from 'react'
import type { Colour } from '../../types/catalog.ts'

export function Swatches({ colours, value, onChange }: { colours: Colour[]; value: string; onChange: (name: string) => void }) {
  const name = useId()
  return (
    <fieldset className="swatches">
      <legend>
        Colour <span>{value}</span>
      </legend>
      <div>
        {colours.map((c) => (
          <label key={c.name} title={c.name}>
            <input type="radio" name={name} checked={value === c.name} onChange={() => onChange(c.name)} aria-label={c.name} />
            <i style={{ background: c.hex }} />
          </label>
        ))}
      </div>
    </fieldset>
  )
}

/** Small dots for cards: which colours there are, nothing to press. */
export function ColourDots({ colours }: { colours: Colour[] }) {
  if (colours.length < 2) return null
  return (
    <span className="dots" role="img" aria-label={`In ${colours.map((c) => c.name).join(', ')}`}>
      {colours.map((c) => (
        <i key={c.name} style={{ background: c.hex }} />
      ))}
    </span>
  )
}
