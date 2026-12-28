import { describe, expect, it } from 'vitest'
import { defaultSkillsById } from '@/config/default/loaders/skills'
import { getBattleSkillPlaybackState } from '@/lib/battle/getBattleSkillPlaybackState'
import { minimalBattleEvent } from '../../helpers/minimalBattleTask'

const loadout = ['arcane-bolt', 'crushing-blow', null, null, null] as const

describe('getBattleSkillPlaybackState', () => {
  it('shows cast progress while a cast-start event is still in progress', () => {
    const playback = getBattleSkillPlaybackState({
      events: [
        minimalBattleEvent({
          at: 1_000,
          kind: 'castStart',
          skillId: 'arcane-bolt',
          castEndsAt: 4_000,
          damage: 0,
        }),
      ],
      nowMs: 2_500,
      battleIndex: 0,
      loadout: [...loadout],
      skillsById: defaultSkillsById,
      isComplete: false,
      isBetweenBattles: false,
    })

    expect(playback.casting?.skillName).toBe('Arcane Bolt')
    expect(playback.casting?.progress).toBeCloseTo(0.5)
    expect(playback.casting?.isChanneling).toBe(false)
    expect(playback.slots[0]?.isCasting).toBe(true)
  })

  it('keeps channel progress after a tick and marks the bar as channeling', () => {
    const playback = getBattleSkillPlaybackState({
      events: [
        minimalBattleEvent({
          at: 0,
          kind: 'castStart',
          skillId: 'blizzard',
          castEndsAt: 10_000,
          damage: 0,
        }),
        minimalBattleEvent({
          at: 2_500,
          kind: 'channelTick',
          skillId: 'blizzard',
          damage: 8,
        }),
      ],
      nowMs: 5_000,
      battleIndex: 0,
      loadout: ['blizzard', null, null, null, null],
      skillsById: defaultSkillsById,
      isComplete: false,
      isBetweenBattles: false,
    })

    expect(playback.casting?.skillName).toBe('Blizzard')
    expect(playback.casting?.isChanneling).toBe(true)
    expect(playback.casting?.progress).toBeCloseTo(0.5)
    expect(playback.slots[0]?.isCasting).toBe(true)
  })

  it('counts down physical skill cooldown from the hit time', () => {
    const playback = getBattleSkillPlaybackState({
      events: [
        minimalBattleEvent({
          at: 1_000,
          kind: 'hit',
          skillId: 'crushing-blow',
          damage: 20,
        }),
      ],
      nowMs: 2_200,
      battleIndex: 0,
      loadout: [...loadout],
      skillsById: defaultSkillsById,
      isComplete: false,
      isBetweenBattles: false,
    })

    expect(playback.slots[1]?.cooldownRemainingMs).toBe(3_800)
  })

  it('keeps physical skill cooldowns after the current fight ends', () => {
    const playback = getBattleSkillPlaybackState({
      events: [
        minimalBattleEvent({
          at: 1_000,
          battleIndex: 0,
          kind: 'hit',
          skillId: 'crushing-blow',
        }),
      ],
      nowMs: 1_500,
      battleIndex: 1,
      loadout: [...loadout],
      skillsById: defaultSkillsById,
      isComplete: false,
      isBetweenBattles: true,
    })

    expect(playback.casting).toBeNull()
    expect(playback.slots[1]?.cooldownRemainingMs).toBe(4_500)
  })

  it('does not show DoT duration on loadout slots when cooldown is zero', () => {
    const playback = getBattleSkillPlaybackState({
      events: [
        minimalBattleEvent({
          at: 0,
          kind: 'dotApply',
          skillId: 'ignite',
          damage: 0,
          dotExpiresAt: 12_000,
        }),
      ],
      nowMs: 3_000,
      battleIndex: 0,
      loadout: ['ignite', null, null, null, null],
      skillsById: defaultSkillsById,
      isComplete: false,
      isBetweenBattles: false,
    })

    expect(playback.slots[0]?.cooldownRemainingMs).toBe(0)
  })

  it('does not show buff duration on loadout slots when cooldown is zero', () => {
    const playback = getBattleSkillPlaybackState({
      events: [
        minimalBattleEvent({
          at: 0,
          kind: 'buffApply',
          skillId: 'battle-shout',
          damage: 0,
          buffExpiresAt: 30_000,
        }),
      ],
      nowMs: 4_000,
      battleIndex: 0,
      loadout: ['battle-shout', null, null, null, null],
      skillsById: defaultSkillsById,
      isComplete: false,
      isBetweenBattles: false,
    })

    expect(playback.slots[0]?.cooldownRemainingMs).toBe(0)
  })
})
