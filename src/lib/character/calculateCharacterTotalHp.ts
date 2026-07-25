import { hpPerSta } from '@/lib/character/hpPerSta'
import { scaleStatByLevel } from '@/lib/character/scaleStatByLevel'

/** Max HP = level-scaled base HP + STA × hpPerSta. */
export function calculateCharacterTotalHp(args: {
  baseHp: number
  hpConst: number
  level: number
  sta: number
}): number {
  return scaleStatByLevel(args.baseHp, args.hpConst, args.level) + args.sta * hpPerSta
}
