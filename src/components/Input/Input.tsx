import { useId } from 'react'
import './Input.css'

export type InputProps = {
  label: string
  placeholder?: string
  hint?: string
  disabled?: boolean
  maxLength?: number
  value?: string
  onChange?: (value: string) => void
}

export function Input({
  label,
  placeholder,
  hint,
  disabled,
  maxLength,
  value,
  onChange,
}: InputProps) {
  const id = useId()
  return (
    <div className="ui-field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        placeholder={placeholder}
        disabled={disabled}
        maxLength={maxLength}
        value={value}
        onChange={
          onChange ? (event) => onChange(event.target.value) : undefined
        }
        aria-describedby={hint ? `${id}-hint` : undefined}
      />
      {hint && <small id={`${id}-hint`}>{hint}</small>}
    </div>
  )
}
