import { describe, expect, it } from 'vitest'
import { applySettings, clampCount, createBoard, drawTicket, gradeOf, type KujiSettings, remainingByPrize, tierOf, undoLastDraw } from './kuji'
import { shuffle } from './random'

const prize = (count: number) => ({ name: '상품', description: '', count, photo: '' })
const settings: KujiSettings = { name: '테스트', prizes: [prize(1), prize(3), prize(6)] }

describe('createBoard', () => {
  it('설정한 장수만큼 티켓을 넣는다', () => {
    const { tickets } = createBoard(settings)
    expect(settings.prizes.map((_, index) => tickets.filter((ticket) => ticket === index).length)).toEqual([1, 3, 6])
  })

  it('A상이 어느 자리에나 고르게 들어간다', () => {
    const places = Array<number>(10).fill(0)
    for (let i = 0; i < 20_000; i++) places[createBoard(settings).tickets.indexOf(0)]!++
    for (const count of places) expect(Math.abs(count - 2000)).toBeLessThan(300)
  })
})

describe('뽑기', () => {
  it('뽑은 티켓을 기록하고 같은 티켓은 두 번 뽑지 않는다', () => {
    const board = drawTicket(drawTicket(createBoard(settings), 4), 4)
    expect(board.drawn).toEqual([4])
  })

  it('없는 티켓은 무시한다', () => {
    expect(drawTicket(createBoard(settings), 99).drawn).toEqual([])
  })

  it('마지막에 뽑은 티켓만 되돌린다', () => {
    expect(undoLastDraw(drawTicket(drawTicket(createBoard(settings), 4), 7)).drawn).toEqual([4])
  })

  it('상마다 남은 장수를 센다', () => {
    const board = { settings, tickets: [0, 1, 1, 1, 2, 2, 2, 2, 2, 2], drawn: [0, 2, 9] }
    expect(remainingByPrize(board)).toEqual([0, 2, 5])
  })
})

describe('applySettings', () => {
  it('이름만 바꾸면 뽑은 기록을 지킨다', () => {
    const board = drawTicket(createBoard(settings), 3)
    const next = applySettings(board, { ...settings, name: '새 이름' })
    expect(next).toEqual({ ...board, settings: { ...settings, name: '새 이름' } })
  })

  it('장수를 바꾸면 새 판을 만든다', () => {
    const next = applySettings(drawTicket(createBoard(settings), 3), { ...settings, prizes: [prize(2), prize(3)] })
    expect(next.tickets).toHaveLength(5)
    expect(next.drawn).toEqual([])
  })
})

it('등급과 연출 단계를 정한다', () => {
  expect([0, 5].map(gradeOf)).toEqual(['A', 'F'])
  expect([0, 2, 3, 9].map(tierOf)).toEqual([0, 2, 3, 3])
})

it('장수는 1에서 100 사이로 맞춘다', () => {
  expect([NaN, -1, 7.9, 500].map(clampCount)).toEqual([1, 1, 7, 100])
})

it('셔플은 원본을 바꾸지 않는다', () => {
  const items = [1, 2, 3]
  expect(shuffle(items, () => 0)).toEqual([2, 3, 1])
  expect(items).toEqual([1, 2, 3])
})
