import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { DungeonAmountRow } from '@/components/dungeons/DungeonAmountRow'
import { defaultMonstersById } from '@/config/default/loaders/monsters'
import { selectCharacter, selectCharacterMapLocation } from '@/features/character/characterSlice'
import { selectOwnedMountIds } from '@/features/mounts/mountsSlice'
import { selectSkillLoadout } from '@/features/skills/skillsSlice'
import { createBattleQueueConsumableFields } from '@/lib/tasks/createBattleQueueConsumableFields'
import { useStore } from 'react-redux'
import type { RootState } from '@/app/rootReducer'
import { dungeonQueued } from '@/features/tasks/tasksSlice'
import { createTaskQueueTravelContext } from '@/lib/tasks/createTaskQueueTravelContext'
import type { PlaceActivityContext } from '@/types/map/placeActivityContext'
import { characterToBattleCharacter } from '@/lib/battle/characterToBattleCharacter'
import { resolveMonsters } from '@/lib/monsters/resolveMonsters'
import type { Dungeon } from '@/types/dungeons/dungeon'

type DungeonTaskFormProps = {
  dungeons: Dungeon[]
  place: PlaceActivityContext
}

export function DungeonTaskForm({ dungeons, place }: DungeonTaskFormProps) {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const character = useAppSelector(selectCharacter)
  const characterMapLocation = useAppSelector(selectCharacterMapLocation)
  const ownedMountIds = useAppSelector(selectOwnedMountIds)
  const skillLoadout = useAppSelector(selectSkillLoadout)
  const store = useStore<RootState>()
  const [amounts, setAmounts] = useState<Record<string, number>>(() =>
    Object.fromEntries(dungeons.map((dungeon) => [dungeon.id, 0])),
  )

  const hasSelectedAmount = dungeons.some((dungeon) => (amounts[dungeon.id] ?? 0) > 0)

  function handleStart() {
    if (!hasSelectedAmount) {
      return
    }

    const queueEntries = dungeons.flatMap((dungeon) => {
      const amount = amounts[dungeon.id] ?? 0
      if (amount <= 0) {
        return []
      }

      const sequence = resolveMonsters(dungeon.monsters, defaultMonstersById)
      if (sequence.length === 0) {
        return []
      }

      return [
        {
          dungeonId: dungeon.id,
          dungeonName: dungeon.name,
          amount,
          sequence,
        },
      ]
    })

    if (queueEntries.length === 0) {
      return
    }

    dispatch(
      dungeonQueued({
        queuedAt: Date.now(),
        travel: createTaskQueueTravelContext(
          characterMapLocation,
          character.travelSpeed,
          ownedMountIds,
          place,
        ),
        characterName: character.name,
        characterTotalHp: character.totalHp,
        characterTotalResource: character.totalResource,
        character: characterToBattleCharacter(character, skillLoadout),
        estimationCharacter: character,
        skillLoadout,
        ...createBattleQueueConsumableFields(store.getState()),
        dungeons: queueEntries,
      }),
    )

    setAmounts(Object.fromEntries(dungeons.map((dungeon) => [dungeon.id, 0])))
    navigate('/tasks')
  }

  return (
    <div className="flex flex-col gap-4">
      <ul className="flex flex-col gap-3">
        {dungeons.map((dungeon) => (
          <li key={dungeon.id}>
            <DungeonAmountRow
              dungeon={dungeon}
              amount={amounts[dungeon.id] ?? 0}
              onAmountChange={(amount) =>
                setAmounts((current) => ({
                  ...current,
                  [dungeon.id]: amount,
                }))
              }
            />
          </li>
        ))}
      </ul>

      <button
        type="button"
        disabled={!hasSelectedAmount}
        onClick={handleStart}
        className="self-start rounded-sm border border-amber-700/60 bg-amber-900/40 px-4 py-2 text-sm text-amber-50 transition-colors hover:bg-amber-800/50 disabled:cursor-not-allowed disabled:border-stone-700 disabled:bg-stone-900/40 disabled:text-stone-500"
      >
        Start
      </button>
    </div>
  )
}
