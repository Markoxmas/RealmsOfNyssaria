import { describe, expect, it } from 'vitest'
import { damageTypeLabel } from '@/lib/character/damageTypeLabel'

describe('damageTypeLabel', () => {
  it('returns display labels for damage types', () => {
    expect(damageTypeLabel('physical')).toBe('Physical')
    expect(damageTypeLabel('magical')).toBe('Magical')
  })
})
