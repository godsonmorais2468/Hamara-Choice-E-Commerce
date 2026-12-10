import { useEffect, useRef, type ReactNode } from 'react'
import './sheet.css'

interface Props {
  open: boolean
  onClose: () => void
  label: string
  className?: string
  children: ReactNode
}

/** A drawer from the right. A native dialog, so focus, Escape and the backdrop all behave. */
export function Sheet({ open, onClose, label, className = '', children }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = ref.current!
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      className={`sheet ${className}`}
      aria-label={label}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="sheet-body">{children}</div>
    </dialog>
  )
}
