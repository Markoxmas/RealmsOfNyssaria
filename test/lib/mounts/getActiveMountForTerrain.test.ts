import { describe, expect, it } from 'vitest'
import { defaultMountsById } from '@/config/default/loaders/mounts'
import { getActiveMountForTerrain } from '@/lib/mounts/getActiveMountForTerrain'
import { getMountSpeedIncreasePercentForTerrain } from '@/lib/mounts/getMountSpeedIncreasePercentForTerrain'
import type { Mount } from '@/types/mounts/mount'

const general = defaultMountsById['steadfast-courser']
const swamp = defaultMountsById['bog-walker']
const sea = defaultMountsById['tidefin-seahorse']

function mounts(...candidates: Array<Mount | undefined>): Mount[] {
  return candidates.filter((mount): mount is Mount => mount !== undefined)
}

describe('getActiveMountForTerrain', () => {
  it('uses the general mount on road when no stronger specialist applies', () => {
    expect(getActiveMountForTerrain('road', mounts(general, swamp))?.id).toBe(
      'steadfast-courser',
    )
  })

  it('uses the general mount on swamp when its bonus beats the specialist', () => {
    expect(getActiveMountForTerrain('swamp', mounts(general, swamp))?.id).toBe('steadfast-courser')
  })

  it('uses the sea mount on sea tiles', () => {
    expect(getActiveMountForTerrain('sea', mounts(general, sea))?.id).toBe('tidefin-seahorse')
  })
})

describe('getMountSpeedIncreasePercentForTerrain', () => {
  it('returns the higher of general and specialist bonuses on swamp', () => {
    expect(getMountSpeedIncreasePercentForTerrain('swamp', mounts(general, swamp))).toBe(
      general?.speedIncreasePercent,
    )
  })
})
