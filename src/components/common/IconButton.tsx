import type { ButtonHTMLAttributes } from 'react'
import { Icon } from './Icon'

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: Parameters<typeof Icon>[0]['name']
  label: string
}

export function IconButton({ icon, label, className = '', ...rest }: Props) {
  return (
    <button type="button" className={`icon-button ${className}`} aria-label={label} {...rest}>
      <Icon name={icon} />
    </button>
  )
}
