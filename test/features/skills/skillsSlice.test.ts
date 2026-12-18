import { describe, expect, it } from 'vitest'
import skillsReducer, { skillLoadoutDropped } from '@/features/skills/skillsSlice'

describe('skillsSlice', () => {
  it('stores loadout changes from drag events', () => {
    const state = skillsReducer(
      undefined,
      skillLoadoutDropped({
        drag: { source: 'catalog', skillId: 'arcane-bolt' },
        target: { kind: 'bar' },
      }),
    )

    expect(state.loadout[0]).toBe('arcane-bolt')
  })
})