import type { Monster } from '@/types/monsters/monster'

export type BossMonster = Monster & {
  respawn: number
}

export function isBossMonster(monster: Monster): monster is BossMonster {
  return (
    typeof monster.respawn === 'number' &&
    Number.isInteger(monster.respawn) &&
    monster.respawn > 0
  )
}
