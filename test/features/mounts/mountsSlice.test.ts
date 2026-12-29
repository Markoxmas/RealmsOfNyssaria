import { describe, expect, it } from 'vitest'
import { defaultMountsConfig } from '@/config/default/loaders/mounts'
import mountsReducer, {
  mountUnlocked,
  selectIsMountOwned,
  selectOwnedMountIds,
  selectOwnedMounts,
} from '@/features/mounts/mountsSlice'
import { createInitialMountsState } from '@/lib/mounts/createInitialMountsState'

describe('mountsReducer', () => {
  it('starts with every configured mount owned for testing', () => {
    const state = createInitialMountsState()

    expect(state.ownedMountIds).toHaveLength(defaultMountsConfig.mounts.length)
  })

  it('adds a mount when mountUnlocked is dispatched', () => {
    const initial = { ownedMountIds: [] as string[] }
    const next = mountsReducer(initial, mountUnlocked({ mountId: 'steadfast-courser' }))

    expect(next.ownedMountIds).toEqual(['steadfast-courser'])
  })

  it('ignores duplicate or unknown unlocks', () => {
    const initial = { ownedMountIds: ['steadfast-courser'] }
    const afterUnknown = mountsReducer(initial, mountUnlocked({ mountId: 'not-a-mount' }))
    const afterDuplicate = mountsReducer(initial, mountUnlocked({ mountId: 'steadfast-courser' }))

    expect(afterUnknown.ownedMountIds).toEqual(['steadfast-courser'])
    expect(afterDuplicate.ownedMountIds).toEqual(['steadfast-courser'])
  })
})

describe('mount selectors', () => {
  const state = {
    mounts: { ownedMountIds: ['steadfast-courser', 'bog-walker'] },
  }

  it('selectOwnedMountIds returns stored ids', () => {
    expect(selectOwnedMountIds(state)).toEqual(['steadfast-courser', 'bog-walker'])
  })

  it('selectIsMountOwned reflects membership', () => {
    expect(selectIsMountOwned(state, 'bog-walker')).toBe(true)
    expect(selectIsMountOwned(state, 'dune-strider')).toBe(false)
  })

  it('selectOwnedMounts resolves config mounts in unlock order', () => {
    expect(selectOwnedMounts(state).map((mount) => mount.id)).toEqual([
      'steadfast-courser',
      'bog-walker',
    ])
  })
})