import { useRef } from 'react'
import type { MouseEvent, PointerEvent } from 'react'

export default function useSectionSwipe(onSwipe: (direction: -1 | 1) => void, { allowButtons = false }: { allowButtons?: boolean } = {}) {
  const start = useRef<{ x: number; y: number; id: number } | null>(null)
  const suppressClick = useRef(false)
  return {
    onPointerDown(event: PointerEvent<HTMLElement>) {
      start.current = null; suppressClick.current = false
      const target = event.target as HTMLElement
      if (!event.isPrimary || event.pointerType !== 'touch' || target.closest('form, a, input, textarea, select, dialog, summary, [data-no-swipe]') || (!allowButtons && target.closest('button'))) return
      start.current = { x: event.clientX, y: event.clientY, id: event.pointerId }
    },
    onPointerCancel() { start.current = null; suppressClick.current = false },
    onPointerUp(event: PointerEvent<HTMLElement>) {
      const previous = start.current; start.current = null
      if (!previous || previous.id !== event.pointerId) return
      const dx = event.clientX - previous.x, dy = event.clientY - previous.y
      if (Math.abs(dx) >= 70 && Math.abs(dx) > Math.abs(dy) * 1.5) { suppressClick.current = allowButtons; onSwipe(dx < 0 ? 1 : -1) }
    },
    onClickCapture(event: MouseEvent<HTMLElement>) {
      if (suppressClick.current) {
        suppressClick.current = false
        if (event.detail !== 0) { event.preventDefault(); event.stopPropagation() }
      }
    },
  }
}
