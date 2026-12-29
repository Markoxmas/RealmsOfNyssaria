import { describe, expect, it } from 'vitest'
import { findMapPlaceActivityForMonster } from '@/lib/map/findMapPlaceActivityForMonster'

describe('findMapPlaceActivityForMonster', () => {
  it('returns a battle place for pirates', () => {
    expect(findMapPlaceActivityForMonster('pirate')).toEqual({
      partId: 'empty-land',
      row: 5,
      col: 8,
      placeName: 'Pirate Cove',
    })
  })

  it('returns undefined for an unknown monster', () => {
    expect(findMapPlaceActivityForMonster('not-a-monster')).toBeUndefined()
  })
})