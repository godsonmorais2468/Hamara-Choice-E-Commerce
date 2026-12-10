import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useCart } from '../../hooks/useCart.ts'
import { session, signOut } from '../../lib/session.ts'
import { openCart, say } from '../../lib/ui.ts'
import { Logo } from '../brand/Logo.tsx'
import { Icon } from '../ui/Icon.tsx'
import './header.css'

export function Header() {
  const { count } = useCart()
  const user = session.useStore((s) => s.user)
  const navigate = useNavigate()
  const [menu, setMenu] = useState(false)
  const [stuck, setStuck] = useState(false)
  const sentinel = useRef<HTMLDivElement>(null)
  const account = useRef<HTMLDivElement>(null)

  // A hairline appears under the header once the page has moved. A watcher, not a scroll listener.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setStuck(!e.isIntersecting))
    io.observe(sentinel.current!)
    return () => io.disconnect()
  }, [])

  // The account menu closes on a press elsewhere, or Escape.
  useEffect(() => {
    if (!menu) return
    const away = (e: PointerEvent) => {
      if (!account.current?.contains(e.target as Node)) setMenu(false)
    }
    const escape = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false)
    addEventListener('pointerdown', away)
    addEventListener('keydown', escape)
    return () => {
      removeEventListener('pointerdown', away)
      removeEventListener('keydown', escape)
    }
  }, [menu])

  const leave = () => {
    setMenu(false)
    signOut()
    say('You have signed out')
    void navigate('/login', { viewTransition: true })
  }

  return (
    <>
      <div className="sentinel" ref={sentinel} aria-hidden="true" />
      <header className="header" data-stuck={stuck || undefined}>
        <Link to="/" className="brand" aria-label="Hamara Choice, dashboard" viewTransition>
          <Logo />
        </Link>

        <div className="header-tools">
          <button type="button" className="icon-btn cart-btn" onClick={openCart} aria-label={`Open cart, ${count} ${count === 1 ? 'piece' : 'pieces'}`}>
            <Icon name="bag" />
            {count > 0 && (
              <span className="badge num" key={count} aria-hidden="true">
                {count}
              </span>
            )}
          </button>

          <div className="account" ref={account} data-open={menu || undefined}>
            <button
              type="button"
              className="avatar"
              aria-expanded={menu}
              aria-haspopup="true"
              aria-label="Account"
              onClick={() => setMenu(!menu)}
            >
              {user?.name.charAt(0) ?? <Icon name="user" />}
            </button>
            <div className="menu" inert={!menu}>
              <p className="menu-name">{user?.name}</p>
              <p className="menu-mail muted">{user?.email}</p>
              <button type="button" className="menu-out" onClick={leave}>
                <Icon name="out" />
                Sign out
              </button>
            </div>
          </div>
        </div>
      </header>
    </>
  )
}
