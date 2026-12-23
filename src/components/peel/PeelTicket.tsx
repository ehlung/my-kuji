import type { Tier } from '../../domain/kuji'
import { TICKET_WIDTH } from '../../hooks/usePeel'
import { CUT_PATH } from '../common/TicketArt'

const SPARKLES = [[112, 86, 1.1], [238, 92, 0.8], [256, 142, 1.2], [96, 146, 0.7], [206, 72, 0.6]] as const

interface Props {
  x: number
  grade: string
  tier: Tier
  kujiName: string
}

/** 왼쪽부터 x까지 뜯긴 티켓. 뜯긴 자리에는 속지가, 경계에는 말린 종이가 보인다. */
export function PeelTicket({ x, grade, tier, kujiName }: Props) {
  const flapVisible = x > 0 && x < TICKET_WIDTH - 16
  return (
    <svg className="peel-ticket" viewBox="0 0 344 208" role="img" aria-label="쿠지 티켓">
      <defs>
        <clipPath id="peel-revealed"><rect width={x} height="208" /></clipPath>
        <clipPath id="peel-remaining"><rect x={x} width={TICKET_WIDTH} height="208" /></clipPath>
      </defs>

      <use href="#ticket-front" />
      <rect className="on-open" width="344" height="208" rx="12" fill={tier === 0 ? '#96502a' : '#c65a2a'} />
      {x < 4 && <path className="peel-arrow" d="M10 104h15m-6-6 6 6-6 6" />}
      <g clipPath="url(#peel-remaining)">
        <use href="#ticket-mark" x="154" y="36" width="50" height="50" />
        <text x="179" y="112" textAnchor="middle" fill="#fff" fontWeight="900" fontSize="21">{kujiName}</text>
        <use href="#ticket-barcode" x="135" y="124" width="88" height="28" />
      </g>

      <g clipPath="url(#peel-revealed)">
        <g clipPath="url(#ticket-cut)">
          <rect width="344" height="208" fill="#2a2933" />
          <rect y="164" width="344" height="44" fill="#55535f" />
          {tier < 3 && <rect className="on-open" y="16" width="344" height="180" fill={`url(#ticket-light-${tier})`} />}
          <rect y="16" width="344" height="19" fill="#2145d6" />
          <rect y="35" width="344" height="19" fill="#fff" />
          <text className="peel-grade" x="172" y="130" textAnchor="middle" fontWeight="900" fontSize="58">
            {grade}
            <tspan fontSize="24" fontWeight="700" dx="3">상</tspan>
          </text>
          {tier < 2 && (
            <g className="on-open">
              {SPARKLES.map(([sx, sy, scale]) => (
                <path key={`${sx}-${sy}`} transform={`translate(${sx} ${sy}) scale(${scale})`} d="M0-10 2-2 10 0 2 2 0 10-2 2-10 0-2-2Z" fill="#fff" />
              ))}
            </g>
          )}
        </g>
        <path d={CUT_PATH} fill="none" stroke="#fff" strokeWidth="3" />
      </g>

      {flapVisible && (
        <g clipPath="url(#ticket-cut)">
          <rect x={x - 10} width="16" height="208" fill="#0006" />
          <rect x={x} width={Math.min(30, x * 0.6)} height="208" fill="url(#ticket-flap)" />
        </g>
      )}
    </svg>
  )
}
