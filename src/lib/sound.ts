import { loadMuted, saveMuted } from '../storage/boardStorage'
import type { Tier } from '../domain/kuji'

let context: AudioContext | null = null
let muted = loadMuted()

export const isMuted = () => muted

export function setMuted(value: boolean) {
  muted = value
  saveMuted(value)
}

function play(frequencies: number[], step: number, type: OscillatorType = 'triangle', volume = 0.07) {
  if (muted) return
  try {
    context ??= new AudioContext()
    void context.resume()
    frequencies.forEach((frequency, i) => {
      const start = context!.currentTime + i * step
      const oscillator = context!.createOscillator()
      const gain = context!.createGain()
      oscillator.type = type
      oscillator.frequency.value = frequency
      gain.gain.setValueAtTime(volume, start)
      gain.gain.exponentialRampToValueAtTime(0.0001, start + step * 2.4)
      oscillator.connect(gain).connect(context!.destination)
      oscillator.start(start)
      oscillator.stop(start + step * 2.5)
    })
  } catch {
    // 소리를 낼 수 없는 환경에서도 뽑기는 계속된다.
  }
}

export const sound = {
  pick: () => play([330, 440], 0.07),
  peel: () => play([180 + Math.random() * 120], 0.02, 'square', 0.012),
  open: (tier: Tier) => play(tier === 0 ? [523, 659, 784, 1047] : [523, 659], 0.11),
  topPrize: () => play([784, 988, 1175, 1568], 0.13),
}
