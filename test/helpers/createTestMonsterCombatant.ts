import type { BattleCombatant } from '@/types/battle/battleCombatant'
import { defaultTestMonsterSkillLoadout } from './defaultTestSkillLoadout'

/** Monster combatant with Crushing Blow so skills-only fights finish quickly. */
export function createTestMonsterCombatant(
  overrides?: Partial<BattleCombatant>,
): BattleCombatant {
  return {
    atk: 1,
    lowAtk: 1,
    highAtk: 1,
    hp: 10_000,
    maxHp: 10_000,
    def: 0,
    critRate: 0,
    critDamage: 0,
    blockRate: 0,
    absorb: 0,
    shield: 0,
    bloodsuck: 0,
    scalingStr: 1,
    scalingDex: 1,
    scalingInt: 1,
    skillLoadout: defaultTestMonsterSkillLoadout(),
    ...overrides,
  }
}