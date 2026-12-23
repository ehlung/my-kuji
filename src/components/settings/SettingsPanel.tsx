import { useRef, useState } from 'react'
import { type Board, type KujiSettings, MAX_PRIZES, needsReshuffle, type Prize, remainingByPrize, totalCount } from '../../domain/kuji'
import { useEscape } from '../../hooks/useEscape'
import { toPhotoDataUrl } from '../../lib/image'
import { isMuted, setMuted } from '../../lib/sound'
import { deserializeSettings, downloadSettings } from '../../storage/settingsFile'
import { IconButton } from '../common/IconButton'
import { PrizeRow } from './PrizeRow'

type Action = 'save' | 'reshuffle'
type DraftPrize = Prize & { id: number }

interface Props {
  board: Board
  onSave: (settings: KujiSettings) => void
  onReshuffle: (settings: KujiSettings) => void
  onUndo: () => void
  onClose: () => void
  notify: (message: string) => void
}

const toSettings = (name: string, prizes: DraftPrize[]): KujiSettings => ({
  name: name.trim(),
  prizes: prizes.map(({ id: _id, ...prize }) => ({ ...prize, name: prize.name.trim(), description: prize.description.trim() })),
})

export function SettingsPanel({ board, onSave, onReshuffle, onUndo, onClose, notify }: Props) {
  const nextId = useRef(0)
  const toDraft = (prizes: Prize[]): DraftPrize[] => prizes.map((prize) => ({ ...prize, id: nextId.current++ }))

  const [name, setName] = useState(board.settings.name)
  const [prizes, setPrizes] = useState(() => toDraft(board.settings.prizes))
  const [confirming, setConfirming] = useState<Action | null>(null)
  const [muted, setMutedState] = useState(isMuted)
  useEscape(onClose)

  const settings = toSettings(name, prizes)
  const changed = needsReshuffle(board.settings, settings)
  const remaining = remainingByPrize(board)
  const drawnCount = board.drawn.length

  const edit = (update: (current: DraftPrize[]) => DraftPrize[]) => {
    setPrizes(update)
    setConfirming(null)
  }
  const change = (id: number, values: Partial<Prize>) =>
    edit((current) => current.map((prize) => (prize.id === id ? { ...prize, ...values } : prize)))

  const addPhoto = async (id: number, file: File) => {
    try {
      const photo = await toPhotoDataUrl(file)
      change(id, { photo })
    } catch {
      notify('사진을 읽지 못했어요. JPG나 PNG로 다시 해보세요.')
    }
  }

  const importFile = async (file: File) => {
    const imported = deserializeSettings(await file.text())
    if (!imported) return notify('쿠지 설정 파일이 아니에요.')
    setName(imported.name)
    edit(() => toDraft(imported.prizes))
    notify('설정을 불러왔어요. 확인하고 저장을 눌러주세요.')
  }

  // 뽑은 기록이 지워지는 동작은 한 번 더 눌러야 진행한다.
  const run = (action: Action) => {
    const clearsDraws = drawnCount > 0 && (action === 'reshuffle' || changed)
    if (clearsDraws && confirming !== action) return setConfirming(action)
    if (action === 'reshuffle') onReshuffle(settings)
    else onSave(settings)
  }

  const summary = confirming
    ? `이미 뽑은 ${drawnCount}장이 지워져요. 한 번 더 누르면 진행돼요.`
    : `모두 ${totalCount(settings)}장${changed ? '. 장수가 바뀌어 판을 새로 섞어요.' : ''}`

  return (
    <div className="overlay settings" role="dialog" aria-modal="true" aria-label="쿠지 설정">
      <div className="settings-panel">
        <div className="settings-title">
          <h2>쿠지 설정</h2>
          <IconButton icon="close" label="설정 닫기" onClick={onClose} />
        </div>

        <div className="settings-transfer">
          <p>
            <b>다른 기기로 옮기기</b>
            파일로 내보낸 뒤, 뽑을 기기에서 가져오세요.
          </p>
          <button type="button" className="button" onClick={() => downloadSettings(settings)}>설정 내보내기</button>
          <label className="button file-button">
            설정 가져오기
            <input
              type="file"
              accept=".json,application/json"
              onChange={(event) => {
                const file = event.target.files?.[0]
                event.target.value = ''
                if (file) void importFile(file)
              }}
            />
          </label>
        </div>

        <label className="field">
          티켓에 들어갈 쿠지 이름
          <input value={name} maxLength={12} autoComplete="off" onChange={(event) => setName(event.target.value)} />
        </label>

        <section className="prize-list" aria-label="상품">
          {prizes.map((prize, index) => (
            <PrizeRow
              key={prize.id}
              prize={prize}
              index={index}
              remaining={changed ? null : remaining[index]!}
              removable={prizes.length > 1}
              onChange={(values) => change(prize.id, values)}
              onPhoto={(file) => void addPhoto(prize.id, file)}
              onRemove={() => edit((current) => current.filter(({ id }) => id !== prize.id))}
            />
          ))}
          {prizes.length < MAX_PRIZES && (
            <button type="button" className="button add-prize" onClick={() => edit((current) => [...current, ...toDraft([{ name: '', description: '', count: 1, photo: '' }])])}>+ 상 추가</button>
          )}
        </section>

        <div className="settings-tools">
          {!changed && (
            <button type="button" className="button" onClick={() => run('reshuffle')}>{confirming === 'reshuffle' ? '지우고 새로 섞기' : '새로 섞기'}</button>
          )}
          {drawnCount > 0 && <button type="button" className="button" onClick={onUndo}>마지막 뽑기 취소</button>}
          <button
            type="button"
            className="button"
            onClick={() => {
              setMuted(!muted)
              setMutedState(!muted)
            }}
          >
            {muted ? '소리 켜기' : '소리 끄기'}
          </button>
        </div>

        <div className="settings-actions">
          <span role="status">{summary}</span>
          <button type="button" className="button is-primary" onClick={() => run('save')}>
            {confirming === 'save' ? '지우고 새 판' : changed ? '저장하고 새로 섞기' : '저장'}
          </button>
        </div>
      </div>
    </div>
  )
}
