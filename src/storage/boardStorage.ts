import type { Board } from '../domain/kuji'
import { parseBoard } from './validate'

const BOARD_KEY = 'my-kuji/board/v1'
const MUTED_KEY = 'my-kuji/muted'

export function loadBoard(): Board | null {
  try {
    return parseBoard(JSON.parse(localStorage.getItem(BOARD_KEY) ?? 'null'))
  } catch {
    return null
  }
}

/** 저장 공간이 부족하거나 막혀 있으면 false */
export function saveBoard(board: Board): boolean {
  try {
    localStorage.setItem(BOARD_KEY, JSON.stringify(board))
    return true
  } catch {
    return false
  }
}

export function loadMuted(): boolean {
  try {
    return localStorage.getItem(MUTED_KEY) === '1'
  } catch {
    return false
  }
}

export function saveMuted(muted: boolean) {
  try {
    localStorage.setItem(MUTED_KEY, muted ? '1' : '0')
  } catch {
    // 소리 설정은 저장되지 않아도 쓰는 데 지장이 없다.
  }
}
