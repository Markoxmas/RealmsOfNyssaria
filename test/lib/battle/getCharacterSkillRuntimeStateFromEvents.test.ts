import { describe, expect, it } from 'vitest'
import { defaultSkillsById, defaultSkillsConfig } from '@/config/default/loaders/skills'
import { getCharacterSkillRuntimeStateFromEvents } from '@/lib/battle/getCharacterSkillRuntimeStateFromEvents'
import { minimalBattleEvent } from '../../helpers/minimalBattleTask'

describe('getCharacterSkillRuntimeStateFromEvents', () => {
  it('restores physical skill cooldown and global cooldown from earlier hits', () => {
    const state = getCharacterSkillRuntimeStateFromEvents({
      events: [
        minimalBattleEvent({
          at: 1_000,
          kind: 'hit',
          skillId: 'venom-cut',
        }),
      ],
      nowMs: 2_000,
      skillsById: defaultSkillsById,
      globalCooldownMs: defaultSkillsConfig.globalCooldownMs,
    })

    expect(state.skillReadyAtById['venom-cut']).toBe(7_000)
    expect(state.gcdReadyAt).toBe(2_000)
  })
})
