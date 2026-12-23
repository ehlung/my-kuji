import { type RandomInt, shuffle } from './random'

export interface Prize {
  name: string
  description: string
  count: number
  /** data: URL. 사진이 없으면 빈 문자열 */
  photo: string
}

export interface KujiSettings {
  name: string
  prizes: Prize[]
}

export interface Board {
  settings: KujiSettings
  /** 티켓 위치마다 들어 있는 상품 번호. 판을 섞을 때 정해지고 뽑는 동안 바뀌지 않는다. */
  tickets: number[]
  /** 뽑은 티켓 위치를 뽑은 순서대로 담는다. */
  drawn: number[]
}

export const MAX_PRIZES = 10
export const MAX_COUNT = 100

export const gradeOf = (prizeIndex: number) => String.fromCharCode(65 + prizeIndex)

/** 연출 단계. A상 0(금색), B상 1(은색), C상 2(주황), 나머지 3 */
export type Tier = 0 | 1 | 2 | 3
export const tierOf = (prizeIndex: number) => Math.min(prizeIndex, 3) as Tier

export const clampCount = (value: number) =>
  Number.isFinite(value) ? Math.min(MAX_COUNT, Math.max(1, Math.trunc(value))) : 1

export const totalCount = (settings: KujiSettings) =>
  settings.prizes.reduce((sum, prize) => sum + prize.count, 0)

export function createBoard(settings: KujiSettings, randomInt?: RandomInt): Board {
  const tickets = settings.prizes.flatMap((prize, index) => Array<number>(prize.count).fill(index))
  return { settings, tickets: shuffle(tickets, randomInt), drawn: [] }
}

export const isDrawn = (board: Board, ticket: number) => board.drawn.includes(ticket)

export function drawTicket(board: Board, ticket: number): Board {
  if (board.tickets[ticket] === undefined || isDrawn(board, ticket)) return board
  return { ...board, drawn: [...board.drawn, ticket] }
}

export const undoLastDraw = (board: Board): Board => ({ ...board, drawn: board.drawn.slice(0, -1) })

export function remainingByPrize(board: Board): number[] {
  const remaining = board.settings.prizes.map((prize) => prize.count)
  for (const ticket of board.drawn) remaining[board.tickets[ticket]!]!--
  return remaining
}

/** 상의 개수나 장수가 바뀌면 티켓 구성이 달라지므로 판을 새로 섞어야 한다. */
export const needsReshuffle = (before: KujiSettings, after: KujiSettings) =>
  before.prizes.map((prize) => prize.count).join() !== after.prizes.map((prize) => prize.count).join()

export const applySettings = (board: Board, settings: KujiSettings): Board =>
  needsReshuffle(board.settings, settings) ? createBoard(settings) : { ...board, settings }
