import { describe, expect, it } from 'vitest'
import { getMountAssetUrl } from '@/lib/mounts/getMountAssetUrl'

describe('getMountAssetUrl', () => {
  it('builds a jpeg path from icon basename', () => {
    expect(getMountAssetUrl({ icon: 'steadfast-courser' })).toBe(
      '/assets/mounts/steadfast-courser.jpeg',
    )
  })

  it('preserves an explicit image extension', () => {
    expect(getMountAssetUrl({ icon: 'steadfast-courser.jpeg' })).toBe(
      '/assets/mounts/steadfast-courser.jpeg',
    )
  })
})