export const TICKET_RATIO = 344 / 208
const MIN_WIDTH = 62
const SCROLL_WIDTH = 70
const MAX_WIDTH = 240
/** 마지막 줄이 비는 배치는 티켓이 이만큼 더 커질 때만 고른다. */
const UNEVEN_PENALTY = 0.88

export interface GridLayout {
  columns: number
  ticketWidth: number
  gap: number
}

/** 스크롤 없이 티켓이 가장 크게 보이는 열 수를 찾는다. 너무 작아지면 스크롤을 허용한다. */
export function fitGrid(width: number, height: number, count: number): GridLayout {
  const gap = width < 600 ? 6 : 9
  let best = { columns: 1, ticketWidth: 0, score: 0 }
  for (let columns = 1; columns <= count; columns++) {
    const rows = Math.ceil(count / columns)
    const byWidth = (width - gap * (columns - 1)) / columns
    const byHeight = ((height - gap * (rows - 1)) / rows) * TICKET_RATIO
    const ticketWidth = Math.min(byWidth, byHeight)
    const score = count % columns ? ticketWidth * UNEVEN_PENALTY : ticketWidth
    if (score > best.score) best = { columns, ticketWidth, score }
  }
  if (best.ticketWidth < MIN_WIDTH) {
    const columns = Math.max(1, Math.floor((width + gap) / (SCROLL_WIDTH + gap)))
    best = { columns, ticketWidth: (width - gap * (columns - 1)) / columns, score: 0 }
  }
  return { columns: best.columns, ticketWidth: Math.floor(Math.min(best.ticketWidth, MAX_WIDTH)), gap }
}
