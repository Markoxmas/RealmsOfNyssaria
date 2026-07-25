import { expRequiredForLevel } from '@/lib/character/expRequiredForLevel'

/** Experience required to advance from the given profession level. */
export function expRequiredForProfessionLevel(
  baseExp: number,
  expConst: number,
  level: number,
): number {
  return expRequiredForLevel(baseExp, expConst, level)
}
