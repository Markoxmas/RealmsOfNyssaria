import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { GatherItemAmountRow } from '@/components/professions/GatherItemAmountRow'
import { selectProfessionLevel } from '@/features/professions/professionsSlice'
import { selectCharacter, selectCharacterMapLocation } from '@/features/character/characterSlice'
import { selectOwnedMountIds } from '@/features/mounts/mountsSlice'
import { gatherQueued } from '@/features/tasks/tasksSlice'
import { createTaskQueueTravelContext } from '@/lib/tasks/createTaskQueueTravelContext'
import type { PlaceActivityContext } from '@/types/map/placeActivityContext'
import type { ProfessionGatherItem } from '@/types/professions/professionGatherItem'

type ProfessionTaskFormProps = {
  professionId: string
  professionName: string
  items: ProfessionGatherItem[]
  place: PlaceActivityContext
}

export function ProfessionTaskForm({
  professionId,
  professionName,
  items,
  place,
}: ProfessionTaskFormProps) {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const character = useAppSelector(selectCharacter)
  const characterMapLocation = useAppSelector(selectCharacterMapLocation)
  const ownedMountIds = useAppSelector(selectOwnedMountIds)
  const professionLevel = useAppSelector((state) => selectProfessionLevel(state, professionId))
  const [amounts, setAmounts] = useState<Record<string, number>>(() =>
    Object.fromEntries(items.map((item) => [item.id, 0])),
  )

  const unlockedItems = items.filter((item) => professionLevel >= item.level)
  const hasSelectedAmount = unlockedItems.some((item) => (amounts[item.id] ?? 0) > 0)

  function handleStart() {
    if (!hasSelectedAmount) {
      return
    }

    dispatch(
      gatherQueued({
        professionName,
        queuedAt: Date.now(),
        travel: createTaskQueueTravelContext(
          characterMapLocation,
          character.travelSpeed,
          ownedMountIds,
          place,
        ),
        items: unlockedItems.map((item) => ({
          itemId: item.id,
          itemName: item.name,
          amount: amounts[item.id] ?? 0,
          durationMs: item.duration,
        })),
      }),
    )

    setAmounts(Object.fromEntries(items.map((item) => [item.id, 0])))
    navigate('/tasks')
  }

  return (
    <div className="flex flex-col gap-4">
      <ul className="flex flex-col gap-3">
        {items.map((item) => (
          <li key={item.id}>
            <GatherItemAmountRow
              item={item}
              amount={amounts[item.id] ?? 0}
              unlocked={professionLevel >= item.level}
              onAmountChange={(amount) =>
                setAmounts((current) => ({
                  ...current,
                  [item.id]: amount,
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
