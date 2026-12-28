import type { CharacterClassId } from '@/types/character/characterClassId'

/** Shared leveling + combat fields used when applying experience gains. */
export type LevelingCombatStats = {
  classId: CharacterClassId
  level: number
  exp: number
  baseExp: number
  expConst: number
  /** Base attributes from leveling (equipment bonuses are separate). */
  str: number
  sta: number
  int: number
  dex: number
  equipmentStr: number
  equipmentSta: number
  equipmentInt: number
  equipmentDex: number
  baseHp: number
  hpConst: number
  resourceConst: number
  baseAtk: number
  atkConst: number
  baseDef: number
  defConst: number
  baseSpeed: number
  atkSpeed: number
  hp: number
  maxHp: number
  resource: number
  maxResource: number
  atk: number
  def: number
  atkIntervalMs: number
}
