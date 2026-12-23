import { expect, it } from 'vitest'
import { fitGrid } from './gridLayout'

it('가로로 놓은 태블릿에서 48장을 8열로 채운다', () => {
  expect(fitGrid(1080, 640, 48).columns).toBe(8)
})

it('티켓이 너무 작아지면 스크롤할 크기로 키운다', () => {
  const layout = fitGrid(330, 400, 300)
  expect(layout.ticketWidth).toBeGreaterThanOrEqual(70)
  expect(layout.columns * layout.ticketWidth + (layout.columns - 1) * layout.gap).toBeLessThanOrEqual(330)
})
