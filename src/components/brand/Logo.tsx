import { Emblem } from './Emblem.tsx'
import './logo.css'

/** Spread the letters edge to edge, so HAMARA, CHOICE and the BOUTIQUE bar share one width. */
const Spread = ({ word, mark }: { word: string; mark?: boolean }) => (
  <span className="wm-line" aria-hidden="true">
    {[...word].map((ch, i) => (
      <span key={i}>{ch}</span>
    ))}
    {mark && <sup>®</sup>}
  </span>
)

/** The emblem beside the stacked wordmark, as in the brand's own logo. */
export function Logo({ size = 44 }: { size?: number }) {
  return (
    <span className="logo">
      <Emblem size={size} />
      <span className="wordmark" aria-label="Hamara Choice Boutique">
        <Spread word="HAMARA" mark />
        <Spread word="CHOICE" />
        <span className="wm-tag" aria-hidden="true">
          Boutique
        </span>
      </span>
    </span>
  )
}
