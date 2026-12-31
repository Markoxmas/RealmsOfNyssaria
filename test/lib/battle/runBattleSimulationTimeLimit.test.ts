import { describe, expect, it } from 'vitest'
import type { SkillLoadout } from '@/types/skills/skillLoadout'
import { createTestBattleCharacter } from '../../helpers/createTestBattleCharacter'
import { createTestMonsterCombatant } from '../../helpers/createTestMonsterCombatant'

function loadout(slot0: string | null, slot1: string | null = null): SkillLoadout {
  return [slot0, slot1, null, null, null]
}
import { runBattleSimulation } from '@/lib/battle/runBattleSimulation'
import { defaultSkillsById, defaultSkillsConfig } from '@/config/default/loaders/skills'
import { applyIncomingDamage } from '@/lib/battle/applyIncomingDamage'
import { rollSkillVarianceDamage } from '@/lib/battle/rollSkillVarianceDamage'

const maxFightDurationMs = 2_000

describe('runBattleSimulation fight time limit', () => {
  it('ends a stall fight at the cap with no winner and no kill reward path', () => {
    const result = runBattleSimulation({
      character: createTestBattleCharacter({
        hp: 50_000,
        maxHp: 50_000,
        skillLoadout: loadout('arcane-bolt'),
        baseAtk: 1,
        atk: 1,
        lowAtk: 1,
        highAtk: 1,
      }),
      monster: createTestMonsterCombatant({
        hp: 50_000,
        maxHp: 50_000,
        skillLoadout: loadout('crushing-blow'),
        scalingStr: 1,
        atk: 1,
        lowAtk: 1,
        highAtk: 1,
      }),
      startedAt: 0,
      battleIndex: 0,
      skillsById: defaultSkillsById,
      globalCooldownMs: defaultSkillsConfig.globalCooldownMs,
      maxFightDurationMs,
      rollCharacterSkillDamage: (character, _skill, baseDamage) => ({
        damage: rollSkillVarianceDamage({
          baseDamage,
          lowAtk: character.lowAtk,
          highAtk: character.highAtk,
          random: 0.5,
        }),
        isCrit: false,
      }),
      rollMonsterSkillDamage: (monster, _skill, baseDamage) =>
        rollSkillVarianceDamage({
          baseDamage,
          lowAtk: monster.lowAtk,
          highAtk: monster.highAtk,
          random: 0.5,
        }),
      applyHitToMonster: ({ rawDamage, hp, monster }) =>
        applyIncomingDamage({
          rawDamage,
          hp,
          shield: monster.shield,
          def: monster.def,
          absorb: monster.absorb,
          blockRate: monster.blockRate,
          blockRandom: 0.5,
        }),
      applyHitToCharacter: ({ rawDamage, hp, shield, character }) =>
        applyIncomingDamage({
          rawDamage,
          hp,
          shield,
          def: character.def,
          absorb: character.absorb,
          blockRate: character.blockRate,
          blockRandom: 0.5,
        }),
      rollProcChance: () => 0.5,
    })

    expect(result.outcome).toBe('timeLimitReached')
    expect(result.endedAt - result.startedAt).toBe(maxFightDurationMs)
    expect(result.characterHp).toBeGreaterThan(0)
    expect(result.monsterHp).toBeGreaterThan(0)
  })
})