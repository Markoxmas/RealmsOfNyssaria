import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { selectBossRemainingMs } from '@/features/bosses/bossesSlice'
import { selectCharacter, selectCharacterMapLocation } from '@/features/character/characterSlice'
import { selectOwnedMountIds } from '@/features/mounts/mountsSlice'
import { selectSkillLoadout } from '@/features/skills/skillsSlice'
import { createBattleQueueConsumableFields } from '@/lib/tasks/createBattleQueueConsumableFields'
import { useStore } from 'react-redux'
import type { RootState } from '@/app/rootReducer'
import { bossQueued, selectTasks } from '@/features/tasks/tasksSlice'
import { createTaskQueueTravelContext } from '@/lib/tasks/createTaskQueueTravelContext'
import type { PlaceActivityContext } from '@/types/map/placeActivityContext'
import { characterToBattleCharacter } from '@/lib/battle/characterToBattleCharacter'
import { monsterToBattleCombatant } from '@/lib/battle/monsterToBattleCombatant'
import type { BossMonster } from '@/lib/monsters/isBossMonster'
import { formatTaskCountdown } from '@/lib/tasks/formatTaskCountdown'

type BossTaskFormProps = {
  boss: BossMonster
  place: PlaceActivityContext
}

export function BossTaskForm({ boss, place }: BossTaskFormProps) {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const character = useAppSelector(selectCharacter)
  const characterMapLocation = useAppSelector(selectCharacterMapLocation)
  const ownedMountIds = useAppSelector(selectOwnedMountIds)
  const skillLoadout = useAppSelector(selectSkillLoadout)
  const store = useStore<RootState>()
  const tasks = useAppSelector(selectTasks)
  const [nowMs, setNowMs] = useState(() => Date.now())
  const remainingMs = useAppSelector((state) =>
    selectBossRemainingMs(state, boss.id, nowMs, boss.respawnInterval),
  )
  const alreadyQueued = tasks.some(
    (task) => task.kind === 'boss' && task.monsterId === boss.id,
  )
  const isOnCooldown = remainingMs > 0
  const canAttack = !isOnCooldown && !alreadyQueued && character.hp > 0

  useEffect(() => {
    if (!isOnCooldown) {
      return
    }

    const intervalId = window.setInterval(() => {
      setNowMs(Date.now())
    }, 250)

    return () => {
      window.clearInterval(intervalId)
    }
  }, [isOnCooldown])

  function handleAttack() {
    if (!canAttack) {
      return
    }

    dispatch(
      bossQueued({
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
        monsterId: boss.id,
        monsterName: boss.name,
        monster: monsterToBattleCombatant(boss),
        monsterExp: boss.exp,
        lowGold: boss.lowGold,
        highGold: boss.highGold,
        itemDrops: boss.drops ?? [],
        respawnInterval: boss.respawnInterval,
      }),
    )

    navigate('/tasks')
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-sm border border-stone-700/70 bg-stone-950/40 px-4 py-3">
        <h2 className="font-serif text-lg text-amber-50">{boss.name}</h2>
        <p className="mt-1 text-sm text-stone-300">
          Level {boss.level} · {boss.hp} HP
        </p>
        {isOnCooldown ? (
          <p className="mt-2 text-sm text-amber-200/90">
            Respawns in {formatTaskCountdown(remainingMs)}
          </p>
        ) : alreadyQueued ? (
          <p className="mt-2 text-sm text-stone-400">Boss fight already queued.</p>
        ) : (
          <p className="mt-2 text-sm text-stone-400">Ready to challenge.</p>
        )}
      </div>

      <button
        type="button"
        disabled={!canAttack}
        onClick={handleAttack}
        className="self-start rounded-sm border border-amber-700/60 bg-amber-900/40 px-4 py-2 text-sm text-amber-50 transition-colors hover:bg-amber-800/50 disabled:cursor-not-allowed disabled:border-stone-700 disabled:bg-stone-900/40 disabled:text-stone-500"
      >
        Attack
      </button>
    </div>
  )
}
