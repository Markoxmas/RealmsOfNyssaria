import { describe, expect, it } from 'vitest'
import { atkPerPrimaryAttribute } from '@/lib/character/atkPerPrimaryAttribute'

describe('atkPerPrimaryAttribute', () => {
  it('defines attack granted per primary attribute point', () => {
    expect(atkPerPrimaryAttribute).toBe(2)
  })
})
