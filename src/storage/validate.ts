import { type Board, clampCount, type KujiSettings, MAX_PRIZES, totalCount } from '../domain/kuji'

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

const text = (value: unknown, max: number) => (typeof value === 'string' ? value.slice(0, max) : '')

const PHOTO = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/

/** 바깥에서 들어온 값을 검사한다. 쓸 수 없는 값이면 null */
export function parseSettings(value: unknown): KujiSettings | null {
  if (!isRecord(value) || !Array.isArray(value.prizes)) return null
  if (value.prizes.length < 1 || value.prizes.length > MAX_PRIZES || !value.prizes.every(isRecord)) return null
  return {
    name: text(value.name, 12),
    prizes: value.prizes.map((prize) => ({
      name: text(prize.name, 30),
      description: text(prize.description, 40),
      count: clampCount(Number(prize.count)),
      photo: typeof prize.photo === 'string' && PHOTO.test(prize.photo) ? prize.photo : '',
    })),
  }
}

export function parseBoard(value: unknown): Board | null {
  if (!isRecord(value) || !Array.isArray(value.tickets) || !Array.isArray(value.drawn)) return null
  const settings = parseSettings(value.settings)
  if (!settings || value.tickets.length !== totalCount(settings)) return null

  const left = settings.prizes.map((prize) => prize.count)
  for (const prize of value.tickets) {
    if (!Number.isInteger(prize) || left[prize] === undefined || left[prize]-- === 0) return null
  }
  const { tickets, drawn } = value
  const drawnOk = drawn.every((ticket) => Number.isInteger(ticket) && ticket >= 0 && ticket < tickets.length)
  if (!drawnOk || new Set(drawn).size !== drawn.length) return null
  return { settings, tickets, drawn }
}
