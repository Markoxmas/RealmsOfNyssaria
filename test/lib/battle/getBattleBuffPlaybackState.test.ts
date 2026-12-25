import { describe, expect, it } from 'vitest'
import { defaultSkillsById } from '@/config/default/loaders/skills'
import { getBattleBuffPlaybackState } from '@/lib/battle/getBattleBuffPlaybackState'
import { minimalBattleEvent } from '../../helpers/minimalBattleTask'

describe('getBattleBuffPlaybackState', () => {
  it('shows a self-buff on the character while it is active', () => {
    const playback = getBattleBuffPlaybackState({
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
      skillsById: defaultSkillsById,
      isComplete: false,
      isBetweenBattles: false,
    })

    expect(playback.characterBuffs[0]?.skillId).toBe('battle-shout')
    expect(playback.characterBuffs[0]?.remainingMs).toBe(26_000)
    expect(playback.monsterBuffs).toHaveLength(0)
  })

  it('shows an enemy debuff on the monster and keeps a self-buff between kills', () => {
    const playback = getBattleBuffPlaybackState({
      events: [
        minimalBattleEvent({
          at: 0,
          kind: 'buffApply',
          skillId: 'battle-shout',
          damage: 0,
          buffExpiresAt: 30_000,
        }),
        minimalBattleEvent({
          at: 1_000,
          kind: 'buffApply',
          skillId: 'curse-of-weakness',
          damage: 0,
          buffExpiresAt: 16_000,
        }),
      ],
      nowMs: 2_000,
      battleIndex: 1,
      skillsById: defaultSkillsById,
      isComplete: false,
      isBetweenBattles: true,
    })

    expect(playback.characterBuffs[0]?.skillId).toBe('battle-shout')
    expect(playback.monsterBuffs).toHaveLength(0)
  })
})
