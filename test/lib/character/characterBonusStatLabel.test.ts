import { describe, expect, it } from 'vitest'
import { characterBonusStatLabel } from '@/lib/character/characterBonusStatLabel'
import { characterBonusStatIds } from '@/lib/character/characterBonusStatIds'

describe('characterBonusStatLabel', () => {
  it('returns a label for every bonus stat id', () => {
    for (const statId of characterBonusStatIds) {
      expect(characterBonusStatLabel(statId).length).toBeGreaterThan(0)
    }
  })

  it('uses title-case style for combat stats', () => {
    expect(characterBonusStatLabel('critDamage')).toBe('Critical Damage')
    expect(characterBonusStatLabel('critRate')).toBe('Crit Rate')
  })
})