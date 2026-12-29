import { describe, expect, it, vi } from 'vitest'
import { applyTaskCancellationToQueue } from '@/lib/tasks/applyTaskCancellationToQueue'
import type { TaskItem } from '@/types/tasks/taskItem'

const palm = {
  partId: 'verdant-marches',
  row: 2,
  col: 3,
  placeName: 'Palm Forest',
}
const monkeys = {
  partId: 'verdant-marches',
  row: 4,
  col: 3,
  placeName: "Monkey's Hut",
}
const dragonia = {
  partId: 'verdant-marches',
  row: 2,
  col: 5,
  placeName: 'Dragonia',
}

const msPerSquare = 6 * 60 * 1000

describe('applyTaskCancellationToQueue', () => {
  it('removes a paired travel task when canceling a future activity', () => {
    const items: TaskItem[] = [
      {
        kind: 'gather',
        id: 'g1',
        professionName: 'Woodcutting',
        itemId: 'palm-log',
        itemName: 'Palm Log',
        amount: 1,
        durationMs: msPerSquare * 10,
        startedAt: 0,
        endsAt: msPerSquare * 10,
        grantedAmount: 0,
        activityLocation: palm,
      },
      {
        kind: 'travel',
        id: 't2',
        destinationPlaceName: monkeys.placeName,
        fromPartId: palm.partId,
        fromRow: palm.row,
        fromCol: palm.col,
        toPartId: monkeys.partId,
        toRow: monkeys.row,
        toCol: monkeys.col,
        distanceSquares: 2,
        travelSpeed: 10,
        startedAt: msPerSquare * 10,
        endsAt: msPerSquare * 12,
        grantedArrival: false,
      },
      {
        kind: 'battle',
        id: 'b2',
        monsterId: 'monkey',
        monsterName: 'Monkey',
        amount: 1,
        monsterMaxHp: 10,
        expPerKill: 1,
        grantedKills: 0,
        characterName: 'Hero',
        characterTotalHp: 100,
        characterHpAtStart: 100,
        characterTotalResource: 100,
        characterResourceAtStart: 100,
        startedAt: msPerSquare * 12,
        endsAt: msPerSquare * 13,
        events: [],
        outcome: 'characterWon',
        drops: { gold: 0, items: [] },
        dropsByKill: [],
        activityLocation: monkeys,
      },
      {
        kind: 'travel',
        id: 't3',
        destinationPlaceName: dragonia.placeName,
        fromPartId: monkeys.partId,
        fromRow: monkeys.row,
        fromCol: monkeys.col,
        toPartId: dragonia.partId,
        toRow: dragonia.row,
        toCol: dragonia.col,
        distanceSquares: 2,
        travelSpeed: 10,
        startedAt: msPerSquare * 13,
        endsAt: msPerSquare * 15,
        grantedArrival: false,
      },
      {
        kind: 'gather',
        id: 'g3',
        professionName: 'Woodcutting',
        itemId: 'palm-log',
        itemName: 'Palm Log',
        amount: 1,
        durationMs: 1000,
        startedAt: msPerSquare * 15,
        endsAt: msPerSquare * 15 + 1000,
        grantedAmount: 0,
        activityLocation: dragonia,
      },
    ]

    vi.spyOn(crypto, 'randomUUID').mockReturnValue(
      'new-travel-id' as ReturnType<Crypto['randomUUID']>,
    )

    const nowMs = msPerSquare * 5
    const result = applyTaskCancellationToQueue({
      items,
      cancelTaskId: 'b2',
      nowMs,
      characterMapLocation: palm,
      travelSpeed: 10,
      ownedMountIds: [],
      createId: () => 'new-travel-id',
    })

    expect(result?.items.map((task) => task.id)).toEqual(['g1', 'new-travel-id', 'g3'])
    const newTravel = result?.items[1]
    expect(newTravel?.kind).toBe('travel')
    if (newTravel?.kind !== 'travel') {
      return
    }

    expect(newTravel.fromRow).toBe(palm.row)
    expect(newTravel.fromCol).toBe(palm.col)
    expect(newTravel.toRow).toBe(dragonia.row)
    expect(newTravel.toCol).toBe(dragonia.col)
    expect(newTravel.startedAt).toBe(msPerSquare * 10)
  })
})