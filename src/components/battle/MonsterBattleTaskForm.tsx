import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { MonsterAmountRow } from '@/components/battle/MonsterAmountRow'
import { selectCharacter, selectCharacterMapLocation } from '@/features/character/characterSlice'
import { selectOwnedMountIds } from '@/features/mounts/mountsSlice'
import { selectSkillLoadout } from '@/features/skills/skillsSlice'
import { createBattleQueueConsumableFields } from '@/lib/tasks/createBattleQueueConsumableFields'
import { useStore } from 'react-redux'
import type { RootState } from '@/app/rootReducer'
import { battleQueued } from '@/features/tasks/tasksSlice'
import { createTaskQueueTravelContext } from '@/lib/tasks/createTaskQueueTravelContext'
import type { PlaceActivityContext } from '@/types/map/placeActivityContext'
import { characterToBattleCharacter } from '@/lib/battle/characterToBattleCharacter'
import { monsterToBattleCombatant } from '@/lib/battle/monsterToBattleCombatant'
import type { Monster } from '@/types/monsters/monster'

type MonsterBattleTaskFormProps = {
  monsters: Monster[]
  place: PlaceActivityContext
}

export function MonsterBattleTaskForm({ monsters, place }: MonsterBattleTaskFormProps) {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const character = useAppSelector(selectCharacter)
  const characterMapLocation = useAppSelector(selectCharacterMapLocation)
  const ownedMountIds = useAppSelector(selectOwnedMountIds)
  const skillLoadout = useAppSelector(selectSkillLoadout)
  const store = useStore<RootState>()
  const [amounts, setAmounts] = useState<Record<string, number>>(() =>
    Object.fromEntries(monsters.map((monster) => [monster.id, 0])),
  )

  const hasSelectedAmount = monsters.some((monster) => (amounts[monster.id] ?? 0) > 0)

  function handleStart() {
    if (!hasSelectedAmount) {
      return
    }

    dispatch(
      battleQueued({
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
        monsters: monsters.flatMap((monster) => {
          const amount = amounts[monster.id] ?? 0
          if (amount <= 0) {
            return []
          }

          return [
            {
              monsterId: monster.id,
              monsterName: monster.name,
              amount,
              lowGold: monster.lowGold,
              highGold: monster.highGold,
              monsterExp: monster.exp,
              itemDrops: monster.drops ?? [],
              monster: monsterToBattleCombatant(monster),
            },
          ]
        }),
      }),
    )

    setAmounts(Object.fromEntries(monsters.map((monster) => [monster.id, 0])))
    navigate('/tasks')
  }

  return (
    <div className="flex flex-col gap-4">
      <ul className="flex flex-col gap-3">
        {monsters.map((monster) => (
          <li key={monster.id}>
            <MonsterAmountRow
              monster={monster}
              amount={amounts[monster.id] ?? 0}
              onAmountChange={(amount) =>
                setAmounts((current) => ({
                  ...current,
                  [monster.id]: amount,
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
