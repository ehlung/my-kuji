import type { KujiSettings } from '../domain/kuji'
import { parseSettings } from './validate'

const FILE_TYPE = 'my-kuji-settings'

export const serializeSettings = (settings: KujiSettings) =>
  JSON.stringify({ type: FILE_TYPE, version: 1, settings })

export function deserializeSettings(content: string): KujiSettings | null {
  try {
    const file = JSON.parse(content)
    return file?.type === FILE_TYPE ? parseSettings(file.settings) : null
  } catch {
    return null
  }
}

export function downloadSettings(settings: KujiSettings) {
  const url = URL.createObjectURL(new Blob([serializeSettings(settings)], { type: 'application/json' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'my-kuji-settings.json'
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
