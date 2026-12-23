import { describe, expect, it } from 'vitest'
import { defaultSettings } from '../config/defaultSettings'
import { createBoard, drawTicket } from '../domain/kuji'
import { deserializeSettings, serializeSettings } from './settingsFile'
import { parseBoard, parseSettings } from './validate'

describe('설정 파일', () => {
  it('내보낸 설정을 사진까지 그대로 가져온다', () => {
    const settings = structuredClone(defaultSettings)
    settings.prizes[0]!.photo = 'data:image/jpeg;base64,AAAA'
    expect(deserializeSettings(serializeSettings(settings))).toEqual(settings)
  })

  it('다른 파일은 거절한다', () => {
    for (const content of ['', 'null', '{"a":1}', '{"type":"my-kuji-settings","settings":{"prizes":[]}}']) {
      expect(deserializeSettings(content)).toBeNull()
    }
  })

  it('data: 사진이 아닌 주소는 버린다', () => {
    const parsed = parseSettings({ name: '', prizes: [{ name: 'A', count: 1, photo: 'https://example.com/a.png' }] })
    expect(parsed?.prizes[0]?.photo).toBe('')
  })
})

describe('저장된 판', () => {
  const board = drawTicket(createBoard(defaultSettings), 5)

  it('정상 데이터를 되살린다', () => {
    expect(parseBoard(JSON.parse(JSON.stringify(board)))).toEqual(board)
  })

  it('장수가 맞지 않거나 기록이 겹치면 버린다', () => {
    expect(parseBoard({ ...board, tickets: board.tickets.slice(1) })).toBeNull()
    expect(parseBoard({ ...board, tickets: board.tickets.map(() => 0) })).toBeNull()
    expect(parseBoard({ ...board, drawn: [5, 5] })).toBeNull()
  })
})
