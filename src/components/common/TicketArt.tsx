/** 티켓에서 뜯기는 부분의 모양. 왼쪽에 손잡이가 튀어나와 있다. */
export const CUT_PATH = 'M70 16H288L326 58V150L288 192H70L38 142H17V66H38Z'

/** 여러 티켓이 함께 쓰는 그림과 색. 화면에 한 번만 넣는다. */
export function TicketDefs() {
  return (
    <svg className="ticket-defs" aria-hidden="true">
      <defs>
        <linearGradient id="ticket-orange" x1="0" y1="0" x2="1" y2=".35">
          <stop offset="0" stopColor="#ff9a4d" />
          <stop offset=".45" stopColor="#ff5f12" />
          <stop offset="1" stopColor="#f03200" />
        </linearGradient>
        <linearGradient id="ticket-flap">
          <stop offset="0" stopColor="#cfc6c6" />
          <stop offset=".3" stopColor="#fff" />
          <stop offset=".75" stopColor="#ffe3da" />
          <stop offset="1" stopColor="#ffb79c" stopOpacity=".2" />
        </linearGradient>
        <radialGradient id="ticket-light-0">
          <stop offset="0" stopColor="#fffbd0" />
          <stop offset=".45" stopColor="#ffe92e" />
          <stop offset="1" stopColor="#ffc400" />
        </radialGradient>
        <radialGradient id="ticket-light-1">
          <stop offset="0" stopColor="#fff" stopOpacity=".75" />
          <stop offset="1" stopColor="#cfdcff" stopOpacity=".12" />
        </radialGradient>
        <radialGradient id="ticket-light-2">
          <stop offset="0" stopColor="#ff9d4a" stopOpacity=".85" />
          <stop offset="1" stopColor="#ff9d4a" stopOpacity="0" />
        </radialGradient>
        <clipPath id="ticket-cut">
          <path d={CUT_PATH} />
        </clipPath>
        <symbol id="ticket-mark" viewBox="0 0 60 60">
          <path d="M30 2 58 30 30 58 2 30Z" fill="#fff" />
          <path d="M30 6 47 23H13ZM13 37H47L30 54Z" fill="#17151f" />
          <path d="M7 25.500H53L57.500 30 53 34.500H7L2.500 30Z" fill="#fff" />
          <path d="m30 21 2.700 5.900 6.300.7-4.700 4.300 1.300 6.300L30 35l-5.600 3.200 1.300-6.300-4.700-4.300 6.300-.7Z" fill="#ff4a0a" />
        </symbol>
        <symbol id="ticket-barcode" viewBox="0 0 100 32">
          <rect width="100" height="32" rx="2" fill="#fff" />
          <path d="M8 5v22M12 5v22M18 5v22M29 5v22M33 5v22M44 5v22M51 5v22M55 5v22M66 5v22M75 5v22M79 5v22M91 5v22" stroke="#17151f" strokeWidth="2" />
          <path d="M23.500 5v22M38.500 5v22M60.500 5v22M70.500 5v22M85.500 5v22" stroke="#17151f" strokeWidth="4" />
        </symbol>
        <symbol id="ticket-front" viewBox="0 0 344 208">
          <rect width="344" height="208" rx="12" fill="url(#ticket-orange)" />
          <path d="M70 16H288L326 58V150L288 192H70L38 142M38 66 70 16" fill="none" stroke="#ffd9c2" strokeWidth="2" strokeDasharray="6 5" />
          <path d="M0 66a38 38 0 0 1 0 76Z" fill="#fff" />
        </symbol>
      </defs>
    </svg>
  )
}
