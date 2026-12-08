import './Switch.css'

export type SwitchProps = {
  label: string
  checked: boolean
  disabled?: boolean
  onChange?: (checked: boolean) => void
}

export function Switch({
  label,
  checked,
  disabled = false,
  onChange,
}: SwitchProps) {
  return (
    <label className="ui-switch-row">
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        disabled={disabled}
        onChange={(event) => onChange?.(event.target.checked)}
      />
      <span className="ui-switch-track" aria-hidden="true">
        <span />
      </span>
      <span>{label}</span>
    </label>
  )
}
