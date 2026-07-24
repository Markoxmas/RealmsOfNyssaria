import type { MonsterItemDrop } from '@/types/monsters/monsterItemDrop'

export type Monster = {
  id: string
  name: string
  level: number
  hp: number
  atk: number
  /** Multiplier for the low end of attack damage variance. */
  lowAtk: number
  /** Multiplier for the high end of attack damage variance. */
  highAtk: number
  /** Milliseconds between attacks. */
  speed: number
  /** Inclusive low end of gold dropped per kill. */
  lowGold: number
  /** Inclusive high end of gold dropped per kill. */
  highGold: number
  /** Experience granted to the character per kill. */
  exp: number
  /** Optional item drop table rolled independently per kill. */
  drops?: MonsterItemDrop[]
}
