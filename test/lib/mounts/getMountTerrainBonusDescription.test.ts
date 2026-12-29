import { describe, expect, it } from 'vitest'
import { getMountTerrainBonusDescription } from '@/lib/mounts/getMountTerrainBonusDescription'
import type { Mount } from '@/types/mounts/mount'

const baseMount: Mount = {
  id: 'test',
  name: 'Test',
  icon: 'test',
  type: 'grass',
  speedIncreasePercent: 50,
}

describe('getMountTerrainBonusDescription', () => {
  it('describes general mounts without naming terrains', () => {
    expect(
      getMountTerrainBonusDescription({
        ...baseMount,
        type: 'general',
        speedIncreasePercent: 40,
      }),
    ).toBe('Increases travel speed by 40%.')
  })

  it('describes specialist terrain bonuses', () => {
    expect(getMountTerrainBonusDescription(baseMount)).toBe(
      'Increases travel speed on grass by 50%.',
    )
  })

  it('mentions sea traversal for swim mounts', () => {
    expect(
      getMountTerrainBonusDescription({
        ...baseMount,
        type: 'sea',
        speedIncreasePercent: 70,
      }),
    ).toContain('sea terrain')
  })

  it('mentions flying for mountain mounts', () => {
    expect(
      getMountTerrainBonusDescription({
        ...baseMount,
        type: 'mountain',
        speedIncreasePercent: 60,
      }),
    ).toContain('mountain terrain')
  })
})