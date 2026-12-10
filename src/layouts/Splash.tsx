import { Emblem } from '../components/brand/Emblem.tsx'
import './layout.css'

/** What shows for the moment before the first page is ready. */
export function Splash() {
  return (
    <div className="splash" role="status" aria-label="Loading">
      <Emblem size={72} />
    </div>
  )
}
