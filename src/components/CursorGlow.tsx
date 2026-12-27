import { useEffect, useState } from 'react'

export default function CursorGlow() {
  const [position, setPosition] = useState({ x: -100, y: -100 })
  const [enabled, setEnabled] = useState(false)
  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)')
    setEnabled(media.matches)
    if (!media.matches) return
    const move = (event: MouseEvent) => setPosition({ x: event.clientX, y: event.clientY })
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])
  if (!enabled) return null
  return <div className="cursor-glow" style={{ transform: `translate3d(${position.x - 145}px, ${position.y - 145}px, 0)` }} />
}
