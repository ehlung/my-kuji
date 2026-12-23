export type RandomInt = (max: number) => number

/** 0 이상 max 미만의 정수를 고르게 뽑는다. 나머지 연산의 치우침은 다시 뽑아서 없앤다. */
export const secureRandomInt: RandomInt = (max) => {
  const limit = Math.floor(2 ** 32 / max) * max
  const buffer = new Uint32Array(1)
  let value: number
  do {
    value = crypto.getRandomValues(buffer)[0]!
  } while (value >= limit)
  return value % max
}

/** Fisher–Yates 셔플. 원본은 바꾸지 않는다. */
export function shuffle<T>(items: readonly T[], randomInt: RandomInt = secureRandomInt): T[] {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = randomInt(i + 1)
    ;[result[i], result[j]] = [result[j]!, result[i]!]
  }
  return result
}
