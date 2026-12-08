// Adapted from Figma SDS (MIT), revision 05525f75192a3aa5d5690c5e41277ebd19d2efe1.
import type { ReactNode } from 'react'
import '../../styles/sds-tokens.css'
import './Icon.css'

export type IconSize = '14' | '16' | '20' | '24' | '32' | '40' | '48'
export type IconProps = {
  children?: ReactNode
  className?: string
  size?: IconSize
}
export function Icon({ size = '16', children, className }: IconProps) {
  return (
    <svg
      className={`icon icon-size-${size}${className ? ` ${className}` : ''}`}
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {children}
    </svg>
  )
}
