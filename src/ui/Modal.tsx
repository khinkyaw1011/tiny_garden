import { useEffect, useRef, type ReactNode } from 'react'

/** A native dialog, which handles focus and the Escape key for us. */
export function Modal({
  labelledBy,
  onClose,
  className = '',
  children,
}: {
  labelledBy: string
  onClose: () => void
  className?: string
  children: ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
    return () => dialog?.close()
  }, [])
  return (
    <dialog
      ref={ref}
      className={`modal ${className}`}
      aria-labelledby={labelledBy}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        // The dialog itself is only hit when the click lands on the backdrop.
        if (event.target === ref.current) onClose()
      }}
    >
      <div className="modal-body">{children}</div>
    </dialog>
  )
}
