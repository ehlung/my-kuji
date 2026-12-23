import { type PointerEvent, useCallback, useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../lib/motion'
import { sound } from '../lib/sound'

export const TICKET_WIDTH = 344
/** 이만큼 밀면 나머지는 저절로 뜯긴다. */
const AUTO_FINISH_AT = TICKET_WIDTH * 0.79

/** 티켓을 오른쪽으로 미는 동작. x는 뜯긴 폭이고 되돌아가지 않는다. */
export function usePeel(onOpened: () => void) {
  const [x, setX] = useState(0)
  const [phase, setPhase] = useState<'peeling' | 'finishing' | 'opened'>('peeling')
  const position = useRef(0)
  const finishing = useRef(false)
  const grab = useRef<{ clientX: number; from: number } | null>(null)
  const frame = useRef(0)
  const opened = useRef(onOpened)
  opened.current = onOpened

  const move = useCallback((next: number) => {
    position.current = Math.min(next, TICKET_WIDTH)
    setX(position.current)
  }, [])

  const finish = useCallback(() => {
    if (finishing.current) return
    finishing.current = true
    setPhase('finishing')
    const from = position.current
    const startedAt = performance.now()
    const duration = prefersReducedMotion() ? 1 : Math.max(120, (TICKET_WIDTH - from) * 2)
    const step = (now: number) => {
      const progress = Math.min(1, Math.max(0, (now - startedAt) / duration))
      move(from + (TICKET_WIDTH - from) * progress)
      if (progress < 1) {
        frame.current = requestAnimationFrame(step)
        return
      }
      setPhase('opened')
      opened.current()
    }
    frame.current = requestAnimationFrame(step)
  }, [move])

  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  const release = () => {
    grab.current = null
  }

  return {
    x,
    phase,
    finish,
    handlers: {
      onPointerDown: (event: PointerEvent<HTMLElement>) => {
        if (finishing.current) return
        event.currentTarget.setPointerCapture(event.pointerId)
        grab.current = { clientX: event.clientX, from: position.current }
      },
      onPointerMove: (event: PointerEvent<HTMLElement>) => {
        if (!grab.current || finishing.current) return
        const moved = ((event.clientX - grab.current.clientX) / event.currentTarget.clientWidth) * TICKET_WIDTH
        const next = grab.current.from + moved
        if (next <= position.current) return
        move(next)
        if (Math.random() < 0.3) sound.peel()
        if (position.current > AUTO_FINISH_AT) finish()
      },
      onPointerUp: release,
      onPointerCancel: release,
    },
  }
}
