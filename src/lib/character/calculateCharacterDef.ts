import { defPerSta } from '@/lib/character/defPerSta'
import { scaleStatByLevel } from '@/lib/character/scaleStatByLevel'

/** Defense = level-scaled base DEF + STA × defPerSta. */
export function calculateCharacterDef(args: {
  baseDef: number
  defConst: number
  level: number
  sta: number
}): number {
  return scaleStatByLevel(args.baseDef, args.defConst, args.level) + args.sta * defPerSta
}
