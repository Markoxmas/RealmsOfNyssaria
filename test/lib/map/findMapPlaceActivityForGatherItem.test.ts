import { describe, expect, it } from 'vitest'
import { findMapPlaceActivityForGatherItem } from '@/lib/map/findMapPlaceActivityForGatherItem'

describe('findMapPlaceActivityForGatherItem', () => {
  it('returns a gather place for palm logs', () => {
    expect(findMapPlaceActivityForGatherItem('palm-log')).toEqual({
      partId: 'verdant-marches',
      row: 2,
      col: 3,
      placeName: 'Palm Forest',
    })
  })

  it('returns undefined for an unknown item', () => {
    expect(findMapPlaceActivityForGatherItem('not-an-item')).toBeUndefined()
  })
})