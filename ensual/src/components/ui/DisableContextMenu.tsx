'use client'

import { useEffect } from 'react'

/**
 * Discourages casual context-menu use. This is a deterrent only, not a security boundary.
 */
export function DisableContextMenu() {
  useEffect(() => {
    const preventContextMenu = (event: Event) => {
      event.preventDefault()
      event.stopPropagation()
    }

    const preventContextMenuShortcut = (event: KeyboardEvent) => {
      if (event.key === 'ContextMenu' || (event.shiftKey && event.key === 'F10')) {
        event.preventDefault()
        event.stopPropagation()
      }
    }

    // Capture phase ensures this still runs if a nested component stops bubbling.
    document.addEventListener('contextmenu', preventContextMenu, true)
    window.addEventListener('contextmenu', preventContextMenu, true)
    document.addEventListener('keydown', preventContextMenuShortcut, true)

    return () => {
      document.removeEventListener('contextmenu', preventContextMenu, true)
      window.removeEventListener('contextmenu', preventContextMenu, true)
      document.removeEventListener('keydown', preventContextMenuShortcut, true)
    }
  }, [])

  return null
}
