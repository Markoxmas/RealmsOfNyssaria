import { isBossRespawnInterval } from '@/lib/bosses/isBossRespawnInterval'
import type { BossRespawnInterval } from '@/types/bosses/bossRespawnInterval'
import type { Monster } from '@/types/monsters/monster'

export type BossMonster = Monster & {
  respawnInterval: BossRespawnInterval
}

export function isBossMonster(monster: Monster): monster is BossMonster {
  return isBossRespawnInterval(monster.respawnInterval)
}