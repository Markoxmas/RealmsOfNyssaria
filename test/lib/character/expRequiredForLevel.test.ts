import { describe, expect, it } from 'vitest'
import { expRequiredForLevel } from '@/lib/character/expRequiredForLevel'

describe('expRequiredForLevel', () => {
  it('matches level-scaled base experience', () => {
    expect(expRequiredForLevel(100, 1.1, 1)).toBe(100)
    expect(expRequiredForLevel(100, 1.1, 2)).toBe(110)
  })
})
