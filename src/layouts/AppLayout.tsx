import { useEffect, useRef } from 'react'
import { Outlet, useLocation, useNavigation } from 'react-router'
import { CartDrawer } from '../components/shop/CartDrawer.tsx'
import { Footer } from '../components/site/Footer.tsx'
import { Header } from '../components/site/Header.tsx'
import { Ticker } from '../components/site/Ticker.tsx'
import { ui } from '../lib/ui.ts'
import './layout.css'

/** The signed-in shell: ticker, header, page, footer, cart drawer. */
export function AppLayout() {
  const { pathname } = useLocation()
  const busy = useNavigation().state === 'loading'
  const main = useRef<HTMLElement>(null)
  const last = useRef(pathname)

  // A new page closes the cart and takes the focus.
  useEffect(() => {
    if (last.current === pathname) return
    last.current = pathname
    ui.set({ cartOpen: false })
    main.current?.focus({ preventScroll: true })
  }, [pathname])

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="progress" data-busy={busy || undefined} aria-hidden="true" />
      <Ticker />
      <Header />
      <main id="main" ref={main} tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
    </>
  )
}
