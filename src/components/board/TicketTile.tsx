import { memo } from 'react'
import { gradeOf, tierOf } from '../../domain/kuji'
import { CUT_PATH } from '../common/TicketArt'

const GRADE_COLORS = ['#ffd22e', '#fff', '#ff9d4a', '#f1effa'] as const

interface Props {
  index: number
  prizeIndex: number
  drawn: boolean
  onSelect: (index: number) => void
}

export const TicketTile = memo(function TicketTile({ index, prizeIndex, drawn, onSelect }: Props) {
  const label = drawn ? `${index + 1}번 티켓, ${gradeOf(prizeIndex)}상` : `${index + 1}번 티켓 뽑기`
  return (
    <button type="button" className={`ticket ${drawn ? 'is-drawn' : ''}`} aria-label={label} onClick={() => onSelect(index)}>
      <svg viewBox="0 0 344 208" aria-hidden="true">{drawn ? <OpenedFace prizeIndex={prizeIndex} /> : <ClosedFace />}</svg>
    </button>
  )
})

function ClosedFace() {
  return (
    <>
      <use href="#ticket-front" />
      <use href="#ticket-mark" x="146" y="42" width="66" height="66" />
      <use href="#ticket-barcode" x="134" y="118" width="90" height="34" />
    </>
  )
}

function OpenedFace({ prizeIndex }: { prizeIndex: number }) {
  return (
    <>
      <rect width="344" height="208" rx="12" fill="#a34a22" />
      <g clipPath="url(#ticket-cut)">
        <rect width="344" height="208" fill="#24232d" />
        <rect y="16" width="344" height="16" fill="#26388f" />
        <rect y="32" width="344" height="24" fill="#f3f1f6" />
        <rect y="168" width="344" height="40" fill="#4b4a58" />
      </g>
      <path d={CUT_PATH} fill="none" stroke="#d9cfd2" strokeWidth="2" />
      <text x="172" y="134" textAnchor="middle" fill={GRADE_COLORS[tierOf(prizeIndex)]} fontWeight="900" fontSize="66">
        {gradeOf(prizeIndex)}
        <tspan fontSize="30" fontWeight="700" dx="3">상</tspan>
      </text>
    </>
  )
}
