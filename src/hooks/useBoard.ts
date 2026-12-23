import { useCallback, useEffect, useState } from 'react'
import { defaultSettings } from '../config/defaultSettings'
import { applySettings, type Board, createBoard, drawTicket, type KujiSettings, undoLastDraw } from '../domain/kuji'
import { loadBoard, saveBoard } from '../storage/boardStorage'

/** 판의 상태를 갖고 있다가 바뀔 때마다 이 기기에 저장한다. */
export function useBoard(onSaveFailed: () => void) {
  const [board, setBoard] = useState<Board>(() => loadBoard() ?? createBoard(defaultSettings))

  useEffect(() => {
    if (!saveBoard(board)) onSaveFailed()
  }, [board, onSaveFailed])

  return {
    board,
    draw: useCallback((ticket: number) => setBoard((current) => drawTicket(current, ticket)), []),
    undo: useCallback(() => setBoard(undoLastDraw), []),
    updateSettings: useCallback((settings: KujiSettings) => setBoard((current) => applySettings(current, settings)), []),
    reshuffle: useCallback((settings: KujiSettings) => setBoard(createBoard(settings)), []),
  }
}
