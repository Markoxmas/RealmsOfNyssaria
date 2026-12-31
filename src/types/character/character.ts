import type { CharacterClassId } from '@/types/character/characterClassId'
import type { CharacterEquipment } from '@/types/character/characterEquipment'
import type { CharacterMapLocation } from '@/types/character/characterMapLocation'
import type { CharacterSubclassId } from '@/types/character/characterSubclassId'

export type Character = {
  name: string
  classId: CharacterClassId
  /** Chosen specialization; null until the player picks one on the Skills page. */
  subclassId: CharacterSubclassId | null
  level: number

  /** Current experience toward the next level. */
  exp: number
  /** Experience required at level 1. */
  baseExp: number
  /** Geometric growth constant for exp required per level (e.g. 1.1 = +10%). */
  expConst: number

  /** Strength. */
  str: number
  /** Stamina: increases HP and defense. */
  sta: number
  /** Intellect. */
  int: number
  /** Dexterity. */
  dex: number

  /** HP at level 1 (before STA bonus). */
  baseHp: number
  /** Geometric growth constant for HP (e.g. 1.05 = +5% per level). */
  hpConst: number
  /** Current hit points; reduced by damage. */
  hp: number
  /** Maximum hit points (scaled base + STA). */
  totalHp: number

  /** Geometric growth constant for max combat resource (mirrors HP growth). */
  resourceConst: number
  /** Current class combat resource (MP, rage, energy, etc.). */
  resource: number
  /** Maximum combat resource (scaled class base + primary attribute). */
  totalResource: number

  /** Attack at level 1 (before primary-attribute bonus). */
  baseAtk: number
  /** Geometric growth constant for base attack. */
  atkConst: number
  /** Current attack (scaled base + primary attribute). */
  atk: number
  /** Multiplier for the low end of attack damage variance. */
  lowAtk: number
  /** Multiplier for the high end of attack damage variance. */
  highAtk: number

  /** Defense at level 1 (before STA bonus). */
  baseDef: number
  /** Geometric growth constant for base defense. */
  defConst: number
  /** Current defense (scaled base + STA). */
  def: number

  /** Fractional attack speed bonus from gear and trees (reserved for future haste). */
  atkSpeed: number

  /** Base crit rate before equipment and gems (0-1). */
  baseCritRate: number
  /** Base crit damage bonus before equipment and gems (0.3 = +30%). */
  baseCritDamage: number
  /** Base attack speed bonus before equipment and gems. */
  baseAtkSpeed: number
  /** Base damage absorb before equipment and gems. */
  baseAbsorb: number
  /** Base bloodsuck before equipment and gems. */
  baseBloodsuck: number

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

  /** Base map travel speed before worn-item bonuses (default 10). */
  baseTravelSpeed: number
  /** Effective map travel speed including gear and other bonuses. */
  travelSpeed: number

  /**
   * Additive bonus to monster-kill EXP only (5 = +500%); from buffs, not shown on Character page.
   */
  killExpRate: number
  /**
   * Additive bonus to monster-kill gold rolls only (5 = +500%); from buffs, not shown on Character page.
   */
  killGoldRate: number

  equipment: CharacterEquipment

  /** Current map part and tile within that part (0-based grid indices). */
  mapLocation: CharacterMapLocation
}
