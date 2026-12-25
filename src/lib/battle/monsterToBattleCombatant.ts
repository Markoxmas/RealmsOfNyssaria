import { skillLoadoutFromSkillIds } from '@/lib/skills/skillLoadoutFromSkillIds'
import type { BattleCombatant } from '@/types/battle/battleCombatant'
import type { Monster } from '@/types/monsters/monster'

/** Snapshots monster combat stats for battle simulation (no advanced defenses). */
export function monsterToBattleCombatant(monster: Monster): BattleCombatant {
  return {
    atk: monster.atk,
    lowAtk: monster.lowAtk,
    highAtk: monster.highAtk,
    atkIntervalMs: monster.speed,
    hp: monster.hp,
    maxHp: monster.hp,
    def: 0,
    critRate: 0,
    critDamage: 0,
    blockRate: 0,
    absorb: 0,
    shield: 0,
    bloodsuck: 0,
    scalingStr: monster.atk,
    scalingDex: monster.atk,
    scalingInt: monster.atk,
    skillLoadout: skillLoadoutFromSkillIds(monster.skills),
  }
}
