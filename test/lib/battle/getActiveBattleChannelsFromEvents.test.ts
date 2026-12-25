import { describe, expect, it } from 'vitest'
import { defaultSkillsById } from '@/config/default/loaders/skills'
import { getActiveBattleChannelsFromEvents } from '@/lib/battle/getActiveBattleChannelsFromEvents'
import { minimalBattleEvent } from '../../helpers/minimalBattleTask'

describe('getActiveBattleChannelsFromEvents', () => {
  it('rebuilds a channel that still has ticks left', () => {
    const channels = getActiveBattleChannelsFromEvents({
      events: [
        minimalBattleEvent({
          at: 0,
          kind: 'castStart',
          skillId: 'blizzard',
          damage: 0,
          castEndsAt: 10_000,
        }),
        minimalBattleEvent({
          at: 2_500,
          kind: 'channelTick',
          skillId: 'blizzard',
          damage: 8,
        }),
      ],
      nowMs: 4_000,
      battleIndex: 0,
      skillsById: defaultSkillsById,
    })

    expect(channels).toHaveLength(1)
    expect(channels[0]?.skillId).toBe('blizzard')
    expect(channels[0]?.nextTickIndex).toBe(2)
    expect(channels[0]?.endsAt).toBe(10_000)
  })

  it('drops a channel after the fight ends', () => {
    const channels = getActiveBattleChannelsFromEvents({
      events: [
        minimalBattleEvent({
          at: 0,
          kind: 'castStart',
          skillId: 'blizzard',
          damage: 0,
          castEndsAt: 10_000,
        }),
        minimalBattleEvent({
          at: 2_500,
          kind: 'channelTick',
          skillId: 'blizzard',
          damage: 8,
          monsterHp: 0,
        }),
      ],
      nowMs: 3_000,
      battleIndex: 0,
      skillsById: defaultSkillsById,
    })

    expect(channels).toHaveLength(0)
  })
})
