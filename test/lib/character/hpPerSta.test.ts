import { describe, expect, it } from 'vitest'
import { hpPerSta } from '@/lib/character/hpPerSta'

describe('hpPerSta', () => {
  it('defines max HP granted per STA point', () => {
    expect(hpPerSta).toBe(5)
  })
})
