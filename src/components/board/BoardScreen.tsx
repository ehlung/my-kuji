import type { Board } from '../../domain/kuji'
import { useGridLayout } from '../../hooks/useGridLayout'
import { IconButton } from '../common/IconButton'
import { TicketTile } from './TicketTile'

interface Props {
  board: Board
  dimmed: boolean
  onSelect: (ticket: number) => void
  onOpenSettings: () => void
}

const toggleFullscreen = () => {
  const change = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()
  change.catch(() => undefined)
}

export function BoardScreen({ board, dimmed, onSelect, onOpenSettings }: Props) {
  const total = board.tickets.length
  const left = total - board.drawn.length
  const { ref, layout } = useGridLayout(total)

  return (
    <main className="stage" inert={dimmed}>
      <section className={`board ${dimmed ? 'is-dimmed' : ''}`} aria-label="쿠지 판">
        <header className="board-header">
          <span className="ticket-count" aria-live="polite">{left ? `남은 티켓 ${left} / ${total}` : '모두 뽑았어요'}</span>
          {document.fullscreenEnabled && <IconButton icon="fullscreen" label="전체 화면" onClick={toggleFullscreen} />}
          <IconButton icon="settings" label="설정" onClick={onOpenSettings} />
        </header>
        <div ref={ref} className="ticket-grid" style={{ gap: layout.gap, gridTemplateColumns: `repeat(${layout.columns}, ${layout.ticketWidth}px)` }}>
          {board.tickets.map((prizeIndex, index) => (
            <TicketTile key={index} index={index} prizeIndex={prizeIndex} drawn={board.drawn.includes(index)} onSelect={onSelect} />
          ))}
        </div>
      </section>
    </main>
  )
}
