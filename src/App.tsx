import { useCallback, useState } from 'react'
import { BoardScreen } from './components/board/BoardScreen'
import { TicketDefs } from './components/common/TicketArt'
import { PeelScreen } from './components/peel/PeelScreen'
import { ResultScreen } from './components/result/ResultScreen'
import { SettingsPanel } from './components/settings/SettingsPanel'
import { gradeOf, isDrawn, needsReshuffle, tierOf } from './domain/kuji'
import { useBoard } from './hooks/useBoard'
import { useToast } from './hooks/useToast'
import { sound } from './lib/sound'

type Screen =
  | { name: 'board' }
  | { name: 'peel'; ticket: number }
  | { name: 'result'; ticket: number; celebrate: boolean }
  | { name: 'settings' }

export function App() {
  const toast = useToast()
  const { show } = toast
  const onSaveFailed = useCallback(() => show('기기 저장 공간이 부족해 저장하지 못했어요. 사진을 줄여주세요.'), [show])
  const { board, draw, undo, updateSettings, reshuffle } = useBoard(onSaveFailed)
  const [screen, setScreen] = useState<Screen>({ name: 'board' })
  const backToBoard = useCallback(() => setScreen({ name: 'board' }), [])

  const select = useCallback(
    (ticket: number) => {
      if (isDrawn(board, ticket)) return setScreen({ name: 'result', ticket, celebrate: false })
      sound.pick()
      setScreen({ name: 'peel', ticket })
    },
    [board],
  )

  const showResult = (ticket: number) => {
    if (tierOf(board.tickets[ticket]!) === 0) sound.topPrize()
    setScreen({ name: 'result', ticket, celebrate: true })
  }

  const undoDraw = () => {
    const last = board.drawn.at(-1)
    if (last === undefined) return
    undo()
    show(`${gradeOf(board.tickets[last]!)}상 티켓을 판에 되돌렸어요.`)
  }

  const prizeIndex = 'ticket' in screen ? board.tickets[screen.ticket]! : 0

  return (
    <>
      <TicketDefs />
      <BoardScreen board={board} dimmed={screen.name !== 'board'} onSelect={select} onOpenSettings={() => setScreen({ name: 'settings' })} />

      {screen.name === 'peel' && (
        <PeelScreen
          kujiName={board.settings.name}
          prizeIndex={prizeIndex}
          onDrawn={() => draw(screen.ticket)}
          onDone={() => showResult(screen.ticket)}
          onCancel={backToBoard}
        />
      )}
      {screen.name === 'result' && (
        <ResultScreen prize={board.settings.prizes[prizeIndex]!} prizeIndex={prizeIndex} celebrate={screen.celebrate} onClose={backToBoard} />
      )}
      {screen.name === 'settings' && (
        <SettingsPanel
          board={board}
          onSave={(settings) => {
            show(needsReshuffle(board.settings, settings) ? '저장하고 새 판을 섞었어요.' : '저장했어요.')
            updateSettings(settings)
            backToBoard()
          }}
          onReshuffle={(settings) => {
            show('새 판을 섞었어요.')
            reshuffle(settings)
            backToBoard()
          }}
          onUndo={undoDraw}
          onClose={backToBoard}
          notify={show}
        />
      )}
      {toast.message && <div className="toast" role="status">{toast.message}</div>}
    </>
  )
}
