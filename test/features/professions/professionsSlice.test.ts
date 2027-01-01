import { describe, expect, it } from 'vitest'
import professionsReducer, {
  selectProfessionLevel,
  selectProfessionProgress,
} from '@/features/professions/professionsSlice'
import { craftUnitsCompleted } from '@/features/tasks/craftUnitsCompleted'
import { gatherUnitsCompleted } from '@/features/tasks/gatherUnitsCompleted'

describe('professionsReducer', () => {
  describe('gatherUnitsCompleted', () => {
    it('applies woodcutting exp from gathered item exp and amount', () => {
      const state = professionsReducer(
        undefined,
        gatherUnitsCompleted({
          taskId: 'gather-1',
          itemId: 'palm-log',
          amount: 2,
        }),
      )

      expect(state.progressById.woodcutting).toEqual({ level: 2, exp: 0 })
    })
  })

  describe('craftUnitsCompleted', () => {
    it('applies smithing exp from the craft completion payload', () => {
      const state = professionsReducer(
        undefined,
        craftUnitsCompleted({
          taskId: 'craft-1',
          craftId: 'sand-bar',
          professionId: 'smithing',
          amount: 1,
          exp: 40,
          materials: [{ id: 'sand-ore', amount: 3 }],
          outputs: [{ id: 'sand-bar', amount: 1 }],
        }),
      )

      expect(state.progressById.smithing).toEqual({ level: 1, exp: 40 })
    })
  })
})

describe('selectProfessionProgress', () => {
  it('returns profession progress from root state', () => {
    const progress = { level: 3, exp: 12 }
    const root = { professions: { progressById: { mining: progress } } }

    expect(selectProfessionProgress(root, 'mining')).toBe(progress)
  })
})

describe('selectProfessionLevel', () => {
  it('returns profession level from root state', () => {
    const root = { professions: { progressById: { mining: { level: 7, exp: 0 } } } }

    expect(selectProfessionLevel(root, 'mining')).toBe(7)
  })

  it('returns level 1 when profession progress is missing', () => {
    const root = { professions: { progressById: {} } }

    expect(selectProfessionLevel(root, 'mining')).toBe(1)
  })
})
