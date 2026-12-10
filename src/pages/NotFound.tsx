import { Link } from 'react-router'
import { useTitle } from '../hooks/useTitle.ts'
import './notfound.css'

export default function NotFound() {
  useTitle('Page not found')
  return (
    <section className="missing wrap">
      <p className="pill">Error 404</p>
      <h1 className="display">That page is not in this wardrobe.</h1>
      <Link to="/" className="btn" viewTransition>
        Back to the dashboard
      </Link>
    </section>
  )
}
