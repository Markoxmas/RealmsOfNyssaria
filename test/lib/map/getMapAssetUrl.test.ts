import { describe, expect, it } from 'vitest'
import { getMapAssetUrl } from '@/lib/map/getMapAssetUrl'

describe('getMapAssetUrl', () => {
  it('builds the png path under map assets', () => {
    expect(getMapAssetUrl('palm-beach')).toBe('/assets/mapAssets/palm-beach.png')
  })
})
