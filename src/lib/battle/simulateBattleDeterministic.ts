import { defaultSkillsById, defaultSkillsConfig } from '@/config/default/loaders/skills'
import { applyExpectedIncomingDamage } from '@/lib/battle/applyExpectedIncomingDamage'
import { calculateAttackDamage } from '@/lib/battle/calculateAttackDamage'
import { calculateDeterministicOutgoingAttackDamage } from '@/lib/battle/calculateDeterministicOutgoingAttackDamage'
import { rollSkillVarianceDamage } from '@/lib/battle/rollSkillVarianceDamage'
import { runBattleSimulation } from '@/lib/battle/runBattleSimulation'
import type { ActiveBattleBuff } from '@/types/battle/activeBattleBuff'
import type { ActiveBattleChannel } from '@/types/battle/activeBattleChannel'
import type { ActiveBattleDot } from '@/types/battle/activeBattleDot'
import type { BattleCombatant } from '@/types/battle/battleCombatant'
import type { BattleResult } from '@/types/battle/battleResult'
import type { BattleSkillRuntimeState } from '@/types/battle/battleSkillRuntimeState'

function deterministicSkillDamage(args: {
  combatant: BattleCombatant
  baseDamage: number
  applyCritExpectation: boolean
}): number {
  const varied = rollSkillVarianceDamage({
    baseDamage: args.baseDamage,
    lowAtk: args.combatant.lowAtk,
    highAtk: args.combatant.highAtk,
    random: 0.5,
  })

  if (!args.applyCritExpectation) {
    return varied
  }

  const critRate = Math.min(1, Math.max(0, args.combatant.critRate))
  return Math.floor(varied * (1 + critRate * args.combatant.critDamage))
}

/** Same structure as {@link simulateBattle} but uses mid damage and expected crit/block. */
export function simulateBattleDeterministic(args: {
  character: BattleCombatant
  monster: BattleCombatant
  startedAt: number
  battleIndex: number
  characterSkillState?: BattleSkillRuntimeState
  activeDots?: ActiveBattleDot[]
  activeChannels?: ActiveBattleChannel[]
  activeBuffs?: ActiveBattleBuff[]
}): BattleResult {
  return runBattleSimulation({
    character: args.character,
    monster: args.monster,
    startedAt: args.startedAt,
    battleIndex: args.battleIndex,
    characterSkillState: args.characterSkillState,
    activeDots: args.activeDots,
    activeChannels: args.activeChannels,
    activeBuffs: args.activeBuffs,
    skillsById: defaultSkillsById,
    globalCooldownMs: defaultSkillsConfig.globalCooldownMs,
    rollCharacterAutoDamage: (character) => ({
      damage: calculateDeterministicOutgoingAttackDamage({
        atk: character.atk,
        lowAtk: character.lowAtk,
        highAtk: character.highAtk,
        critRate: character.critRate,
        critDamage: character.critDamage,
      }),
      isCrit: false,
    }),
    rollMonsterAutoDamage: (monster) =>
      calculateAttackDamage({
        atk: monster.atk,
        lowAtk: monster.lowAtk,
        highAtk: monster.highAtk,
        random: 0.5,
      }),
    rollCharacterSkillDamage: (character, _skill, baseDamage) => ({
      damage: deterministicSkillDamage({
        combatant: character,
        baseDamage,
        applyCritExpectation: true,
      }),
      isCrit: false,
    }),
    rollMonsterSkillDamage: (monster, _skill, baseDamage) =>
      deterministicSkillDamage({
        combatant: monster,
        baseDamage,
        applyCritExpectation: false,
      }),
    applyHitToMonster: ({ rawDamage, hp, monster }) =>
      applyExpectedIncomingDamage({
        rawDamage,
        hp,
        shield: monster.shield,
        def: monster.def,
        absorb: monster.absorb,
        blockRate: monster.blockRate,
      }),
    applyHitToCharacter: ({ rawDamage, hp, shield, character }) =>
      applyExpectedIncomingDamage({
        rawDamage,
        hp,
        shield,
        def: character.def,
        absorb: character.absorb,
        blockRate: character.blockRate,
      }),
    rollProcChance: () => 0.5,
  })
}
