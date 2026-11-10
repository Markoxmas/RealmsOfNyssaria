import { describe, expect, it } from 'vitest'
import { rollCriticalHit } from '@/lib/battle/rollCriticalHit'

describe('rollCriticalHit', () => {
  it('crits when random is below crit rate', () => {
    expect(rollCriticalHit({ critRate: 0.25, random: 0.24 })).toBe(true)
  })

  it('does not crit when random is at or above crit rate', () => {
    expect(rollCriticalHit({ critRate: 0.25, random: 0.25 })).toBe(false)
  })
})
