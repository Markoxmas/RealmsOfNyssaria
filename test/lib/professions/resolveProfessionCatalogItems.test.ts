import { describe, expect, it } from 'vitest'
import { defaultItemsById } from '@/config/default/loaders/items'
import { defaultProfessionsById } from '@/config/default/loaders/professions'
import { resolveProfessionCatalogItems } from '@/lib/professions/resolveProfessionCatalogItems'

describe('resolveProfessionCatalogItems', () => {
  it('resolves gather items listed on a gather profession', () => {
    const woodcutting = defaultProfessionsById.woodcutting
    const items = resolveProfessionCatalogItems(woodcutting, defaultItemsById)

    expect(items.map((item) => item.id)).toContain('palm-log')
    expect(items[0]?.duration).toBeGreaterThan(0)
  })

  it('skips non-gather items on the profession list', () => {
    const smithing = defaultProfessionsById.smithing
    const items = resolveProfessionCatalogItems(smithing, defaultItemsById)

    expect(items).toEqual([])
  })
})
