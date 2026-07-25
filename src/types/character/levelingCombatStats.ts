import type { CharacterClassId } from '@/types/character/characterClassId'

/** Shared leveling + combat fields used when applying experience gains. */
export type LevelingCombatStats = {
  classId: CharacterClassId
  level: number
  exp: number
  baseExp: number
  expConst: number
  str: number
  sta: number
  int: number
  dex: number
  baseHp: number
  hpConst: number
  baseAtk: number
  atkConst: number
  baseDef: number
  defConst: number
  baseSpeed: number
  atkSpeed: number
  hp: number
  maxHp: number
  atk: number
  def: number
  atkIntervalMs: number
}
