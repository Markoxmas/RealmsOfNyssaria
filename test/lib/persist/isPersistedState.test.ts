import { describe, expect, it } from 'vitest'
import { isPersistedState } from '@/lib/persist/isPersistedState'
import {
  minimalPersistedState,
  minimalPersistedStateWithBattleTask,
} from '../../helpers/minimalPersistedState'

describe('isPersistedState', () => {
  it('returns true for an empty persisted shape', () => {
    expect(isPersistedState(minimalPersistedState())).toBe(true)
  })

  it('returns true for map, tasks, quests, and bosses data', () => {
    expect(isPersistedState(minimalPersistedStateWithBattleTask())).toBe(true)
  })

  it('returns true when bosses is omitted for older saves', () => {
    const { bosses: _bosses, ...withoutBosses } = minimalPersistedStateWithBattleTask()
    expect(isPersistedState(withoutBosses)).toBe(true)
  })

  it('returns true when shops is omitted for older saves', () => {
    const { shops: _shops, ...withoutShops } = minimalPersistedStateWithBattleTask()
    expect(isPersistedState(withoutShops)).toBe(true)
  })

  it('returns true when skills is omitted for older saves', () => {
    const { skills: _skills, ...withoutSkills } = minimalPersistedStateWithBattleTask()
    expect(isPersistedState(withoutSkills)).toBe(true)
  })

  it('returns true when skill tree ranks are omitted for older saves', () => {
    expect(
      isPersistedState({
        ...minimalPersistedState(),
        skills: { loadout: [null, null, null, null, null] },
      }),
    ).toBe(true)
  })

  it('returns false when skills loadout has an invalid entry', () => {
    expect(
      isPersistedState({
        ...minimalPersistedState(),
        skills: { loadout: ['arcane-bolt', '', null, null, null] },
      }),
    ).toBe(false)
  })

  it('returns false for non-objects', () => {
    expect(isPersistedState(null)).toBe(false)
    expect(isPersistedState('state')).toBe(false)
  })

  it('returns false when map row is not an integer', () => {
    expect(
      isPersistedState({
        ...minimalPersistedState(),
        map: { row: 1.5, col: 0 },
      }),
    ).toBe(false)
  })

  it('returns false when a task item is invalid', () => {
    expect(
      isPersistedState({
        ...minimalPersistedState(),
        tasks: { items: [{ kind: 'gather', id: '' }] },
      }),
    ).toBe(false)
  })

  it('returns false when bosses has invalid timestamps', () => {
    expect(
      isPersistedState({
        ...minimalPersistedState(),
        bosses: { lastCreditedIntervalIndexById: { dragon: Number.NaN } },
      }),
    ).toBe(false)
  })
})
