import { describe, expect, it } from 'vitest'
import { applySkillLoadoutDrop } from '@/lib/skills/applySkillLoadoutDrop'
import { createEmptySkillLoadout } from '@/lib/skills/createEmptySkillLoadout'
import type { SkillLoadout } from '@/types/skills/skillLoadout'

describe('applySkillLoadoutDrop', () => {
  it('places a catalog skill in the leftmost empty slot when dropped on the bar', () => {
    const next = applySkillLoadoutDrop(createEmptySkillLoadout(), { source: 'catalog', skillId: 'ignite' }, {
      kind: 'bar',
    })

    expect(next).toEqual(['ignite', null, null, null, null])
  })

  it('assigns a catalog skill to a specific slot and removes duplicates', () => {
    const loadout: SkillLoadout = ['ignite', null, null, null, null]
    const next = applySkillLoadoutDrop(loadout, { source: 'catalog', skillId: 'ignite' }, {
      kind: 'slot',
      slotIndex: 3,
    })

    expect(next).toEqual([null, null, null, 'ignite', null])
  })

  it('swaps two filled loadout slots', () => {
    const loadout: SkillLoadout = ['ignite', 'rend', null, null, null]
    const next = applySkillLoadoutDrop(
      loadout,
      { source: 'loadout', skillId: 'ignite', slotIndex: 0 },
      { kind: 'slot', slotIndex: 1 },
    )

    expect(next).toEqual(['rend', 'ignite', null, null, null])
  })

  it('moves a loadout skill into an empty slot', () => {
    const loadout: SkillLoadout = ['ignite', null, 'rend', null, null]
    const next = applySkillLoadoutDrop(
      loadout,
      { source: 'loadout', skillId: 'ignite', slotIndex: 0 },
      { kind: 'slot', slotIndex: 1 },
    )

    expect(next).toEqual([null, 'ignite', 'rend', null, null])
  })
})