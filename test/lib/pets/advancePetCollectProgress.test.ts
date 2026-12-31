import { describe, expect, it } from 'vitest'
import { defaultPetsById } from '@/config/default/loaders/pets'
import { advancePetCollectProgress } from '@/lib/pets/advancePetCollectProgress'

describe('advancePetCollectProgress', () => {
  const mossAbility = defaultPetsById['moss-gatherer']?.abilities.find((a) => a.id === 'herb-scout')
  const beetleAbility = defaultPetsById['iron-beetle']?.abilities.find((a) => a.id === 'scrap-dig')
  const mossIntervalMs =
    mossAbility?.type === 'collect' ? mossAbility.intervalMs : 5_000
  const beetleIntervalMs =
    beetleAbility?.type === 'collect' ? beetleAbility.intervalMs : 3_000
  const taskStartedAtMs = 1_000_000

  it('rolls loot for each completed interval and advances the cycle anchor', () => {
    const result = advancePetCollectProgress({
      activeCollectTasksByPetId: {
        'moss-gatherer': {
          petId: 'moss-gatherer',
          abilityId: 'herb-scout',
          taskStartedAtMs,
          cycleStartedAtMs: taskStartedAtMs,
        },
      },
      pendingCollectLoot: {},
      nowMs: taskStartedAtMs + mossIntervalMs * 2 + 1,
      petsById: defaultPetsById,
      nextRandom: () => 0,
    })

    expect(result.intervalsCompleted).toBe(2)
    expect(result.pendingCollectLoot['palm-log']).toBe(2)
    expect(result.activeCollectTasksByPetId['moss-gatherer']?.cycleStartedAtMs).toBe(
      taskStartedAtMs + mossIntervalMs * 2,
    )
  })

  it('does nothing when the interval has not elapsed', () => {
    const result = advancePetCollectProgress({
      activeCollectTasksByPetId: {
        'iron-beetle': {
          petId: 'iron-beetle',
          abilityId: 'scrap-dig',
          taskStartedAtMs,
          cycleStartedAtMs: taskStartedAtMs,
        },
      },
      pendingCollectLoot: {},
      nowMs: taskStartedAtMs + beetleIntervalMs - 1,
      petsById: defaultPetsById,
      nextRandom: () => 0,
    })

    expect(result.intervalsCompleted).toBe(0)
    expect(result.pendingCollectLoot).toEqual({})
  })
})