import { describe, expect, it } from 'vitest'
import { getMonsterPortraitUrl } from '@/lib/monsters/getMonsterPortraitUrl'

describe('getMonsterPortraitUrl', () => {
  it('appends .png when the image id has no extension', () => {
    expect(getMonsterPortraitUrl('monkey-monster-512')).toBe(
      '/assets/monsters/monkey-monster-512.png',
    )
  })
})