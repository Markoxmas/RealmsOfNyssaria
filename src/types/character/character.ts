import type { CharacterEquipment } from '@/types/character/characterEquipment'

export type Character = {
  name: string
  level: number

  /** Current experience toward the next level. */
  exp: number
  /** Experience required at level 1. */
  baseExp: number
  /** Geometric growth constant for exp required per level (e.g. 1.1 = +10%). */
  expConst: number

  /** HP at level 1. */
  baseHp: number
  /** Geometric growth constant for HP (e.g. 1.05 = +5% per level). */
  hpConst: number
  /** Current hit points; reduced by damage. */
  hp: number
  /** Maximum hit points (scaled from baseHp). */
  totalHp: number

  /** Attack at level 1. */
  baseAtk: number
  /** Geometric growth constant for attack. */
  atkConst: number
  /** Current attack (scaled from baseAtk). */
  atk: number
  /** Multiplier for the low end of attack damage variance. */
  lowAtk: number
  /** Multiplier for the high end of attack damage variance. */
  highAtk: number

  /** Defense at level 1. */
  baseDef: number
  /** Geometric growth constant for defense. */
  defConst: number
  /** Current defense (scaled from baseDef); flat damage reduction. */
  def: number

  /** Base milliseconds between attacks. */
  baseSpeed: number
  /** Fraction faster than baseSpeed (0 = none, 0.5 = 50% faster). */
  atkSpeed: number

  /** Chance to critically strike (0-1). */
  critRate: number
  /** Bonus damage fraction on crit (0.3 = +30%). */
  critDamage: number

  /** Chance to fully block an incoming attack (0-1). */
  blockRate: number
  /** Fraction of incoming damage absorbed after defense (0.1 = take 90%). */
  absorb: number
  /** Temporary hit points depleted before HP. */
  shield: number
  /** Fraction of dealt damage healed (0.1 = heal 10% of damage dealt). */
  bloodsuck: number

  equipment: CharacterEquipment
}
