import { describe, expect, it } from 'vitest'
import { defaultSkinsById, defaultSkinsConfig } from '@/config/default/loaders/skins'

describe('default skins loader', () => {
  it('loads configured skins', () => {
    expect(defaultSkinsConfig.skins).toHaveLength(1)
    expect(defaultSkinsById['female-mage-geared']?.image).toBe('female-mage-geared-512')
  })
})