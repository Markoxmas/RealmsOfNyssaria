import { defaultSkillsById, defaultSkillsConfig } from '@/config/default/loaders/skills'
import { applyIncomingDamage } from '@/lib/battle/applyIncomingDamage'
import { applyCriticalDamage } from '@/lib/battle/applyCriticalDamage'
import { calculateAttackDamage } from '@/lib/battle/calculateAttackDamage'
import { calculateOutgoingAttackDamage } from '@/lib/battle/calculateOutgoingAttackDamage'
import { rollCriticalHit } from '@/lib/battle/rollCriticalHit'
import { rollSkillVarianceDamage } from '@/lib/battle/rollSkillVarianceDamage'
import { runBattleSimulation } from '@/lib/battle/runBattleSimulation'
import type { ActiveBattleBuff } from '@/types/battle/activeBattleBuff'
import type { ActiveBattleChannel } from '@/types/battle/activeBattleChannel'
import type { ActiveBattleDot } from '@/types/battle/activeBattleDot'
import type { BattleCombatant } from '@/types/battle/battleCombatant'
import type { BattleResult } from '@/types/battle/battleResult'
import type { BattleConsumableSimState } from '@/types/battle/battleConsumableSimState'
import type { BattleSkillRuntimeState } from '@/types/battle/battleSkillRuntimeState'

export function simulateBattle(args: {
  character: BattleCombatant
  monster: BattleCombatant
  startedAt: number
  battleIndex: number
  nextRandom: () => number
  characterSkillState?: BattleSkillRuntimeState
  activeDots?: ActiveBattleDot[]
  activeChannels?: ActiveBattleChannel[]
  activeBuffs?: ActiveBattleBuff[]
  consumables?: BattleConsumableSimState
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
    rollCharacterAutoDamage: (character) =>
      calculateOutgoingAttackDamage({
        atk: character.atk,
        lowAtk: character.lowAtk,
        highAtk: character.highAtk,
        critRate: character.critRate,
        critDamage: character.critDamage,
        damageRandom: args.nextRandom(),
        critRandom: args.nextRandom(),
      }),
    rollMonsterAutoDamage: (monster) =>
      calculateAttackDamage({
        atk: monster.atk,
        lowAtk: monster.lowAtk,
        highAtk: monster.highAtk,
        random: args.nextRandom(),
      }),
    rollCharacterSkillDamage: (character, _skill, baseDamage) => {
      const varied = rollSkillVarianceDamage({
        baseDamage,
        lowAtk: character.lowAtk,
        highAtk: character.highAtk,
        random: args.nextRandom(),
      })
      const isCrit = rollCriticalHit({
        critRate: character.critRate,
        random: args.nextRandom(),
      })

      return {
        damage: applyCriticalDamage({
          damage: varied,
          critDamage: character.critDamage,
          isCrit,
        }),
        isCrit,
      }
    },
    rollMonsterSkillDamage: (monster, _skill, baseDamage) =>
      rollSkillVarianceDamage({
        baseDamage,
        lowAtk: monster.lowAtk,
        highAtk: monster.highAtk,
        random: args.nextRandom(),
      }),
    applyHitToMonster: ({ rawDamage, hp, monster }) =>
      applyIncomingDamage({
        rawDamage,
        hp,
        shield: monster.shield,
        def: monster.def,
        absorb: monster.absorb,
        blockRate: monster.blockRate,
        blockRandom: args.nextRandom(),
      }),
    applyHitToCharacter: ({ rawDamage, hp, shield, character }) =>
      applyIncomingDamage({
        rawDamage,
        hp,
        shield,
        def: character.def,
        absorb: character.absorb,
        blockRate: character.blockRate,
        blockRandom: args.nextRandom(),
      }),
    rollProcChance: () => args.nextRandom(),
    consumables: args.consumables,
  })
}
