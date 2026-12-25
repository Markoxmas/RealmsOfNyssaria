import { describe, expect, it } from 'vitest'
import { defaultSkillsById } from '@/config/default/loaders/skills'
import { getBattleDotPlaybackState } from '@/lib/battle/getBattleDotPlaybackState'
import { minimalBattleEvent } from '../../helpers/minimalBattleTask'

describe('getBattleDotPlaybackState', () => {
  it('shows a character DoT on the monster with remaining duration', () => {
    const playback = getBattleDotPlaybackState({
      events: [
        minimalBattleEvent({
          at: 1_000,
          kind: 'dotApply',
          skillId: 'ignite',
          damage: 0,
          dotExpiresAt: 13_000,
        }),
      ],
      nowMs: 4_000,
      battleIndex: 0,
      skillsById: defaultSkillsById,
      isComplete: false,
      isBetweenBattles: false,
    })

    expect(playback.monsterDots).toHaveLength(1)
    expect(playback.monsterDots[0]?.skillId).toBe('ignite')
    expect(playback.monsterDots[0]?.remainingMs).toBe(9_000)
    expect(playback.characterDots).toHaveLength(0)
  })

  it('hides DoTs between kills', () => {
    const playback = getBattleDotPlaybackState({
      events: [
        minimalBattleEvent({
          at: 1_000,
          kind: 'dotApply',
          skillId: 'ignite',
          damage: 0,
          dotExpiresAt: 13_000,
        }),
      ],
      nowMs: 4_000,
      battleIndex: 1,
      skillsById: defaultSkillsById,
      isComplete: false,
      isBetweenBattles: true,
    })

    expect(playback.monsterDots).toHaveLength(0)
  })
})
