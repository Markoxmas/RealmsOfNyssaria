import type { ActiveBattleChannel } from '@/types/battle/activeBattleChannel'
import type { BattleEvent } from '@/types/battle/battleEvent'
import type { Skill } from '@/types/skills/skill'

function findChannelIndex(
  channels: ActiveBattleChannel[],
  source: ActiveBattleChannel['source'],
): number {
  return channels.findIndex((channel) => channel.source === source)
}

/** Rebuilds channels still in progress in the current fight from events up to nowMs. */
export function getActiveBattleChannelsFromEvents(args: {
  events: BattleEvent[]
  nowMs: number
  battleIndex: number
  skillsById: Record<string, Skill>
}): ActiveBattleChannel[] {
  const channels: ActiveBattleChannel[] = []

  for (const event of args.events) {
    if (event.at > args.nowMs) {
      break
    }

    if (event.battleIndex !== args.battleIndex) {
      continue
    }

    if (event.monsterHp <= 0 || event.characterHp <= 0) {
      channels.length = 0
      continue
    }

    if (!event.skillId) {
      continue
    }

    const skill = args.skillsById[event.skillId]
    if (!skill || skill.skillType !== 'channeling-spell') {
      continue
    }

    if (event.kind === 'castStart' && event.castEndsAt !== undefined) {
      const existingIndex = findChannelIndex(channels, event.attacker)
      if (existingIndex >= 0) {
        channels.splice(existingIndex, 1)
      }

      channels.push({
        skillId: skill.id,
        source: event.attacker,
        startedAt: event.at,
        endsAt: event.castEndsAt,
        nextTickIndex: 1,
        tickCount: skill.tickCount,
        duration: skill.duration,
      })
      continue
    }

    if (event.kind !== 'channelTick') {
      continue
    }

    const index = findChannelIndex(channels, event.attacker)
    const channel = index >= 0 ? channels[index] : undefined
    if (!channel) {
      continue
    }

    channel.nextTickIndex += 1
    if (channel.nextTickIndex > channel.tickCount) {
      channels.splice(index, 1)
    }
  }

  return channels.filter(
    (channel) => channel.endsAt > args.nowMs && channel.nextTickIndex <= channel.tickCount,
  )
}
