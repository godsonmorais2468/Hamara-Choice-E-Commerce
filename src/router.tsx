import { createBrowserRouter, redirect } from 'react-router'
import { loadCatalog } from './api/catalog.ts'
import { AppLayout } from './layouts/AppLayout.tsx'
import { Root } from './layouts/Root.tsx'
import { Splash } from './layouts/Splash.tsx'
import { Trouble } from './layouts/Trouble.tsx'
import { session } from './lib/session.ts'
import Dashboard from './pages/Dashboard.tsx'
import Login from './pages/Login.tsx'
import NotFound from './pages/NotFound.tsx'
import Product from './pages/Product.tsx'

/** Signed-out visitors go to the sign-in page; signed-in ones skip it. */
const requireUser = () => (session.get().user ? null : redirect('/login'))
const guestOnly = () => (session.get().user ? redirect('/') : null)

export const router = createBrowserRouter([
  {
    id: 'root',
    path: '/',
    loader: loadCatalog,
    shouldRevalidate: () => false,
    Component: Root,
    HydrateFallback: Splash,
    ErrorBoundary: Trouble,
    children: [
      { path: 'login', loader: guestOnly, Component: Login },
      {
        loader: requireUser,
        // Filters change the query string all the time; only a new page needs the check again.
        shouldRevalidate: ({ currentUrl, nextUrl }) => currentUrl.pathname !== nextUrl.pathname,
        Component: AppLayout,
        children: [
          { index: true, Component: Dashboard },
          { path: 'product/:slug', Component: Product },
          { path: '*', Component: NotFound },
        ],
      },
    ],
  },
])
