import { useEffect, useRef } from 'react'
import type { Tier } from '../../domain/kuji'
import { prefersReducedMotion } from '../../lib/motion'

const COLORS = [
  ['#ffd22e', '#fff2a8', '#ff9f1a', '#fff'],
  ['#fff', '#cfdcff', '#9fb4ff'],
  ['#ff9440', '#ffd0a6', '#fff'],
  ['#c9cae6', '#fff'],
] as const
const AMOUNT = [190, 80, 50, 22] as const
const FRAMES = 260

export function Confetti({ tier }: { tier: Tier }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context || prefersReducedMotion()) return

    const ratio = Math.min(2, window.devicePixelRatio || 1)
    const width = (canvas.width = window.innerWidth * ratio)
    const height = (canvas.height = window.innerHeight * ratio)
    const colors = COLORS[tier]
    const pieces = Array.from({ length: AMOUNT[tier] }, (_, i) => ({
      x: width / 2 + (Math.random() - 0.5) * width * 0.3,
      y: height * 0.42,
      vx: (Math.random() - 0.5) * width * 0.022,
      vy: -Math.random() * height * 0.021 - height * 0.004,
      size: (4 + Math.random() * 7) * ratio,
      angle: Math.random() * 6,
      spin: (Math.random() - 0.5) * 0.3,
      color: colors[i % colors.length]!,
    }))

    let count = 0
    let frame = 0
    const tick = () => {
      context.clearRect(0, 0, width, height)
      if (++count > FRAMES) return
      for (const piece of pieces) {
        piece.vy += height * 0.00042
        piece.vx *= 0.985
        piece.x += piece.vx
        piece.y += piece.vy
        piece.angle += piece.spin
        context.save()
        context.translate(piece.x, piece.y)
        context.rotate(piece.angle)
        context.fillStyle = piece.color
        context.fillRect(-piece.size / 2, -piece.size / 4, piece.size, (piece.size / 2) * Math.abs(Math.cos(piece.angle * 2)) + 1)
        context.restore()
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [tier])

  return <canvas ref={ref} className="confetti" aria-hidden="true" />
}
