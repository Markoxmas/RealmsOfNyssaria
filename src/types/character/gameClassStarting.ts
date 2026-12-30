import type { CharacterAttributeId } from '@/types/character/characterAttributeId'

/** Level-1 combat baselines and attributes for a class (from classes.yaml). */
export type GameClassStarting = Record<CharacterAttributeId, number> & {
  baseHp: number
  hpConst: number
  baseAtk: number
  atkConst: number
  lowAtk: number
  highAtk: number
  baseDef: number
  defConst: number
  baseSpeed: number
  resourceConst: number
  baseCritRate: number
  baseCritDamage: number
  baseAtkSpeed: number
  baseAbsorb: number
  baseBloodsuck: number
}