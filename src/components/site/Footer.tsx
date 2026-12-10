import { Logo } from '../brand/Logo.tsx'
import './footer.css'

const COLUMNS = [
  { title: 'The boutique', items: ['Sarees', 'Lehengas', 'Salwar and churidar suits', 'Co-ord sets and dress materials'] },
  { title: 'Service', items: ['Free delivery over ₹4,999', 'Fourteen days to return', 'Size guidance on every piece', 'Delivery in working days'] },
  { title: 'Promise', items: ['Heavy cloth, honest cuts', 'Small runs, every season', 'Styled to be worn out'] },
]

export function Footer() {
  const top = () => {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' })
  }
  return (
    <footer className="foot">
      <div className="inner">
        <div className="foot-grid">
          <div className="foot-brand">
            <Logo size={48} />
            <p className="foot-line display">
              Style is <em>a choice.</em>
            </p>
            <p className="foot-note">A women's boutique for the pieces you will keep wearing.</p>
          </div>
          {COLUMNS.map((c) => (
            <nav key={c.title} className="foot-col" aria-label={c.title}>
              <h2>{c.title}</h2>
              <ul>
                {c.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="foot-base">
          <p>© 2026 Hamara Choice. Prototype with sample pieces and prices.</p>
          <button type="button" className="foot-top" onClick={top}>
            Back to top
            <span aria-hidden="true">↑</span>
          </button>
        </div>
      </div>
    </footer>
  )
}
