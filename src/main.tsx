import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router/dom'
import './styles/base.css'
import './components/shop/controls.css'
import { router } from './router.tsx'
import './styles/boutique.css'
import './lib/tilt.ts'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
