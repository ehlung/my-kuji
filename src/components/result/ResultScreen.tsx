import { gradeOf, type Prize, tierOf } from '../../domain/kuji'
import { useEscape } from '../../hooks/useEscape'
import { IconButton } from '../common/IconButton'
import { Confetti } from './Confetti'
import { GiftBox } from './GiftBox'

interface Props {
  prize: Prize
  prizeIndex: number
  /** 방금 뽑은 결과면 색종이를 뿌린다. 판에서 다시 열어본 결과면 뿌리지 않는다. */
  celebrate: boolean
  onClose: () => void
}

export function ResultScreen({ prize, prizeIndex, celebrate, onClose }: Props) {
  const tier = tierOf(prizeIndex)
  const grade = gradeOf(prizeIndex)
  useEscape(onClose)

  return (
    <div className={`overlay result tier-${tier}`} role="dialog" aria-modal="true" aria-label="당첨 결과">
      {celebrate && <Confetti tier={tier} />}
      <IconButton icon="close" label="닫기" className="overlay-close" onClick={onClose} />
      <div className="ribbon">
        <div className="grade-badge"><span><b>{grade}</b><small>상</small></span></div>
        축하합니다!
      </div>
      <div className="prize-picture">{prize.photo ? <img src={prize.photo} alt={prize.name} /> : <GiftBox tier={tier} />}</div>
      <h1>{prize.name || `${grade}상`}</h1>
      <p>{prize.description}</p>
      <button type="button" className="button" onClick={onClose} autoFocus>판으로 돌아가기</button>
    </div>
  )
}
