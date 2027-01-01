import type { BossRespawnInterval } from '@/types/bosses/bossRespawnInterval'
import type { MonsterItemDrop } from '@/types/monsters/monsterItemDrop'
import type { ReputationGrant } from '@/types/reputation/reputationGrant'

export type Monster = {
  id: string
  name: string
  /** Portrait asset id under public/assets/monsters/. */
  image: string
  level: number
  hp: number
  atk: number
  /** Multiplier for the low end of attack damage variance. */
  lowAtk: number
  /** Multiplier for the high end of attack damage variance. */
  highAtk: number
  /** Inclusive low end of gold dropped per kill. */
  lowGold: number
  /** Inclusive high end of gold dropped per kill. */
  highGold: number
  /** Experience granted to the character per kill. */
  exp: number
  /**
   * Optional grid-aligned respawn interval.
   * When set, this monster is a boss and can only be credited once per interval window.
   */
  respawnInterval?: BossRespawnInterval
  /** Optional item drop table rolled independently per kill. */
  drops?: MonsterItemDrop[]
  /** Priority skill ids (slot 1 first, max 5) used in combat. */
  skills: string[]
  /** Standing changes applied once per kill (× kill count in battle). */
  reputationOnKill?: ReputationGrant[]
}