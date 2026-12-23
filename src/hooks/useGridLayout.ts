import { useLayoutEffect, useRef, useState } from 'react'
import { fitGrid, type GridLayout } from '../components/board/gridLayout'

const PADDING = 8

export function useGridLayout(count: number) {
  const ref = useRef<HTMLDivElement>(null)
  const [layout, setLayout] = useState<GridLayout>({ columns: 1, ticketWidth: 0, gap: 6 })

  useLayoutEffect(() => {
    const element = ref.current
    if (!element) return
    const update = () =>
      setLayout(fitGrid(element.clientWidth - PADDING, element.clientHeight - PADDING, count))
    update()
    const observer = new ResizeObserver(update)
    observer.observe(element)
    return () => observer.disconnect()
  }, [count])

  return { ref, layout }
}
