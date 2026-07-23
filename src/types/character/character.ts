import type { CharacterEquipment } from '@/types/character/characterEquipment'

export type Character = {
  name: string
  level: number
  /** Current hit points; reduced by damage. */
  hp: number
  /** Maximum hit points. */
  totalHp: number
  atk: number
  /** Multiplier for the low end of attack damage variance. */
  lowAtk: number
  /** Multiplier for the high end of attack damage variance. */
  highAtk: number
  /** Milliseconds between attacks. */
  speed: number
  equipment: CharacterEquipment
}
