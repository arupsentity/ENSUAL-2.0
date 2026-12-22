'use client'

import { useEffect, useRef, useState } from 'react'
import { useMotionPaused, useReduced } from './motionState'

/**
 * Muted looping film. The poster shows first, the file loads only when the film is
 * near the viewport, and it plays only while visible. With reduced motion or
 * data saver on, the poster stays.
 */
export function LoopVideo({ name, small, className = '', label, eager = false }: { name: string; small?: string; className?: string; label?: string; eager?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [src, setSrc] = useState<string>()
  const [visible, setVisible] = useState(false)
  const paused = useMotionPaused()
  const reduced = useReduced()

  useEffect(() => {
    const v = ref.current
    if (!v || reduced) return
    if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return
    const io = new IntersectionObserver(
      ([e]) => {
        setVisible(e.isIntersecting)
        if (e.isIntersecting) setSrc((s) => s ?? `/media/${small && window.innerWidth < 768 ? small : name}.mp4`)
      },
      { rootMargin: '120px' },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [name, small, reduced])

  useEffect(() => {
    const v = ref.current
    if (!v || !src) return
    if (visible && !paused && !reduced) v.play().catch(() => {})
    else v.pause()
  }, [src, visible, paused, reduced])

  return (
    <video
      ref={ref}
      className={className}
      src={src}
      poster={`/media/${name}.webp`}
      muted
      loop
      playsInline
      preload={eager ? 'auto' : 'none'}
      disablePictureInPicture
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    />
  )
}
