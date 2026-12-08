import './Tag.css'

export type TagType = 'light' | 'solid'
export type TagColor =
  | 'primary'
  | 'green'
  | 'red'
  | 'orange'
  | 'gray'
  | 'purple'
  | 'blue'
  | 'yellow'

export type TagProps = {
  label: string
  type?: TagType
  color?: TagColor
}

export function Tag({ label, type = 'light', color = 'primary' }: TagProps) {
  return (
    <span className={`ui-tag ui-tag--${type} ui-tag--${color}`}>{label}</span>
  )
}
