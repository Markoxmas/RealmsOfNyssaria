import { describe, expect, it } from 'vitest'
import { defaultItemsById } from '@/config/default/loaders/items'
import { defaultProfessionsConfig } from '@/config/default/loaders/professions'
import { resolveProfessionGatherGroups } from '@/lib/professions/resolveProfessionGatherGroups'

describe('resolveProfessionGatherGroups', () => {
  it('groups place item ids under matching gather professions', () => {
    const groups = resolveProfessionGatherGroups(
      ['palm-log', 'sand-ore'],
      defaultProfessionsConfig.professions,
      defaultItemsById,
    )

    expect(groups.length).toBeGreaterThan(0)
    expect(groups.some((g) => g.profession.id === 'woodcutting')).toBe(true)
    expect(groups.some((g) => g.items.some((i) => i.id === 'palm-log'))).toBe(true)
  })

  it('omits professions with no matching gather items on the place', () => {
    const groups = resolveProfessionGatherGroups(
      ['sand-bar'],
      defaultProfessionsConfig.professions,
      defaultItemsById,
    )

    expect(groups).toEqual([])
  })
})
