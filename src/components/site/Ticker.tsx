import { Diamond } from '../brand/Emblem.tsx'
import './ticker.css'

const LINES = ['Style is a choice', 'Free delivery over ₹4,999', 'New wedding arrivals', 'Fourteen days to return', "Women's boutique"]

/** A strip of short lines that drifts past, slowly. Pauses when pointed at. */
export function Ticker() {
  return (
    <div className="ticker" role="marquee" aria-label="Style is a choice. Free delivery over 4,999 rupees. New wedding arrivals.">
      <div className="ticker-track" aria-hidden="true">
        {[0, 1].map((n) => (
          <ul key={n}>
            {LINES.map((line) => (
              <li key={line}>
                {line}
                <Diamond size={9} />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
