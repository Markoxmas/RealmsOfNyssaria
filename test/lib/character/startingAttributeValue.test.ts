import { describe, expect, it } from 'vitest'
import { startingAttributeValue } from '@/lib/character/startingAttributeValue'

describe('startingAttributeValue', () => {
  it('matches the level-1 attribute baseline', () => {
    expect(startingAttributeValue).toBe(15)
  })
})
