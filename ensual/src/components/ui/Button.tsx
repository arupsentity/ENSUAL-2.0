import type { ReactNode, ButtonHTMLAttributes } from 'react'
import { Link } from '../../lib/router'

type Variant = 'primary' | 'ember' | 'light' | 'outline' | 'outline-light' | 'text'

const cls = (variant: Variant, className: string) => `btn btn-${variant} ${className}`

function Inner({ children, arrow }: { children: ReactNode; arrow: boolean }) {
  return (
    <>
      <span>{children}</span>
      {arrow && (
        <span aria-hidden="true" className="btn-arrow">
          ↗
        </span>
      )}
    </>
  )
}

export function LinkButton({
  to,
  children,
  variant = 'primary',
  arrow = true,
  className = '',
}: {
  to: string
  children: ReactNode
  variant?: Variant
  arrow?: boolean
  className?: string
}) {
  return (
    <Link to={to} className={cls(variant, className)}>
      <Inner arrow={arrow}>{children}</Inner>
    </Link>
  )
}

export function Button({
  children,
  variant = 'primary',
  arrow = false,
  className = '',
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; arrow?: boolean }) {
  return (
    <button className={cls(variant, className)} {...rest}>
      <Inner arrow={arrow}>{children}</Inner>
    </button>
  )
}
