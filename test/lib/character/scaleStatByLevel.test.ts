import { describe, expect, it } from 'vitest'
import { scaleStatByLevel } from '@/lib/character/scaleStatByLevel'

describe('scaleStatByLevel', () => {
  it('returns rounded base at level 1', () => {
    expect(scaleStatByLevel(100, 1.1, 1)).toBe(100)
  })

  it('returns rounded base when level is below 1', () => {
    expect(scaleStatByLevel(50, 1.2, 0)).toBe(50)
  })

  it('applies geometric growth for higher levels', () => {
    expect(scaleStatByLevel(100, 1.1, 2)).toBe(110)
    expect(scaleStatByLevel(100, 1.1, 3)).toBe(121)
  })
})
