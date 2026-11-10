import { describe, expect, it } from 'vitest'
import { defaultMaxStack } from '@/lib/inventory/defaultMaxStack'

describe('defaultMaxStack', () => {
  it('is the default stack cap for items without maxStack', () => {
    expect(defaultMaxStack).toBe(9999)
  })
})
