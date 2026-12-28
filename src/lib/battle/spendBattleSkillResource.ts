import type { BattleActorRuntime } from '@/types/battle/battleActorRuntime'
import type { Skill } from '@/types/skills/skill'

/** Deducts combat resource when a skill effect lands (not when a cast bar begins). */
export function spendBattleSkillResource(actor: BattleActorRuntime, skill: Skill): void {
  if (actor.maxResource <= 0) {
    return
  }

  actor.resource = Math.max(0, actor.resource - skill.resourceCost)
}