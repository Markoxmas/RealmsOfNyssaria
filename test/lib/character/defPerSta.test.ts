import { describe, expect, it } from 'vitest'
import { defPerSta } from '@/lib/character/defPerSta'

describe('defPerSta', () => {
  it('defines defense granted per STA point', () => {
    expect(defPerSta).toBe(1)
  })
})
