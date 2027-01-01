import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { defaultMonstersById } from '@/config/default/loaders/monsters'
import tasksReducer, {
  battleQueued,
  bossQueued,
  completedTaskDismissed,
  craftQueued,
  dungeonQueued,
  gatherQueued,
  selectTaskById,
  selectTasks,
} from '@/features/tasks/tasksSlice'
import { battleKillsCompleted } from '@/features/tasks/battleKillsCompleted'
import { battleLootCollected } from '@/features/tasks/battleLootCollected'
import { craftUnitsCompleted } from '@/features/tasks/craftUnitsCompleted'
import { gatherUnitsCompleted } from '@/features/tasks/gatherUnitsCompleted'
import { taskCancellationApplied } from '@/features/tasks/taskCancellationApplied'
import { applyTaskCancellationToQueue } from '@/lib/tasks/applyTaskCancellationToQueue'
import { getDungeonTotalFights } from '@/lib/dungeons/getDungeonTotalFights'
import { monsterToBattleCombatant } from '@/lib/battle/monsterToBattleCombatant'
import { createInitialCharacter } from '@/lib/character/createInitialCharacter'
import { defaultTestSkillLoadout } from '../../helpers/defaultTestSkillLoadout'
import { createTestBattleCharacter } from '../../helpers/createTestBattleCharacter'
import { defaultBattleQueueConsumableFields } from '../../helpers/defaultBattleQueueConsumableFields'

const testCharacter = createInitialCharacter()

const emptyTasksState = {
  items: [] as ReturnType<typeof selectTasks>,
  combatProfileFingerprint: '',
}

let uuidCounter = 0

beforeEach(() => {
  uuidCounter = 0
  vi.spyOn(crypto, 'randomUUID').mockImplementation(
    () => `task-id-${++uuidCounter}` as ReturnType<Crypto['randomUUID']>,
  )
  vi.spyOn(Math, 'random').mockReturnValue(0.5)
})

afterEach(() => {
  vi.restoreAllMocks()
})

function reduceTaskCancellation(
  state: ReturnType<typeof tasksReducer>,
  taskId: string,
  cancelledAt: number,
) {
  const cancellation = applyTaskCancellationToQueue({
    items: [...state.items],
    cancelTaskId: taskId,
    nowMs: cancelledAt,
    characterMapLocation: testCharacter.mapLocation,
    travelSpeed: testCharacter.travelSpeed,
    ownedMountIds: [],
    createId: () => crypto.randomUUID(),
  })
  if (!cancellation) {
    throw new Error('cancellation failed')
  }

  return tasksReducer(
    state,
    taskCancellationApplied({
      items: cancellation.items,
      cancelledAt,
      character: testCharacter,
      skillLoadout: defaultTestSkillLoadout(),
      ...defaultBattleQueueConsumableFields(),
      rescheduleFromIndex: cancellation.rescheduleFromIndex,
    }),
  )
}

