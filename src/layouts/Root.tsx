import { Outlet, ScrollRestoration } from 'react-router'
import { Toast } from '../components/ui/Toast.tsx'

/** What every route shares: the toast, and the scroll position that comes back on Back. */
export function Root() {
  return (
    <>
      <Outlet />
      <Toast />
      <ScrollRestoration />
    </>
  )
}
