import { describe, expect, it } from 'vitest'
import mapReducer, {
  partEntered,
  selectMapCol,
  selectMapRow,
} from '@/features/map/mapSlice'

describe('mapReducer', () => {
  describe('partEntered', () => {
    it('sets row and col on the map state', () => {
      const next = mapReducer(undefined, partEntered({ row: 3, col: 7 }))

      expect(next).toEqual({ row: 3, col: 7 })
    })
  })
})

describe('selectMapRow', () => {
  it('returns row from root state', () => {
    const root = { map: { row: 2, col: 4 } }

    expect(selectMapRow(root)).toBe(2)
  })
})

describe('selectMapCol', () => {
  it('returns col from root state', () => {
    const root = { map: { row: 2, col: 4 } }

    expect(selectMapCol(root)).toBe(4)
  })
})
