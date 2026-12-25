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

  it('keeps the character busy until a channel ends', () => {
    const state = getCharacterSkillRuntimeStateFromEvents({
      events: [
        minimalBattleEvent({
          at: 1_000,
          kind: 'castStart',
          skillId: 'blizzard',
          damage: 0,
          castEndsAt: 11_000,
        }),
      ],
      nowMs: 4_000,
      skillsById: defaultSkillsById,
      globalCooldownMs: defaultSkillsConfig.globalCooldownMs,
    })

    expect(state.busyUntil).toBe(11_000)
    expect(state.skillReadyAtById.blizzard).toBe(1_000)
  })

  it('starts a global cooldown from a buff apply and keeps the self-buff', () => {
    const state = getCharacterSkillRuntimeStateFromEvents({
      events: [
        minimalBattleEvent({
          at: 1_000,
          kind: 'buffApply',
          skillId: 'battle-shout',
          damage: 0,
          buffExpiresAt: 31_000,
        }),
      ],
      nowMs: 2_000,
      skillsById: defaultSkillsById,
      globalCooldownMs: defaultSkillsConfig.globalCooldownMs,
    })

    expect(state.gcdReadyAt).toBe(2_000)
    expect(state.activeBuffs?.[0]?.skillId).toBe('battle-shout')
    expect(state.activeBuffs?.[0]?.expiresAt).toBe(31_000)
  })
})
