import { expRequiredForLevel } from '@/lib/character/expRequiredForLevel'
import type { ProfessionProgress } from '@/types/professions/professionProgress'

type ApplyProfessionExpGainArgs = {
  progress: ProfessionProgress
  gainedExp: number
  baseExp: number
  expConst: number
  maxLevel: number
}

/** Applies profession experience and resolves level-ups up to the max level. */
export function applyProfessionExpGain({
  progress,
  gainedExp,
  baseExp,
  expConst,
  maxLevel,
}: ApplyProfessionExpGainArgs): ProfessionProgress {
  if (gainedExp <= 0 || progress.level >= maxLevel) {
    return progress
  }

  let next: ProfessionProgress = {
    level: progress.level,
    exp: progress.exp + gainedExp,
  }

  while (next.level < maxLevel) {
    const required = expRequiredForLevel(baseExp, expConst, next.level)
    if (next.exp < required) {
      break
    }

    next = {
      level: next.level + 1,
      exp: next.exp - required,
    }
  }

  if (next.level >= maxLevel) {
    return {
      level: maxLevel,
      exp: 0,
    }
  }

  return next
}
