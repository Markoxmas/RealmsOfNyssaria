import { describe, expect, it } from 'vitest'
import { getBuffedBattleCombatant } from '@/lib/battle/getBuffedBattleCombatant'
import { createTestBattleCharacter } from '../../helpers/createTestBattleCharacter'

describe('getBuffedBattleCombatant', () => {
  it('applies flat then percent modifiers from active buffs', () => {
    const combatant = getBuffedBattleCombatant({
      base: createTestBattleCharacter({
        atk: 100,
        scalingStr: 40,
      }),
      buffs: [
        {
          skillId: 'battle-shout',
          source: 'character',
          target: 'character',
          appliedAt: 0,
          expiresAt: 30_000,
          affectedStats: [
            { stat: 'str', amount: 5 },
            { stat: 'atk', amount: 0.1 },
          ],
        },
      ],
      target: 'character',
      nowMs: 1_000,
    })

    expect(combatant.scalingStr).toBe(45)
    expect(combatant.atk).toBeCloseTo(110)
  })

  it('ignores buffs that target the other combatant or have expired', () => {
    const combatant = getBuffedBattleCombatant({
      base: createTestBattleCharacter({ def: 50 }),
      buffs: [
        {
          skillId: 'curse-of-weakness',
          source: 'character',
          target: 'monster',
          appliedAt: 0,
          expiresAt: 15_000,
          affectedStats: [{ stat: 'def', amount: -0.15 }],
        },
        {
          skillId: 'battle-shout',
          source: 'character',
          target: 'character',
          appliedAt: 0,
          expiresAt: 1_000,
          affectedStats: [{ stat: 'atk', amount: 0.1 }],
        },
      ],
      target: 'character',
      nowMs: 1_000,
    })

    expect(combatant.def).toBe(50)
    expect(combatant.atk).toBe(500)
  })
})
