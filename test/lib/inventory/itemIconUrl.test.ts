import { describe, expect, it } from 'vitest'
import { itemIconUrl } from '@/lib/inventory/itemIconUrl'

describe('itemIconUrl', () => {
  it('builds the public asset path for an item icon name', () => {
    expect(itemIconUrl('palmLog')).toBe('/assets/items/palmLog.png')
  })
})
