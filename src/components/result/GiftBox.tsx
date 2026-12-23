import type { Tier } from '../../domain/kuji'

const COLORS = [
  ['#ffcf2e', '#e29a00', '#e8420a'],
  ['#eef2ff', '#b7c2de', '#2145d6'],
  ['#ff8a3a', '#d95a10', '#fff'],
  ['#8d86d6', '#645cae', '#ffb07a'],
] as const

/** 사진을 넣지 않은 상에 보여주는 선물 상자 */
export function GiftBox({ tier }: { tier: Tier }) {
  const [light, shade, ribbon] = COLORS[tier]
  return (
    <svg viewBox="0 0 200 190" role="img" aria-label="선물 상자">
      <path d="M28 86H172V176a8 8 0 0 1-8 8H36a8 8 0 0 1-8-8Z" fill={light} />
      <path d="M112 86h60v90a8 8 0 0 1-8 8h-52Z" fill={shade} />
      <rect x="18" y="58" width="164" height="34" rx="6" fill={light} />
      <path d="M18 84h164v2a6 6 0 0 1-6 6H24a6 6 0 0 1-6-6Z" fill={shade} />
      <path d="M86 58h28v126H86Z" fill={ribbon} />
      <path d="M100 56C70 60 40 46 50 24s42 2 50 32c8-30 40-54 50-32s-20 36-50 32Z" fill="none" stroke={ribbon} strokeWidth="13" strokeLinejoin="round" />
    </svg>
  )
}
