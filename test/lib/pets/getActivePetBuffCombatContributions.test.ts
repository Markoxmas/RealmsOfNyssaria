import { describe, expect, it } from 'vitest'
import { defaultPetsById } from '@/config/default/loaders/pets'
import { getActivePetBuffCombatContributions } from '@/lib/pets/getActivePetBuffCombatContributions'
import { formatActivePetBuffAbilityKey } from '@/types/pets/activePetBuffAbilityKey'

describe('getActivePetBuffCombatContributions', () => {
  it('sums bonuses and ratings from active buff keys', () => {
    const keys = [
      formatActivePetBuffAbilityKey('ember-kit', 'ember-surge'),
      formatActivePetBuffAbilityKey('crystal-wisp', 'arcane-haste'),
    ]

    const { bonuses, ratings } = getActivePetBuffCombatContributions(keys, defaultPetsById)

    expect(bonuses.atkSpeed).toBeCloseTo(0.06)
    expect(ratings.haste).toBe(50)
  })
})