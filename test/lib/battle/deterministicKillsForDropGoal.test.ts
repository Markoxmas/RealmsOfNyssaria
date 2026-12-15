import { describe, expect, it } from 'vitest'
import { deterministicKillsForDropGoal } from '@/lib/battle/deterministicKillsForDropGoal'

describe('deterministicKillsForDropGoal', () => {
  it('uses ceil(amount / dropRate) kills', () => {
    expect(deterministicKillsForDropGoal(6, 0.03)).toBe(200)
    expect(deterministicKillsForDropGoal(1, 0.25)).toBe(4)
  })
})