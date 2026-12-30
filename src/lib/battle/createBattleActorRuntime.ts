import type { BattleActorRuntime } from '@/types/battle/battleActorRuntime'
import type { BattleCombatant } from '@/types/battle/battleCombatant'
import type { BattleSkillRuntimeState } from '@/types/battle/battleSkillRuntimeState'
import type { Skill } from '@/types/skills/skill'

/** Starts a combatant idle at fight start, ready to queue skills from the loadout. */
export function createBattleActorRuntime(args: {
  combatant: BattleCombatant
  startedAt: number
  skillsById: Record<string, Skill>
  skillState?: BattleSkillRuntimeState
}): BattleActorRuntime {
  const baseCombatant: BattleCombatant = {
    ...args.combatant,
    skillLoadout: [...args.combatant.skillLoadout],
  }

  return {
    baseCombatant,
    combatant: {
      ...baseCombatant,
      skillLoadout: [...baseCombatant.skillLoadout],
    },
    hp: args.combatant.hp,
    shield: args.combatant.shield,
    resource: args.combatant.resource ?? 0,
    maxResource: args.combatant.maxResource ?? 0,
    skillReadyAtById: { ...(args.skillState?.skillReadyAtById ?? {}) },
    gcdReadyAt: args.skillState?.gcdReadyAt ?? args.startedAt,
    busyUntil: args.skillState?.busyUntil ?? args.startedAt,
    pendingDamageAt: null,
    pendingSkill: null,
    pendingPhase: null,
    pendingSkillStartedAt: null,
    pendingChannelTickIndex: null,
  }
}