import { hush, ui } from '../../lib/ui.ts'
import './toast.css'

/**
 * A short message with an optional action. While the cart drawer is open it is a modal dialog and
 * everything outside it is inert, so the message appears inside the drawer instead.
 */
export function Toast({ inside = false }: { inside?: boolean }) {
  const toast = ui.useStore((s) => s.toast)
  const cartOpen = ui.useStore((s) => s.cartOpen)
  const shown = inside === cartOpen ? toast : null
  const action = shown?.action
  return (
    <div className="toast-slot" data-inside={inside || undefined} role="status" aria-live="polite">
      {shown && (
        <p className="toast" key={shown.id}>
          <span>{shown.text}</span>
          {action && (
            <button
              type="button"
              onClick={() => {
                action.run()
                hush()
              }}
            >
              {action.label}
            </button>
          )}
        </p>
      )}
    </div>
  )
}

