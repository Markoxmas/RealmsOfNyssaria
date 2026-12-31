import { useEffect, useMemo, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { useAppSelector } from '@/app/hooks'
import { BattleStatusEffectRow } from '@/components/battle/BattleStatusEffectRow'
import { CharacterBattleSkillHud } from '@/components/battle/CharacterBattleSkillHud'
import { CharacterActivePetBuffsRow } from '@/components/character/CharacterActivePetBuffsRow'
import { BattleDeathStatusBanner } from '@/components/battle/BattleDeathStatusBanner'
import { CombatantStatus } from '@/components/battle/CombatantStatus'
import { defaultMonstersById } from '@/config/default/loaders/monsters'
import { defaultSkillsById } from '@/config/default/loaders/skills'
import { selectCharacter } from '@/features/character/characterSlice'
import { selectActivePetBuffAbilityKeys } from '@/features/pets/petsSlice'
import {
  selectConsumableLoadout,
  selectSkillLoadout,
} from '@/features/skills/skillsSlice'
import { useBattleCombatFloatingTexts } from '@/hooks/useBattleCombatFloatingTexts'
import { getBattleBuffPlaybackState } from '@/lib/battle/getBattleBuffPlaybackState'
import { getBattleDotPlaybackState } from '@/lib/battle/getBattleDotPlaybackState'
import { getBattleViewState } from '@/lib/battle/getBattleViewState'
import { getDungeonBattleViewState } from '@/lib/battle/getDungeonBattleViewState'
import { getDungeonFightAtIndex } from '@/lib/dungeons/getDungeonFightAtIndex'
import { getDungeonTotalFights } from '@/lib/dungeons/getDungeonTotalFights'
import { getCharacterPortraitUrl } from '@/lib/character/getCharacterPortraitUrl'
import { getGameClass } from '@/lib/character/getGameClass'
import { expRequiredForCharacterLevel } from '@/lib/game/expRequiredForCharacterLevel'
import { isCharacterAtMaxLevel } from '@/lib/game/isCharacterAtMaxLevel'
import { getMonsterPortraitUrl } from '@/lib/monsters/getMonsterPortraitUrl'
import { getResurrectionCountdownAfterTask } from '@/lib/tasks/getResurrectionCountdownAfterTask'
import { getResurrectionTaskProgress } from '@/lib/tasks/getResurrectionTaskProgress'

export function BattlePage() {
  const { taskId } = useParams()
  const task = useAppSelector((state) =>
    taskId ? state.tasks.items.find((item) => item.id === taskId) : undefined,
  )
  const character = useAppSelector(selectCharacter)
  const skillLoadout = useAppSelector(selectSkillLoadout)
  const consumableLoadout = useAppSelector(selectConsumableLoadout)
  const activePetBuffAbilityKeys = useAppSelector(selectActivePetBuffAbilityKeys)
  const inventorySlots = useAppSelector((state) => state.inventory.slots)
  const queueItems = useAppSelector((state) => state.tasks.items)
  const [nowMs, setNowMs] = useState(() => Date.now())

  useEffect(() => {
    let frameId = 0

    function tick() {
      setNowMs(Date.now())
      frameId = window.requestAnimationFrame(tick)
    }

    frameId = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(frameId)
    }
  }, [])

  const isCombatTask =
    task != null &&
    (task.kind === 'battle' || task.kind === 'dungeon' || task.kind === 'boss')

  const playbackBattleIndex = useMemo(() => {
    if (!isCombatTask || !task) {
      return 0
    }
    if (task.kind === 'dungeon') {
      return getDungeonBattleViewState(task, nowMs).battleIndex
    }
    return getBattleViewState(task, nowMs).battleIndex
  }, [isCombatTask, task, nowMs])

  const { characterFloats, monsterFloats } = useBattleCombatFloatingTexts(
    isCombatTask ? task.events : [],
    nowMs,
    isCombatTask ? task.id : '',
    playbackBattleIndex,
  )

  if (!taskId || !task) {
    return <Navigate to="/tasks" replace />
  }

  const atMaxLevel = isCharacterAtMaxLevel(character.level)
  const expToLevel = atMaxLevel ? 0 : expRequiredForCharacterLevel(character.level)
  const gameClass = getGameClass(character.classId)
  const combatResource = gameClass.combatResource
  const characterPortraitUrl = getCharacterPortraitUrl(gameClass.image)

  if (task.kind === 'resurrection') {
    const progress = getResurrectionTaskProgress(task, nowMs)
    const taskMonster = defaultMonstersById[task.monsterId]
    const taskMonsterPortraitUrl = taskMonster
      ? getMonsterPortraitUrl(taskMonster.image)
      : undefined
    const monsterMaxHp = taskMonster?.hp ?? 0

    return (
      <section className="mx-auto flex w-full max-w-lg flex-col gap-5">
        <div>
          <Link
            to="/tasks"
            className="text-sm text-stone-400 transition-colors hover:text-amber-100"
          >
            ← Back to tasks
          </Link>
          <h1 className="mt-3 font-serif text-2xl text-amber-50 md:text-3xl">Battle</h1>
          <p className="mt-1 text-sm text-stone-400">Waiting to fight {task.monsterName} again</p>
        </div>

        <BattleDeathStatusBanner remainingMs={progress.remainingMs} />

        <CombatantStatus
          name={task.monsterName}
          portraitUrl={taskMonsterPortraitUrl}
          hp={monsterMaxHp}
          totalHp={monsterMaxHp}
          detail="Enemy unchanged while you recover"
        />

        <CombatantStatus
          name={task.characterName}
          portraitUrl={characterPortraitUrl}
          hp={0}
          totalHp={task.characterTotalHp}
          resource={{
            label: combatResource.name,
            resource: 0,
            totalResource: task.characterTotalResource,
            barColor: combatResource.barColor,
          }}
          exp={{
            level: character.level,
            exp: character.exp,
            expToLevel,
            atMaxLevel,
          }}
        />
      </section>
    )
  }

  if (task.kind !== 'battle' && task.kind !== 'dungeon' && task.kind !== 'boss') {
    return <Navigate to="/tasks" replace />
  }

  if (task.kind === 'dungeon') {
    const view = getDungeonBattleViewState(task, nowMs)
    const fight = getDungeonFightAtIndex(task, view.battleIndex)
    const totalFights = getDungeonTotalFights(task)
    const monsterName = fight?.monsterName ?? task.dungeonName
    const monsterMaxHp = fight?.monsterMaxHp ?? 0
    const dungeonMonster = fight ? defaultMonstersById[fight.monsterId] : undefined
    const dungeonMonsterPortraitUrl = dungeonMonster
      ? getMonsterPortraitUrl(dungeonMonster.image)
      : undefined
    const dots = getBattleDotPlaybackState({
      events: task.events,
      nowMs,
      battleIndex: view.battleIndex,
      skillsById: defaultSkillsById,
      isComplete: view.isComplete,
      isBetweenBattles: view.isBetweenBattles,
    })
    const buffs = getBattleBuffPlaybackState({
      events: task.events,
      nowMs,
      battleIndex: view.battleIndex,
      skillsById: defaultSkillsById,
      isComplete: view.isComplete,
      isBetweenBattles: view.isBetweenBattles,
    })

    return (
      <section className="mx-auto flex w-full max-w-lg flex-col gap-5">
        <div>
          <Link
            to="/tasks"
            className="text-sm text-stone-400 transition-colors hover:text-amber-100"
          >
            ← Back to tasks
          </Link>
          <h1 className="mt-3 font-serif text-2xl text-amber-50 md:text-3xl">
            {task.dungeonName}
          </h1>
          <p className="mt-1 text-sm text-stone-400">
            Fighting {monsterName} ({view.battleIndex + 1}/{totalFights})
            {view.isComplete ? ' · Finished' : ''}
          </p>
        </div>

        <CombatantStatus
          name={monsterName}
          portraitUrl={dungeonMonsterPortraitUrl}
          hp={view.monsterHp}
          totalHp={monsterMaxHp}
          detail={`Enemy ${view.battleIndex + 1}/${totalFights}`}
          floatingTexts={monsterFloats}
        >
          <BattleStatusEffectRow dots={dots.monsterDots} buffs={buffs.monsterBuffs} />
        </CombatantStatus>

        <CombatantStatus
          name={task.characterName}
          portraitUrl={characterPortraitUrl}
          hp={view.characterHp}
          totalHp={view.characterMaxHp}
          floatingTexts={characterFloats}
          resource={{
            label: combatResource.name,
            resource: view.characterResource,
            totalResource: view.characterMaxResource,
            barColor: combatResource.barColor,
          }}
          exp={{
            level: character.level,
            exp: character.exp,
            expToLevel,
            atMaxLevel,
          }}
        >
          <CharacterActivePetBuffsRow activeBuffAbilityKeys={activePetBuffAbilityKeys} />
          <BattleStatusEffectRow dots={dots.characterDots} buffs={buffs.characterBuffs} />
          <CharacterBattleSkillHud
            events={task.events}
            nowMs={nowMs}
            battleIndex={view.battleIndex}
            loadout={skillLoadout}
            consumableLoadout={consumableLoadout}
            inventorySlots={inventorySlots}
            consumableInventoryEventCursor={task.consumableInventoryEventCursor ?? -1}
            isComplete={view.isComplete}
            isBetweenBattles={view.isBetweenBattles}
          />
        </CombatantStatus>
      </section>
    )
  }

  const view = getBattleViewState(task, nowMs)
  const resurrectionRemainingMs = getResurrectionCountdownAfterTask(queueItems, task.id, nowMs)
  const showDeathBanner =
    view.characterHp <= 0 &&
    resurrectionRemainingMs !== null &&
    resurrectionRemainingMs >= 0
  const taskMonster = defaultMonstersById[task.monsterId]
  const taskMonsterPortraitUrl = taskMonster
    ? getMonsterPortraitUrl(taskMonster.image)
    : undefined
  const title = task.kind === 'boss' ? 'Boss' : 'Battle'
  const fightDetail =
    task.kind === 'boss'
      ? 'Boss fight'
      : `Enemy ${view.battleIndex + 1}/${task.amount}`
  const dots = getBattleDotPlaybackState({
    events: task.events,
    nowMs,
    battleIndex: view.battleIndex,
    skillsById: defaultSkillsById,
    isComplete: view.isComplete,
    isBetweenBattles: view.isBetweenBattles,
  })
  const buffs = getBattleBuffPlaybackState({
    events: task.events,
    nowMs,
    battleIndex: view.battleIndex,
    skillsById: defaultSkillsById,
    isComplete: view.isComplete,
    isBetweenBattles: view.isBetweenBattles,
  })

  return (
    <section className="mx-auto flex w-full max-w-lg flex-col gap-5">
      <div>
        <Link
          to="/tasks"
          className="text-sm text-stone-400 transition-colors hover:text-amber-100"
        >
          ← Back to tasks
        </Link>
        <h1 className="mt-3 font-serif text-2xl text-amber-50 md:text-3xl">{title}</h1>
        <p className="mt-1 text-sm text-stone-400">
          Fighting {task.monsterName}
          {task.kind === 'boss' ? '' : ` (${view.battleIndex + 1}/${task.amount})`}
          {view.isComplete ? ' · Finished' : ''}
        </p>
      </div>

      {showDeathBanner && resurrectionRemainingMs !== null ? (
        <BattleDeathStatusBanner remainingMs={resurrectionRemainingMs} />
      ) : null}

      <CombatantStatus
        name={task.monsterName}
        portraitUrl={taskMonsterPortraitUrl}
        hp={view.monsterHp}
        totalHp={task.monsterMaxHp}
        detail={fightDetail}
        floatingTexts={monsterFloats}
      >
        <BattleStatusEffectRow dots={dots.monsterDots} buffs={buffs.monsterBuffs} />
      </CombatantStatus>

      <CombatantStatus
        name={task.characterName}
        portraitUrl={characterPortraitUrl}
        hp={view.characterHp}
        totalHp={view.characterMaxHp}
        floatingTexts={characterFloats}
        resource={{
          label: combatResource.name,
          resource: view.characterResource,
          totalResource: view.characterMaxResource,
          barColor: combatResource.barColor,
        }}
        exp={{
          level: character.level,
          exp: character.exp,
          expToLevel,
          atMaxLevel,
        }}
      >
        <CharacterActivePetBuffsRow activeBuffAbilityKeys={activePetBuffAbilityKeys} />
        <BattleStatusEffectRow dots={dots.characterDots} buffs={buffs.characterBuffs} />
        <CharacterBattleSkillHud
          events={task.events}
          nowMs={nowMs}
          battleIndex={view.battleIndex}
          loadout={skillLoadout}
          consumableLoadout={consumableLoadout}
          inventorySlots={inventorySlots}
          consumableInventoryEventCursor={task.consumableInventoryEventCursor ?? -1}
          isComplete={view.isComplete}
          isBetweenBattles={view.isBetweenBattles}
        />
      </CombatantStatus>
    </section>
  )
}
