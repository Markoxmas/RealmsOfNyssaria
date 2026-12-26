import {
  applyBattleTriggeredSkillEffect,
  isBattleProcSkill,
} from '@/lib/battle/applyBattleTriggeredSkillEffect'
import { rollSkillProc } from '@/lib/battle/rollSkillProc'
import type { ActiveBattleBuff } from '@/types/battle/activeBattleBuff'
import type { ActiveBattleDot } from '@/types/battle/activeBattleDot'
import type { BattleActorRuntime } from '@/types/battle/battleActorRuntime'
import type { BattleAttacker } from '@/types/battle/battleAttacker'
import type { BattleEvent } from '@/types/battle/battleEvent'
import type { CastingSpellSkill, PhysicalAttackSkill, Skill } from '@/types/skills/skill'
import type { SkillOnUseTrigger } from '@/types/skills/skillOnUseTrigger'

type PrimarySkill = CastingSpellSkill | PhysicalAttackSkill

function isPrimarySkill(skill: Skill): skill is PrimarySkill {
  return skill.skillType === 'casting-spell' || skill.skillType === 'physical-attack'
}

/** Rolls configured proc triggers after a casting spell or physical attack lands. */
export function applyBattleSkillOnUseTriggers(args: {
  source: BattleAttacker
  usedSkill: Skill
  character: BattleActorRuntime
  monster: BattleActorRuntime
  at: number
  battleIndex: number
  dots: ActiveBattleDot[]
  buffs: ActiveBattleBuff[]
  events: BattleEvent[]
  skillsById: Record<string, Skill>
  rollProcChance: () => number
}): void {
  if (!isPrimarySkill(args.usedSkill) || !args.usedSkill.onUseTriggers?.length) {
    return
  }

  for (const trigger of args.usedSkill.onUseTriggers) {
    if (!rollSkillProc({ chance: trigger.chance, random: args.rollProcChance() })) {
      continue
    }

    const procSkill = args.skillsById[trigger.skillId]
    if (!procSkill || !isBattleProcSkill(procSkill)) {
      continue
    }

    applyBattleTriggeredSkillEffect({
      source: args.source,
      procSkill,
      character: args.character,
      monster: args.monster,
      at: args.at,
      battleIndex: args.battleIndex,
      dots: args.dots,
      buffs: args.buffs,
      events: args.events,
      triggeredBySkillId: args.usedSkill.id,
    })
  }
}