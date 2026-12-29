import { describe, expect, it } from 'vitest'
import { defaultMountsById, defaultMountsConfig } from '@/config/default/loaders/mounts'

describe('default mounts loader', () => {
  it('loads one mount per type', () => {
    expect(defaultMountsConfig.mounts).toHaveLength(6)
    expect(defaultMountsConfig.mounts.map((mount) => mount.type).sort()).toEqual([
      'desert',
      'general',
      'grass',
      'mountain',
      'sea',
      'swamp',
    ])
  })

  it('indexes mounts by id', () => {
    expect(defaultMountsById['cloudwing-drake']?.name).toBe('Cloudwing Drake')
    expect(defaultMountsById['tidefin-seahorse']?.type).toBe('sea')
  })
})