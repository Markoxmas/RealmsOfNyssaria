import { describe, expect, it } from 'vitest'
import { maxBattleEvents } from '@/lib/battle/maxBattleEvents'

describe('maxBattleEvents', () => {
  it('is a positive cap on simulated attack events per fight', () => {
    expect(maxBattleEvents).toBe(1000)
  })
})
