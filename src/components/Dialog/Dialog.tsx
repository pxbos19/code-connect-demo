import { useEffect, useId, useRef } from 'react'
import type { ReactNode } from 'react'
import { IconX } from '../Icon'
import '../../styles/sds-tokens.css'
import './Dialog.css'

export type DialogProps = {
  open: boolean
  onClose: () => void
  type?: 'card' | 'sheet'
  heading: string
  body?: string
  children?: ReactNode
  actions?: ReactNode
}

export function Dialog({
  open,
  onClose,
  type = 'card',
  heading,
  body,
  children,
  actions,
}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const headingId = useId()
  const bodyId = useId()

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      className={`dialog dialog-type-${type}`}
      aria-labelledby={headingId}
      aria-describedby={body ? bodyId : undefined}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
    >
      <button
        type="button"
        className="dialog-close"
        aria-label="关闭对话框"
        onClick={onClose}
      >
        <IconX />
      </button>
      <h2 id={headingId} className="dialog-title">
        {heading}
      </h2>
      {body && (
        <p id={bodyId} className="dialog-description">
          {body}
        </p>
      )}
      {children && <div className="dialog-body">{children}</div>}
      {actions && <footer className="dialog-actions">{actions}</footer>}
    </dialog>
  )
}
