import { useEffect, useId, useRef } from 'react'
import type { ReactNode } from 'react'
import { IconX } from '../Icon'
import '../../styles/sds-tokens.css'
import './Dialog.css'

export type DialogProps = {
  open: boolean
  onClose: () => void
  type?: 'card' | 'sheet'
  dismissible?: boolean
  heading: string
  body?: string
  /** Slot / Slot 2 内已关联的子组件，显示在标题与正文之后。 */
  children?: ReactNode
  actions?: ReactNode
}

export function Dialog({
  open,
  onClose,
  type = 'card',
  dismissible = true,
  heading,
  body,
  children,
  actions,
}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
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
      aria-label={heading}
      aria-describedby={body ? bodyId : undefined}
      onCancel={(event) => {
        event.preventDefault()
        if (dismissible) onClose()
      }}
    >
      {dismissible && (
        <button
          type="button"
          className="dialog-close"
          aria-label="关闭对话框"
          onClick={onClose}
        >
          <IconX />
        </button>
      )}
      <h2 className="dialog-title">{heading}</h2>
      {body && (
        <p id={bodyId} className="dialog-description">
          {body}
        </p>
      )}
      {children != null && <div className="dialog-body">{children}</div>}
      {actions && <footer className="dialog-actions">{actions}</footer>}
    </dialog>
  )
}
