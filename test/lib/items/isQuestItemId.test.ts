import { describe, expect, it } from 'vitest'
import { isQuestItemId } from '@/lib/items/isQuestItemId'

describe('isQuestItemId', () => {
  it('returns true for quest items from mock config', () => {
    expect(isQuestItemId('monkey-token')).toBe(true)
  })

  it('returns false for profession and equipment ids', () => {
    expect(isQuestItemId('palm-log')).toBe(false)
    expect(isQuestItemId('helmet')).toBe(false)
    expect(isQuestItemId('missing-item')).toBe(false)
  })
})
