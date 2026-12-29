import { describe, expect, it } from 'vitest'
import { getCharacterPortraitUrl } from '@/lib/character/getCharacterPortraitUrl'

describe('getCharacterPortraitUrl', () => {
  it('appends .png when the image id has no extension', () => {
    expect(getCharacterPortraitUrl('female-mage-512')).toBe(
      '/assets/characters/female-mage-512.png',
    )
  })

  it('uses the path as-is when an extension is present', () => {
    expect(getCharacterPortraitUrl('hero.png')).toBe('/assets/characters/hero.png')
  })
})