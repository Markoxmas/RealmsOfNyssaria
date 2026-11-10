import { describe, expect, it } from 'vitest'
import { applyDefenseMitigation } from '@/lib/battle/applyDefenseMitigation'

describe('applyDefenseMitigation', () => {
  it('returns full damage when defense is zero', () => {
    expect(applyDefenseMitigation(100, 0)).toBe(100)
  })

  it('halves effective damage at 100 defense', () => {
    expect(applyDefenseMitigation(100, 100)).toBe(50)
  })

  it('treats negative defense as zero', () => {
    expect(applyDefenseMitigation(80, -10)).toBe(80)
  })
})
