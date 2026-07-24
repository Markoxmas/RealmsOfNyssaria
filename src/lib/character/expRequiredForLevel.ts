import { scaleStatByLevel } from '@/lib/character/scaleStatByLevel'

/** Experience required to advance from `level` to the next level. */
export function expRequiredForLevel(baseExp: number, expConst: number, level: number): number {
  return scaleStatByLevel(baseExp, expConst, level)
}