describe('tasksReducer', () => {
  describe('gatherQueued', () => {
    it('appends gather tasks with duration-based start and end times', () => {
      const next = tasksReducer(
        emptyTasksState,
        gatherQueued({
          professionName: 'Woodcutting',
          queuedAt: 1_000,
          items: [
            {
              itemId: 'palm-log',
              itemName: 'Palm Log',
              amount: 3,
              durationMs: 1_000,
            },
          ],
        }),
      )

      expect(next.items).toHaveLength(1)
      const task = next.items[0]
      expect(task.kind).toBe('gather')
      if (task.kind !== 'gather') {
        return
      }

      expect(task.itemId).toBe('palm-log')
      expect(task.amount).toBe(3)
      expect(task.startedAt).toBe(1_000)
      expect(task.endsAt).toBe(4_000)
      expect(task.grantedAmount).toBe(0)
    })
  })

  describe('craftQueued', () => {
    it('appends craft tasks with duration-based start and end times', () => {
      const next = tasksReducer(
        emptyTasksState,
        craftQueued({
          professionId: 'smithing',
          professionName: 'Smithing',
          queuedAt: 2_000,
          items: [
            {
              craftId: 'sand-bar',
              craftName: 'Sand Bar',
              amount: 2,
              durationMs: 500,
              expPerCraft: 40,
              materials: [{ id: 'sand-ore', amount: 3 }],
              outputs: [{ id: 'sand-bar', amount: 1 }],
            },
          ],
        }),
      )

      expect(next.items).toHaveLength(1)
      const task = next.items[0]
      expect(task.kind).toBe('craft')
      if (task.kind !== 'craft') {
        return
      }

      expect(task.craftId).toBe('sand-bar')
      expect(task.professionId).toBe('smithing')
      expect(task.startedAt).toBe(2_000)
      expect(task.endsAt).toBe(3_000)
      expect(task.grantedAmount).toBe(0)
    })
  })

  describe('battleQueued', () => {
    it('appends a battle task when the character wins fights against the monster', () => {
      const monkey = defaultMonstersById.monkey

      const next = tasksReducer(
        emptyTasksState,
        battleQueued({
          characterName: 'Hero',
          characterTotalHp: 5000,
        characterTotalResource: 5000,
          character: createTestBattleCharacter(),
          estimationCharacter: testCharacter,
          skillLoadout: defaultTestSkillLoadout(),
          ...defaultBattleQueueConsumableFields(),
          queuedAt: 0,
          monsters: [
            {
              monsterId: monkey.id,
              monsterName: monkey.name,
              amount: 2,
              monster: monsterToBattleCombatant(monkey),
              monsterExp: monkey.exp,
              lowGold: monkey.lowGold,
              highGold: monkey.highGold,
              itemDrops: monkey.drops ?? [],
            },
          ],
        }),
      )

      expect(next.items).toHaveLength(1)
      const task = next.items[0]
      expect(task.kind).toBe('battle')
      if (task.kind !== 'battle') {
        return
      }

      expect(task.monsterId).toBe('monkey')
      expect(task.amount).toBe(2)
      expect(task.grantedKills).toBe(0)
      expect(task.startedAt).toBe(0)
      expect(task.endsAt).toBeGreaterThan(task.startedAt)
      expect(task.events.length).toBeGreaterThan(0)
    })

    it('prepends travel when the activity is at another tile', () => {
      const monkey = defaultMonstersById.monkey

      const next = tasksReducer(
        emptyTasksState,
        battleQueued({
          characterName: 'Hero',
          characterTotalHp: 5000,
        characterTotalResource: 5000,
          character: createTestBattleCharacter(),
          estimationCharacter: testCharacter,
          skillLoadout: defaultTestSkillLoadout(),
          ...defaultBattleQueueConsumableFields(),
          queuedAt: 1_000,
          travel: {
            characterMapLocation: { partId: 'verdant-marches', row: 2, col: 3 },
            travelSpeed: 10,
            activityLocation: {
              partId: 'verdant-marches',
              row: 4,
              col: 3,
              placeName: "Monkey's Hut",
            },
          },
          monsters: [
            {
              monsterId: monkey.id,
              monsterName: monkey.name,
              amount: 1,
              monster: monsterToBattleCombatant(monkey),
              monsterExp: monkey.exp,
              lowGold: monkey.lowGold,
              highGold: monkey.highGold,
              itemDrops: monkey.drops ?? [],
            },
          ],
        }),
      )

      expect(next.items).toHaveLength(2)
      expect(next.items[0].kind).toBe('travel')
      if (next.items[0].kind !== 'travel' || next.items[1].kind !== 'battle') {
        return
      }

      expect(next.items[0].distanceSquares).toBe(2)
      expect(next.items[0].endsAt - next.items[0].startedAt).toBe(2 * 60 * 1_000)
      expect(next.items[1].startedAt).toBe(next.items[0].endsAt)
    })
  })

  describe('dungeonQueued', () => {
    it('appends a dungeon task for the requested runs through the monster sequence', () => {
      const monkey = defaultMonstersById.monkey
      const pirate = defaultMonstersById.pirate

      const next = tasksReducer(
        emptyTasksState,
        dungeonQueued({
          characterName: 'Hero',
          characterTotalHp: 5000,
        characterTotalResource: 5000,
          character: createTestBattleCharacter(),
          estimationCharacter: testCharacter,
          skillLoadout: defaultTestSkillLoadout(),
          ...defaultBattleQueueConsumableFields(),
          queuedAt: 500,
          dungeons: [
            {
              dungeonId: 'castle-of-dungeons',
              dungeonName: 'Castle of Dungeons',
              amount: 1,
              sequence: [monkey, pirate],
            },
          ],
        }),
      )

      expect(next.items).toHaveLength(1)
      const task = next.items[0]
      expect(task.kind).toBe('dungeon')
      if (task.kind !== 'dungeon') {
        return
      }

      expect(task.dungeonId).toBe('castle-of-dungeons')
      expect(task.amount).toBe(1)
      expect(task.sequence).toHaveLength(2)
      expect(task.grantedKills).toBe(0)
      expect(task.startedAt).toBe(500)
      expect(task.endsAt).toBeGreaterThan(task.startedAt)
    })
  })

  describe('bossQueued', () => {
    it('appends a single boss task with respawn metadata', () => {
      const dragon = defaultMonstersById.dragon

      const next = tasksReducer(
        emptyTasksState,
        bossQueued({
          characterName: 'Hero',
          characterTotalHp: 5000,
        characterTotalResource: 5000,
          character: createTestBattleCharacter(),
          estimationCharacter: testCharacter,
          skillLoadout: defaultTestSkillLoadout(),
          ...defaultBattleQueueConsumableFields(),
          monsterId: dragon.id,
          monsterName: dragon.name,
          monster: monsterToBattleCombatant(dragon),
          monsterExp: dragon.exp,
          lowGold: dragon.lowGold,
          highGold: dragon.highGold,
          itemDrops: dragon.drops ?? [],
          respawnInterval: dragon.respawnInterval ?? { unit: 'hour', amount: 1 },
          queuedAt: 0,
        }),
      )

      expect(next.items).toHaveLength(1)
      const task = next.items[0]
      expect(task.kind).toBe('boss')
      if (task.kind !== 'boss') {
        return
      }

      expect(task.monsterId).toBe('dragon')
      expect(task.amount).toBe(1)
      expect(task.respawnInterval).toEqual({ unit: 'hour', amount: 1 })
      expect(task.grantedKills).toBe(0)
    })

    it('does not queue a second boss task for the same monster', () => {
      const dragon = defaultMonstersById.dragon
      const payload = {
        characterName: 'Hero',
        characterTotalHp: 5000,
        characterTotalResource: 5000,
        character: createTestBattleCharacter(),
        estimationCharacter: testCharacter,
        skillLoadout: defaultTestSkillLoadout(),
          ...defaultBattleQueueConsumableFields(),
        monsterId: dragon.id,
        monsterName: dragon.name,
        monster: monsterToBattleCombatant(dragon),
        monsterExp: dragon.exp,
        lowGold: dragon.lowGold,
        highGold: dragon.highGold,
        itemDrops: dragon.drops ?? [],
        respawnInterval: { unit: 'hour' as const, amount: 1 },
        queuedAt: 0,
      }

      let state = tasksReducer(emptyTasksState, bossQueued(payload))
      state = tasksReducer(state, bossQueued(payload))

      expect(state.items).toHaveLength(1)
      expect(state.items[0]?.kind).toBe('boss')
    })
  })

  describe('queue scheduling across task kinds', () => {
    it('chains gather, craft, and battle tasks so each starts when the previous ends', () => {
      const monkey = defaultMonstersById.monkey

      let state = tasksReducer(
        emptyTasksState,
        gatherQueued({
          professionName: 'Woodcutting',
          queuedAt: 0,
          items: [
            {
              itemId: 'palm-log',
              itemName: 'Palm Log',
              amount: 2,
              durationMs: 1_000,
            },
          ],
        }),
      )

      state = tasksReducer(
        state,
        craftQueued({
          professionId: 'smithing',
          professionName: 'Smithing',
          queuedAt: 0,
          items: [
            {
              craftId: 'sand-bar',
              craftName: 'Sand Bar',
              amount: 1,
              durationMs: 3_000,
              expPerCraft: 40,
              materials: [{ id: 'sand-ore', amount: 3 }],
              outputs: [{ id: 'sand-bar', amount: 1 }],
            },
          ],
        }),
      )

      state = tasksReducer(
        state,
        battleQueued({
          characterName: 'Hero',
          characterTotalHp: 5000,
        characterTotalResource: 5000,
          character: createTestBattleCharacter(),
          estimationCharacter: testCharacter,
          skillLoadout: defaultTestSkillLoadout(),
          ...defaultBattleQueueConsumableFields(),
          queuedAt: 0,
          monsters: [
            {
              monsterId: monkey.id,
              monsterName: monkey.name,
              amount: 1,
              monster: monsterToBattleCombatant(monkey),
              monsterExp: monkey.exp,
              lowGold: monkey.lowGold,
              highGold: monkey.highGold,
              itemDrops: monkey.drops ?? [],
            },
          ],
        }),
      )

      expect(state.items).toHaveLength(3)

      const gather = state.items[0]
      const craft = state.items[1]
      const battle = state.items[2]

      expect(gather?.kind).toBe('gather')
      expect(craft?.kind).toBe('craft')
      expect(battle?.kind).toBe('battle')

      if (gather?.kind !== 'gather' || craft?.kind !== 'craft' || battle?.kind !== 'battle') {
        return
      }

      expect(gather.startedAt).toBe(0)
      expect(gather.endsAt).toBe(2_000)
      expect(craft.startedAt).toBe(2_000)
      expect(craft.endsAt).toBe(5_000)
      expect(battle.startedAt).toBe(5_000)
      expect(battle.endsAt).toBeGreaterThan(5_000)
    })
  })

  describe('completedTaskDismissed', () => {
    it('removes only the dismissed task from the queue', () => {
      let state = tasksReducer(
        emptyTasksState,
        gatherQueued({
          professionName: 'Woodcutting',
          queuedAt: 0,
          items: [
            {
              itemId: 'palm-log',
              itemName: 'Palm Log',
              amount: 1,
              durationMs: 100,
            },
            {
              itemId: 'sand-ore',
              itemName: 'Sand Ore',
              amount: 1,
              durationMs: 100,
            },
          ],
        }),
      )

      const firstId = state.items[0]?.id
      const secondId = state.items[1]?.id
      expect(firstId).toBeDefined()
      expect(secondId).toBeDefined()

      state = tasksReducer(state, completedTaskDismissed({ taskId: firstId! }))

      expect(state.items).toHaveLength(1)
      expect(state.items[0]?.id).toBe(secondId)
    })
  })

  describe('taskCancellationApplied', () => {
    it('removes the task and reschedules later tasks from the cancel time', () => {
      let state = tasksReducer(
        emptyTasksState,
        gatherQueued({
          professionName: 'Woodcutting',
          queuedAt: 0,
          items: [
            {
              itemId: 'palm-log',
              itemName: 'Palm Log',
              amount: 1,
              durationMs: 1000,
            },
          ],
        }),
      )
      state = tasksReducer(
        state,
        gatherQueued({
          professionName: 'Mining',
          queuedAt: 0,
          items: [
            {
              itemId: 'sand-ore',
              itemName: 'Sand Ore',
              amount: 1,
              durationMs: 2000,
            },
          ],
        }),
      )

      const firstId = state.items[0]?.id
      expect(firstId).toBeDefined()
      if (firstId === undefined) {
        return
      }

      const secondBefore = state.items[1]
      expect(secondBefore?.kind).toBe('gather')
      if (secondBefore?.kind !== 'gather') {
        return
      }

      state = reduceTaskCancellation(state, firstId, 400)

      expect(state.items).toHaveLength(1)
      const shifted = state.items[0]
      expect(shifted?.kind).toBe('gather')
      if (shifted?.kind !== 'gather') {
        return
      }

      expect(shifted.startedAt).toBe(400)
      expect(shifted.endsAt).toBe(2400)
    })

    it('reschedules a waiting task to start at the cancel time when nothing is running', () => {
      let state = tasksReducer(
        emptyTasksState,
        gatherQueued({
          professionName: 'Woodcutting',
          queuedAt: 0,
          items: [
            {
              itemId: 'palm-log',
              itemName: 'Palm Log',
              amount: 1,
              durationMs: 1000,
            },
          ],
        }),
      )
      state = tasksReducer(
        state,
        gatherQueued({
          professionName: 'Mining',
          queuedAt: 0,
          items: [
            {
              itemId: 'sand-ore',
              itemName: 'Sand Ore',
              amount: 1,
              durationMs: 1500,
            },
          ],
        }),
      )

      const firstId = state.items[0]?.id
      const secondBefore = state.items[1]
      if (firstId === undefined || secondBefore?.kind !== 'gather') {
        return
      }

      state = reduceTaskCancellation(state, firstId, 0)

      const shifted = state.items[0]
      if (shifted?.kind !== 'gather') {
        return
      }

      expect(shifted.startedAt).toBe(0)
      expect(shifted.endsAt).toBe(1500)
    })

    it('re-simulates a queued battle after cancelling an earlier gather', () => {
      let state = tasksReducer(
        emptyTasksState,
        gatherQueued({
          professionName: 'Woodcutting',
          queuedAt: 0,
          items: [
            {
              itemId: 'palm-log',
              itemName: 'Palm Log',
              amount: 1,
              durationMs: 10_000,
            },
          ],
        }),
      )
      const monkey = defaultMonstersById.monkey
      state = tasksReducer(
        state,
        battleQueued({
          characterName: 'Hero',
          characterTotalHp: testCharacter.totalHp,
          characterTotalResource: testCharacter.totalResource,
          character: createTestBattleCharacter(),
          estimationCharacter: testCharacter,
          skillLoadout: defaultTestSkillLoadout(),
          ...defaultBattleQueueConsumableFields(),
          queuedAt: 0,
          monsters: [
            {
              monsterId: monkey.id,
              monsterName: monkey.name,
              amount: 1,
              monster: monsterToBattleCombatant(monkey),
              monsterExp: monkey.exp,
              lowGold: monkey.lowGold,
              highGold: monkey.highGold,
              itemDrops: monkey.drops ?? [],
            },
          ],
        }),
      )

      const gatherId = state.items[0]?.id
      const battleBefore = state.items[1]
      if (gatherId === undefined || battleBefore?.kind !== 'battle') {
        return
      }

      expect(battleBefore.startedAt).toBe(10_000)

      state = reduceTaskCancellation(state, gatherId, 500)

      const battle = state.items[0]
      expect(battle?.kind).toBe('battle')
      if (battle?.kind !== 'battle') {
        return
      }

      expect(battle.startedAt).toBe(500)
      expect(battle.endsAt).toBeGreaterThan(500)
      expect(battle.events[0]?.at).toBeGreaterThanOrEqual(500)
    })
  })

  describe('gatherUnitsCompleted', () => {
    it('increments grantedAmount on the matching gather task', () => {
      let state = tasksReducer(
        emptyTasksState,
        gatherQueued({
          professionName: 'Woodcutting',
          queuedAt: 0,
          items: [
            {
              itemId: 'palm-log',
              itemName: 'Palm Log',
              amount: 5,
              durationMs: 100,
            },
          ],
        }),
      )

      state = tasksReducer(
        state,
        gatherUnitsCompleted({
          taskId: 'task-id-1',
          itemId: 'palm-log',
          amount: 2,
        }),
      )

      const task = state.items[0]
      expect(task?.kind).toBe('gather')
      if (task?.kind !== 'gather') {
        return
      }
      expect(task.grantedAmount).toBe(2)
    })

    it('caps grantedAmount at the task amount', () => {
      let state = tasksReducer(
        emptyTasksState,
        gatherQueued({
          professionName: 'Woodcutting',
          queuedAt: 0,
          items: [
            {
              itemId: 'palm-log',
              itemName: 'Palm Log',
              amount: 3,
              durationMs: 100,
            },
          ],
        }),
      )

      state = tasksReducer(
        state,
        gatherUnitsCompleted({ taskId: 'task-id-1', itemId: 'palm-log', amount: 2 }),
      )
      state = tasksReducer(
        state,
        gatherUnitsCompleted({ taskId: 'task-id-1', itemId: 'palm-log', amount: 5 }),
      )

      const task = state.items[0]
      expect(task?.kind).toBe('gather')
      if (task?.kind !== 'gather') {
        return
      }
      expect(task.grantedAmount).toBe(3)
    })

    it('ignores completion when the task is not a gather task', () => {
      let state = tasksReducer(
        emptyTasksState,
        craftQueued({
          professionId: 'smithing',
          professionName: 'Smithing',
          queuedAt: 0,
          items: [
            {
              craftId: 'sand-bar',
              craftName: 'Sand Bar',
              amount: 1,
              durationMs: 100,
              expPerCraft: 40,
              materials: [{ id: 'sand-ore', amount: 3 }],
              outputs: [{ id: 'sand-bar', amount: 1 }],
            },
          ],
        }),
      )

      state = tasksReducer(
        state,
        gatherUnitsCompleted({ taskId: 'task-id-1', itemId: 'palm-log', amount: 1 }),
      )

      const task = state.items[0]
      expect(task?.kind).toBe('craft')
      if (task?.kind !== 'craft') {
        return
      }
      expect(task.grantedAmount).toBe(0)
    })

    it('ignores completion when amount is zero', () => {
      let state = tasksReducer(
        emptyTasksState,
        gatherQueued({
          professionName: 'Woodcutting',
          queuedAt: 0,
          items: [
            {
              itemId: 'palm-log',
              itemName: 'Palm Log',
              amount: 2,
              durationMs: 100,
            },
          ],
        }),
      )

      state = tasksReducer(
        state,
        gatherUnitsCompleted({ taskId: 'task-id-1', itemId: 'palm-log', amount: 0 }),
      )

      const task = state.items[0]
      expect(task?.kind).toBe('gather')
      if (task?.kind !== 'gather') {
        return
      }
      expect(task.grantedAmount).toBe(0)
    })
  })

  describe('craftUnitsCompleted', () => {
    it('increments grantedAmount on the matching craft task', () => {
      let state = tasksReducer(
        emptyTasksState,
        craftQueued({
          professionId: 'smithing',
          professionName: 'Smithing',
          queuedAt: 0,
          items: [
            {
              craftId: 'sand-bar',
              craftName: 'Sand Bar',
              amount: 4,
              durationMs: 100,
              expPerCraft: 40,
              materials: [{ id: 'sand-ore', amount: 3 }],
              outputs: [{ id: 'sand-bar', amount: 1 }],
            },
          ],
        }),
      )

      state = tasksReducer(
        state,
        craftUnitsCompleted({
          taskId: 'task-id-1',
          craftId: 'sand-bar',
          professionId: 'smithing',
          amount: 1,
          exp: 40,
          materials: [{ id: 'sand-ore', amount: 3 }],
          outputs: [{ id: 'sand-bar', amount: 1 }],
        }),
      )

      const task = state.items[0]
      expect(task?.kind).toBe('craft')
      if (task?.kind !== 'craft') {
        return
      }
      expect(task.grantedAmount).toBe(1)
    })

    it('caps grantedAmount at the task amount', () => {
      let state = tasksReducer(
        emptyTasksState,
        craftQueued({
          professionId: 'smithing',
          professionName: 'Smithing',
          queuedAt: 0,
          items: [
            {
              craftId: 'sand-bar',
              craftName: 'Sand Bar',
              amount: 2,
              durationMs: 100,
              expPerCraft: 40,
              materials: [{ id: 'sand-ore', amount: 3 }],
              outputs: [{ id: 'sand-bar', amount: 1 }],
            },
          ],
        }),
      )

      state = tasksReducer(
        state,
        craftUnitsCompleted({
          taskId: 'task-id-1',
          craftId: 'sand-bar',
          professionId: 'smithing',
          amount: 2,
          exp: 40,
          materials: [{ id: 'sand-ore', amount: 3 }],
          outputs: [{ id: 'sand-bar', amount: 1 }],
        }),
      )
      state = tasksReducer(
        state,
        craftUnitsCompleted({
          taskId: 'task-id-1',
          craftId: 'sand-bar',
          professionId: 'smithing',
          amount: 3,
          exp: 40,
          materials: [{ id: 'sand-ore', amount: 3 }],
          outputs: [{ id: 'sand-bar', amount: 1 }],
        }),
      )

      const task = state.items[0]
      expect(task?.kind).toBe('craft')
      if (task?.kind !== 'craft') {
        return
      }
      expect(task.grantedAmount).toBe(2)
    })
  })

  describe('battleKillsCompleted', () => {
    function battleTaskState() {
      const monkey = defaultMonstersById.monkey
      return tasksReducer(
        emptyTasksState,
        battleQueued({
          characterName: 'Hero',
          characterTotalHp: 5000,
        characterTotalResource: 5000,
          character: createTestBattleCharacter(),
          estimationCharacter: testCharacter,
          skillLoadout: defaultTestSkillLoadout(),
          ...defaultBattleQueueConsumableFields(),
          queuedAt: 0,
          monsters: [
            {
              monsterId: monkey.id,
              monsterName: monkey.name,
              amount: 5,
              monster: monsterToBattleCombatant(monkey),
              monsterExp: monkey.exp,
              lowGold: monkey.lowGold,
              highGold: monkey.highGold,
              itemDrops: monkey.drops ?? [],
            },
          ],
        }),
      )
    }

    it('increments grantedKills on a battle task', () => {
      let state = battleTaskState()

      state = tasksReducer(
        state,
        battleKillsCompleted({
          taskId: 'task-id-1',
          monsterId: 'monkey',
          killCount: 2,
          expAmount: 60,
          questItems: [],
          grantedAtMs: 1_000,
        }),
      )

      const task = state.items[0]
      expect(task?.kind).toBe('battle')
      if (task?.kind !== 'battle') {
        return
      }
      expect(task.grantedKills).toBe(2)
    })

    it('caps grantedKills at the battle task amount', () => {
      let state = battleTaskState()

      state = tasksReducer(
        state,
        battleKillsCompleted({
          taskId: 'task-id-1',
          monsterId: 'monkey',
          killCount: 4,
          expAmount: 0,
          questItems: [],
          grantedAtMs: 1_000,
        }),
      )
      state = tasksReducer(
        state,
        battleKillsCompleted({
          taskId: 'task-id-1',
          monsterId: 'monkey',
          killCount: 4,
          expAmount: 0,
          questItems: [],
          grantedAtMs: 1_000,
        }),
      )

      const task = state.items[0]
      expect(task?.kind).toBe('battle')
      if (task?.kind !== 'battle') {
        return
      }
      expect(task.grantedKills).toBe(5)
    })

    it('increments grantedKills on a boss task', () => {
      const dragon = defaultMonstersById.dragon
      let state = tasksReducer(
        emptyTasksState,
        bossQueued({
          characterName: 'Hero',
          characterTotalHp: 5000,
        characterTotalResource: 5000,
          character: createTestBattleCharacter(),
          estimationCharacter: testCharacter,
          skillLoadout: defaultTestSkillLoadout(),
          ...defaultBattleQueueConsumableFields(),
          monsterId: dragon.id,
          monsterName: dragon.name,
          monster: monsterToBattleCombatant(dragon),
          monsterExp: dragon.exp,
          lowGold: dragon.lowGold,
          highGold: dragon.highGold,
          itemDrops: dragon.drops ?? [],
          respawnInterval: { unit: 'hour', amount: 1 },
          queuedAt: 0,
        }),
      )

      state = tasksReducer(
        state,
        battleKillsCompleted({
          taskId: 'task-id-1',
          monsterId: 'dragon',
          killCount: 1,
          expAmount: 500,
          questItems: [],
          grantedAtMs: 1_000,
        }),
      )

      const task = state.items[0]
      expect(task?.kind).toBe('boss')
      if (task?.kind !== 'boss') {
        return
      }
      expect(task.grantedKills).toBe(1)
    })

    it('increments grantedKills on a dungeon task up to total fights', () => {
      const monkey = defaultMonstersById.monkey
      const pirate = defaultMonstersById.pirate

      let state = tasksReducer(
        emptyTasksState,
        dungeonQueued({
          characterName: 'Hero',
          characterTotalHp: 5000,
        characterTotalResource: 5000,
          character: createTestBattleCharacter(),
          estimationCharacter: testCharacter,
          skillLoadout: defaultTestSkillLoadout(),
          ...defaultBattleQueueConsumableFields(),
          queuedAt: 0,
          dungeons: [
            {
              dungeonId: 'castle-of-dungeons',
              dungeonName: 'Castle of Dungeons',
              amount: 2,
              sequence: [monkey, pirate],
            },
          ],
        }),
      )

      const taskId = state.items[0]?.id
      expect(taskId).toBe('task-id-1')

      state = tasksReducer(
        state,
        battleKillsCompleted({
          taskId: 'task-id-1',
          monsterId: 'monkey',
          killCount: 3,
          expAmount: 0,
          questItems: [],
          grantedAtMs: 1_000,
        }),
      )
      state = tasksReducer(
        state,
        battleKillsCompleted({
          taskId: 'task-id-1',
          monsterId: 'pirate',
          killCount: 10,
          expAmount: 0,
          questItems: [],
          grantedAtMs: 1_000,
        }),
      )

      const dungeonTask = state.items[0]
      expect(dungeonTask?.kind).toBe('dungeon')
      if (dungeonTask?.kind !== 'dungeon') {
        return
      }

      const totalFights = getDungeonTotalFights(dungeonTask)
      expect(totalFights).toBe(4)
      expect(dungeonTask.grantedKills).toBe(totalFights)
    })

    it('ignores kill progress when killCount is zero', () => {
      let state = battleTaskState()

      state = tasksReducer(
        state,
        battleKillsCompleted({
          taskId: 'task-id-1',
          monsterId: 'monkey',
          killCount: 0,
          expAmount: 0,
          questItems: [],
          grantedAtMs: 1_000,
        }),
      )

      const task = state.items[0]
      expect(task?.kind).toBe('battle')
      if (task?.kind !== 'battle') {
        return
      }
      expect(task.grantedKills).toBe(0)
    })
  })

  describe('battleLootCollected', () => {
    it('removes the battle task after loot is collected', () => {
      const monkey = defaultMonstersById.monkey

      let state = tasksReducer(
        emptyTasksState,
        battleQueued({
          characterName: 'Hero',
          characterTotalHp: 5000,
        characterTotalResource: 5000,
          character: createTestBattleCharacter(),
          estimationCharacter: testCharacter,
          skillLoadout: defaultTestSkillLoadout(),
          ...defaultBattleQueueConsumableFields(),
          queuedAt: 0,
          monsters: [
            {
              monsterId: monkey.id,
              monsterName: monkey.name,
              amount: 1,
              monster: monsterToBattleCombatant(monkey),
              monsterExp: monkey.exp,
              lowGold: monkey.lowGold,
              highGold: monkey.highGold,
              itemDrops: monkey.drops ?? [],
            },
          ],
        }),
      )

      state = tasksReducer(
        state,
        gatherQueued({
          professionName: 'Woodcutting',
          queuedAt: 0,
          items: [
            {
              itemId: 'palm-log',
              itemName: 'Palm Log',
              amount: 1,
              durationMs: 100,
            },
          ],
        }),
      )

      state = tasksReducer(
        state,
        battleLootCollected({
          taskId: 'task-id-1',
          gold: 5,
          items: [{ itemId: 'monkey-token', amount: 1 }],
        }),
      )

      expect(state.items).toHaveLength(1)
      expect(state.items[0]?.kind).toBe('gather')
      expect(state.items[0]?.id).toBe('task-id-2')
    })
  })
})

describe('selectTasks', () => {
  it('returns the task list from root state', () => {
    const items = emptyTasksState.items
    const root = { tasks: { items, combatProfileFingerprint: '' } }

    expect(selectTasks(root)).toBe(items)
  })
})

describe('selectTaskById', () => {
  it('returns a task by id from root state', () => {
    const task = {
      kind: 'gather' as const,
      id: 'task-id-1',
      professionName: 'Woodcutting',
      itemId: 'palm-log',
      itemName: 'Palm Log',
      amount: 1,
      durationMs: 100,
      startedAt: 0,
      endsAt: 100,
      grantedAmount: 0,
    }
    const root = { tasks: { items: [task], combatProfileFingerprint: '' } }

    expect(selectTaskById(root, 'task-id-1')).toBe(task)
  })
})
