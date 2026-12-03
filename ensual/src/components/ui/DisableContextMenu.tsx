'use client'

import { useEffect } from 'react'

/** Discourages casual right-click saving; this is not a security boundary. */
export function DisableContextMenu() {
  useEffect(() => {
    const preventContextMenu = (event: MouseEvent) => event.preventDefault()
    document.addEventListener('contextmenu', preventContextMenu)
    return () => document.removeEventListener('contextmenu', preventContextMenu)
  }, [])

  return null
}
