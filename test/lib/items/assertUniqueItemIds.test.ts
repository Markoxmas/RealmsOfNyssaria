import { describe, expect, it } from 'vitest'
import { assertUniqueItemIds } from '@/lib/items/assertUniqueItemIds'

describe('assertUniqueItemIds', () => {
  it('does not throw when ids are unique', () => {
    expect(() => assertUniqueItemIds(['a', 'b'], 'Test')).not.toThrow()
  })

  it('throws with the label when ids repeat', () => {
    expect(() => assertUniqueItemIds(['a', 'a'], 'Pack')).toThrow('Pack item ids must be unique.')
  })
})
