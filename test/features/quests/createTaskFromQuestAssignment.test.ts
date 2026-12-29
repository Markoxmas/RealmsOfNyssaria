import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createTaskFromQuestAssignment } from '@/features/quests/createTaskFromQuestAssignment'
import { questAccepted } from '@/features/quests/questAccepted'
import { inventoryItemsAdded } from '@/features/inventory/inventorySlice'
import { createAppTestStore, runAppThunkOnStore } from '../../helpers/createAppTestStore'

describe('createTaskFromQuestAssignment', () => {
  let uuidCounter = 0

  beforeEach(() => {
    uuidCounter = 0
    vi.spyOn(Date, 'now').mockReturnValue(1000)
    vi.spyOn(crypto, 'randomUUID').mockImplementation(
      () => `quest-task-${++uuidCounter}` as ReturnType<Crypto['randomUUID']>,
    )
    vi.spyOn(Math, 'random').mockReturnValue(0.5)
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('queues a battle task for a kill assignment', () => {
    const store = createAppTestStore()
    store.dispatch(questAccepted({ questId: 'pirate-trouble' }))

    const queued = runAppThunkOnStore(
      store,
      createTaskFromQuestAssignment({ questId: 'pirate-trouble', assignmentIndex: 0 }),
    )

    expect(queued).toBe(true)
    expect(store.getState().tasks.items[0]?.kind).toBe('travel')
    expect(store.getState().tasks.items[1]?.kind).toBe('battle')
  })

  it('queues a gather task for a gather assignment', () => {
    const store = createAppTestStore()
    store.dispatch(questAccepted({ questId: 'timber-for-the-jetty' }))

    const queued = runAppThunkOnStore(
      store,
      createTaskFromQuestAssignment({ questId: 'timber-for-the-jetty', assignmentIndex: 0 }),
    )

    expect(queued).toBe(true)
    expect(store.getState().tasks.items[0]?.kind).toBe('gather')
  })

  it('queues a craft task for a craft assignment when materials are available', () => {
    const store = createAppTestStore()
    store.dispatch(questAccepted({ questId: 'forge-the-bars' }))
    store.dispatch(inventoryItemsAdded({ itemId: 'sand-ore', amount: 10 }))

    const queued = runAppThunkOnStore(
      store,
      createTaskFromQuestAssignment({ questId: 'forge-the-bars', assignmentIndex: 0 }),
    )

    expect(queued).toBe(true)
    expect(store.getState().tasks.items[0]?.kind).toBe('craft')
  })

  it('queues a battle task with collectUntil for a collect assignment', () => {
    const store = createAppTestStore()
    store.dispatch(questAccepted({ questId: 'monkey-tokens' }))
    store.dispatch(inventoryItemsAdded({ itemId: 'monkey-token', amount: 2 }))

    const queued = runAppThunkOnStore(
      store,
      createTaskFromQuestAssignment({ questId: 'monkey-tokens', assignmentIndex: 0 }),
    )

    expect(queued).toBe(true)
    expect(store.getState().tasks.items[0]?.kind).toBe('travel')
    const task = store.getState().tasks.items[1]
    expect(task?.kind).toBe('battle')
    if (task?.kind === 'battle') {
      expect(task.collectGoal?.itemId).toBe('monkey-token')
      expect(task.collectGoal?.inventoryBaseline).toBe(2)
    }
  })

  it('returns false when the quest is not accepted', () => {
    const store = createAppTestStore()

    const queued = runAppThunkOnStore(
      store,
      createTaskFromQuestAssignment({ questId: 'pirate-trouble', assignmentIndex: 0 }),
    )

    expect(queued).toBe(false)
    expect(store.getState().tasks.items).toHaveLength(0)
  })
})
