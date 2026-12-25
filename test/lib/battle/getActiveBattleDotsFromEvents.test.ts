import { describe, expect, it } from 'vitest'
import { defaultSkillsById } from '@/config/default/loaders/skills'
import { getActiveBattleDotsFromEvents } from '@/lib/battle/getActiveBattleDotsFromEvents'
import { minimalBattleEvent } from '../../helpers/minimalBattleTask'

describe('getActiveBattleDotsFromEvents', () => {
  it('keeps remaining ticks after some pulses have already landed', () => {
    const dots = getActiveBattleDotsFromEvents({
      events: [
        minimalBattleEvent({
          at: 0,
          kind: 'dotApply',
          skillId: 'ignite',
          damage: 0,
          dotExpiresAt: 12_000,
        }),
        minimalBattleEvent({
          at: 3_000,
          kind: 'dotTick',
          skillId: 'ignite',
          damage: 4,
          dotExpiresAt: 12_000,
        }),
      ],
      nowMs: 4_000,
      battleIndex: 0,
      skillsById: defaultSkillsById,
    })

    expect(dots).toHaveLength(1)
    expect(dots[0]?.nextTickIndex).toBe(2)
    expect(dots[0]?.expiresAt).toBe(12_000)
  })
})
