import { useCallback, useEffect, useRef, useState } from 'react'
import { gradeOf, tierOf } from '../../domain/kuji'
import { useEscape } from '../../hooks/useEscape'
import { usePeel } from '../../hooks/usePeel'
import { sound } from '../../lib/sound'
import { IconButton } from '../common/IconButton'
import { PeelTicket } from './PeelTicket'

/** 뜯은 뒤 결과 화면으로 넘어가기까지 빛나는 시간 */
const GLOW_MS = { top: 1700, normal: 1000 }

interface Props {
  kujiName: string
  prizeIndex: number
  onDrawn: () => void
  onDone: () => void
  onCancel: () => void
}

export function PeelScreen({ kujiName, prizeIndex, onDrawn, onDone, onCancel }: Props) {
  const tier = tierOf(prizeIndex)
  const [opened, setOpened] = useState(false)
  const done = useRef(onDone)
  done.current = onDone

  const { x, phase, finish, handlers } = usePeel(() => {
    onDrawn()
    sound.open(tier)
    setOpened(true)
  })

  useEffect(() => {
    if (!opened) return
    const timer = setTimeout(() => done.current(), tier === 0 ? GLOW_MS.top : GLOW_MS.normal)
    return () => clearTimeout(timer)
  }, [opened, tier])

  const cancel = useCallback(() => {
    if (phase === 'peeling') onCancel()
  }, [phase, onCancel])
  useEscape(cancel)

  return (
    <div className={`overlay peel tier-${tier} ${opened ? 'is-opened' : ''}`} role="dialog" aria-modal="true" aria-label="쿠폰 열기">
      <IconButton icon="close" label="다른 티켓 고르기" className="overlay-close" onClick={cancel} />
      <p className="peel-guide"><b>쿠폰을 오픈합니다.</b>화살표 부분을 오른쪽으로 밀어주세요.</p>
      <div className="peel-card" {...handlers}>
        <div className="peel-glow" />
        <PeelTicket x={x} grade={gradeOf(prizeIndex)} tier={tier} kujiName={kujiName} />
        <div className="peel-ring"><i /></div>
      </div>
      <button type="button" className="text-button" style={{ visibility: phase === 'peeling' ? 'visible' : 'hidden' }} onClick={finish} autoFocus>
        한 번에 열기
      </button>
    </div>
  )
}
