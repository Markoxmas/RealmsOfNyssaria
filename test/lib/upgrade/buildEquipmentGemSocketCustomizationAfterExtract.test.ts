import { describe, expect, it } from 'vitest'
import { defaultItemsById } from '@/config/default/loaders/items'
import { buildEquipmentGemSocketCustomizationAfterExtract } from '@/lib/upgrade/buildEquipmentGemSocketCustomizationAfterExtract'

describe('buildEquipmentGemSocketCustomizationAfterExtract', () => {
  it('removes the gem at the socket index and packs remaining gems from the start', () => {
    const base = defaultItemsById.sword
    expect(base?.type).toBe('equipment')

    if (base?.type !== 'equipment') {
      return
    }

    const currentGems = ['garnet-of-strength', 'sapphire-of-focus', 'onyx-of-leech']
    const next = buildEquipmentGemSocketCustomizationAfterExtract(base, currentGems, 0)

    expect(next).toEqual(['sapphire-of-focus', 'onyx-of-leech'])
  })
})