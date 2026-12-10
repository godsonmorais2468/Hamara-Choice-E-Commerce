import { Emblem } from '../components/brand/Emblem.tsx'
import './layout.css'

/** The page for when something breaks. */
export function Trouble() {
  return (
    <div className="trouble">
      <Emblem size={64} />
      <h1 className="display">Something slipped off the hanger</h1>
      <p className="muted">The page did not load. Try again.</p>
      <button type="button" className="btn" onClick={() => location.assign('/')}>
        Start again
      </button>
    </div>
  )
}
