import { useState } from 'react'
import { clampCount, gradeOf, MAX_COUNT, type Prize } from '../../domain/kuji'
import { IconButton } from '../common/IconButton'

interface Props {
  prize: Prize
  index: number
  remaining: number | null
  removable: boolean
  onChange: (change: Partial<Prize>) => void
  onPhoto: (file: File) => void
  onRemove: () => void
}

export function PrizeRow({ prize, index, remaining, removable, onChange, onPhoto, onRemove }: Props) {
  const grade = gradeOf(index)
  // 지우고 다시 쓰는 동안에는 빈 칸을 허용한다.
  const [countText, setCountText] = useState<string | null>(null)

  return (
    <div className="prize-row">
      <b className={`prize-grade grade-${index}`}>{grade}<small>상</small></b>
      <label className="photo-input">
        {prize.photo ? <img src={prize.photo} alt="" /> : <span>사진<br />넣기</span>}
        <input
          type="file"
          accept="image/*"
          aria-label={`${grade}상 사진`}
          onChange={(event) => {
            const file = event.target.files?.[0]
            event.target.value = ''
            if (file) onPhoto(file)
          }}
        />
      </label>
      <div className="prize-texts">
        <input value={prize.name} maxLength={30} placeholder="상품 이름" aria-label={`${grade}상 상품 이름`} onChange={(event) => onChange({ name: event.target.value })} />
        <input value={prize.description} maxLength={40} placeholder="한 줄 설명" aria-label={`${grade}상 설명`} onChange={(event) => onChange({ description: event.target.value })} />
      </div>
      <div className="prize-count">
        <input
          type="number"
          inputMode="numeric"
          min={1}
          max={MAX_COUNT}
          aria-label={`${grade}상 장수`}
          value={countText ?? prize.count}
          onChange={(event) => {
            setCountText(event.target.value)
            onChange({ count: clampCount(parseInt(event.target.value, 10)) })
          }}
          onBlur={() => setCountText(null)}
        />
        <span>장</span>
        {remaining !== null && <small>{remaining}장 남음</small>}
      </div>
      {removable && <IconButton icon="trash" label={`${grade}상 삭제`} className="prize-remove" onClick={onRemove} />}
    </div>
  )
}
