import { isSkillCooldownStartEvent } from '@/lib/battle/isSkillCooldownStartEvent'
import type { BattleEvent } from '@/types/battle/battleEvent'
import type {
  BattleCastPlayback,
  BattleSkillPlaybackState,
} from '@/types/battle/battleSkillPlaybackState'
import type { Skill } from '@/types/skills/skill'
import type { SkillLoadout } from '@/types/skills/skillLoadout'

/** Live cast bar and per-slot cooldown remaining for the character loadout. */
export function getBattleSkillPlaybackState(args: {
  events: BattleEvent[]
  nowMs: number
  battleIndex: number
  loadout: SkillLoadout
  skillsById: Record<string, Skill>
  isComplete: boolean
  isBetweenBattles: boolean
}): BattleSkillPlaybackState {
  const slots = args.loadout.map((skillId) => ({
    skillId,
    cooldownRemainingMs: 0,
    isCasting: false,
  }))

  if (args.isComplete) {
    return { casting: null, slots }
  }

  let activeCast: BattleCastPlayback | null = null
  const lastUsedAtBySkillId: Record<string, number> = {}

  for (const event of args.events) {
    if (event.at > args.nowMs) {
      break
    }

    if (event.attacker !== 'character') {
      continue
    }

    const eventSkillId = event.skillId
    if (
      event.battleIndex === args.battleIndex &&
      activeCast !== null &&
      eventSkillId === activeCast.skillId &&
      event.kind !== 'castStart' &&
      event.kind !== 'channelTick'
    ) {
      activeCast = null
    }

    if (!eventSkillId || !isSkillCooldownStartEvent(event, args.skillsById)) {
      continue
    }

    lastUsedAtBySkillId[eventSkillId] = event.at

    if (
      event.battleIndex === args.battleIndex &&
      !args.isBetweenBattles &&
      event.kind === 'castStart' &&
      event.castEndsAt !== undefined &&
      args.nowMs < event.castEndsAt
    ) {
      const castSkill: Skill | undefined = args.skillsById[eventSkillId]
      const duration = Math.max(1, event.castEndsAt - event.at)
      activeCast = {
        skillId: eventSkillId,
        skillName: castSkill?.name ?? eventSkillId,
        startedAt: event.at,
        endsAt: event.castEndsAt,
        progress: Math.min(1, Math.max(0, (args.nowMs - event.at) / duration)),
        isChanneling: castSkill?.skillType === 'channeling-spell',
      }
    }
  }

  if (activeCast !== null && args.nowMs >= activeCast.endsAt) {
    activeCast = null
  }

  for (const slot of slots) {
    const slotSkillId = slot.skillId
    if (slotSkillId === null) {
      continue
    }

    const slotSkill: Skill | undefined = args.skillsById[slotSkillId]
    const lastUsedAt = lastUsedAtBySkillId[slotSkillId]
    slot.isCasting = activeCast !== null && activeCast.skillId === slotSkillId

    slot.cooldownRemainingMs =
      !slotSkill || lastUsedAt === undefined || slotSkill.cooldown <= 0
        ? 0
        : Math.max(0, lastUsedAt + slotSkill.cooldown - args.nowMs)
  }

  return { casting: activeCast, slots }
}
