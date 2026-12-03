'use client'

import NextLink from 'next/link'
import { usePathname } from 'next/navigation'
import type { AnchorHTMLAttributes, ReactNode } from 'react'

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & { to: string; children?: ReactNode }

/** Internal links use Next.js client navigation; external links open as normal anchors. */
export function Link({ to, children, ...rest }: LinkProps) {
  if (/^(https?:|mailto:|tel:)/.test(to)) {
    const external = to.startsWith('http')
    return (
      <a href={to} {...(external ? { target: '_blank', rel: 'noopener' } : {})} {...rest}>
        {children}
      </a>
    )
  }
  return (
    <NextLink href={to} {...rest}>
      {children}
    </NextLink>
  )
}

export function useLocation() {
  const pathname = usePathname() || '/'
  return { pathname }
}
