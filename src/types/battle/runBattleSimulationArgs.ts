import type { ActiveBattleBuff } from '@/types/battle/activeBattleBuff'
import type { ActiveBattleChannel } from '@/types/battle/activeBattleChannel'
import type { ActiveBattleDot } from '@/types/battle/activeBattleDot'
import type { BattleCombatant } from '@/types/battle/battleCombatant'
import type { BattleOutgoingHit } from '@/types/battle/battleOutgoingHit'
import type { BattleSkillRuntimeState } from '@/types/battle/battleSkillRuntimeState'
import type { IncomingDamageResult } from '@/types/battle/incomingDamageResult'
import type { BattleConsumableSimState } from '@/types/battle/battleConsumableSimState'
import type { Skill } from '@/types/skills/skill'

export type RunBattleSimulationArgs = {
  character: BattleCombatant
  monster: BattleCombatant
  startedAt: number
  battleIndex: number
  characterSkillState?: BattleSkillRuntimeState
  /** DoTs still ticking when a fight is resumed mid-combat. */
  activeDots?: ActiveBattleDot[]
  /** Channels still in progress when a fight is resumed mid-combat. */
  activeChannels?: ActiveBattleChannel[]
  /** Buffs still active when a fight starts or is resumed mid-combat. */
  activeBuffs?: ActiveBattleBuff[]
  skillsById: Record<string, Skill>
  globalCooldownMs: number
  rollCharacterAutoDamage: (character: BattleCombatant) => BattleOutgoingHit
  rollMonsterAutoDamage: (monster: BattleCombatant) => number
  rollCharacterSkillDamage: (
    character: BattleCombatant,
    skill: Skill,
    baseDamage: number,
  ) => BattleOutgoingHit
  rollMonsterSkillDamage: (monster: BattleCombatant, skill: Skill, baseDamage: number) => number
  applyHitToMonster: (args: {
    rawDamage: number
    hp: number
    monster: BattleCombatant
  }) => IncomingDamageResult
  applyHitToCharacter: (args: {
    rawDamage: number
    hp: number
    shield: number
    character: BattleCombatant
  }) => IncomingDamageResult
  rollProcChance: () => number
  consumables?: BattleConsumableSimState
}
