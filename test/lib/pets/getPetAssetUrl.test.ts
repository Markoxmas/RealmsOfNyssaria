import { describe, expect, it } from 'vitest'
import { getPetAssetUrl } from '@/lib/pets/getPetAssetUrl'

describe('getPetAssetUrl', () => {
  it('appends .png when icon has no extension', () => {
    expect(
      getPetAssetUrl({
        id: 'ember-kit',
        name: 'Ember Kit',
        icon: 'ember-kit',
        ability: 'buff',
        description: 'Test',
      }),
    ).toBe('/assets/pets/ember-kit.png')
  })

  it('uses icon as-is when extension is present', () => {
    expect(
      getPetAssetUrl({
        id: 'ember-kit',
        name: 'Ember Kit',
        icon: 'ember-kit.png',
        ability: 'buff',
        description: 'Test',
      }),
    ).toBe('/assets/pets/ember-kit.png')
  })
})