import { Link, Navigate, useParams } from 'react-router-dom'
import { useAppSelector } from '@/app/hooks'
import { MonsterBattleTaskForm } from '@/components/battle/MonsterBattleTaskForm'
import { BossTaskForm } from '@/components/bosses/BossTaskForm'
import { DungeonTaskForm } from '@/components/dungeons/DungeonTaskForm'
import { ProfessionTaskForm } from '@/components/professions/ProfessionTaskForm'
import { ActivityAccordion } from '@/components/tasks/ActivityAccordion'
import { selectCharacter, selectCharacterMapLocation } from '@/features/character/characterSlice'
import { selectOwnedMountIds } from '@/features/mounts/mountsSlice'
import { selectTasks } from '@/features/tasks/tasksSlice'
import { canTravelBetweenMapLocations } from '@/lib/map/canTravelBetweenMapLocations'
import { getProjectedCharacterMapLocation } from '@/lib/tasks/getProjectedCharacterMapLocation'
import { defaultDungeonsById } from '@/config/default/loaders/dungeons'
import { defaultItemsById } from '@/config/default/loaders/items'
import { defaultMapPartTilesById } from '@/config/default/loaders/map'
import { defaultShopsById } from '@/config/default/loaders/shops'
import { defaultMonstersById } from '@/config/default/loaders/monsters'
import { defaultProfessionsConfig } from '@/config/default/loaders/professions'
import { resolveDungeons } from '@/lib/dungeons/resolveDungeons'
import { resolveBoss } from '@/lib/monsters/resolveBoss'
import { resolveMonsters } from '@/lib/monsters/resolveMonsters'
import { resolveProfessionGatherGroups } from '@/lib/professions/resolveProfessionGatherGroups'

export function PlaceTasksPage() {
  const { partId, row: rowParam, col: colParam } = useParams()
  const row = Number(rowParam)
  const col = Number(colParam)
  const character = useAppSelector(selectCharacter)
  const characterMapLocation = useAppSelector(selectCharacterMapLocation)
  const ownedMountIds = useAppSelector(selectOwnedMountIds)
  const tasks = useAppSelector(selectTasks)

  if (!partId || !Number.isInteger(row) || !Number.isInteger(col)) {
    return <Navigate to="/map" replace />
  }

  const tiles = defaultMapPartTilesById[partId] ?? []
  const tile = tiles.find(
    (candidate) => candidate.row === row && candidate.col === col && candidate.place,
  )

  if (!tile?.place) {
    return <Navigate to="/map" replace />
  }

  const monsters = resolveMonsters(tile.monsterBattle ?? [], defaultMonstersById)
  const dungeons = resolveDungeons(tile.dungeons ?? [], defaultDungeonsById)
  const boss = resolveBoss(tile.boss, defaultMonstersById)
  const professionGroups = resolveProfessionGatherGroups(
    tile.items ?? [],
    defaultProfessionsConfig.professions,
    defaultItemsById,
  )
  const shop = tile.shop ? defaultShopsById[tile.shop] : undefined
  const hasActivities =
    monsters.length > 0 ||
    dungeons.length > 0 ||
    boss !== undefined ||
    professionGroups.length > 0 ||
    shop !== undefined

  const place = {
    partId,
    row,
    col,
    placeName: tile.place,
  }

  const projectedLocation = getProjectedCharacterMapLocation(characterMapLocation, tasks)
  const canReachPlace = canTravelBetweenMapLocations({
    from: projectedLocation,
    to: { partId, row, col },
    travelSpeed: character.travelSpeed,
    ownedMountIds,
  })

  return (
    <section className="mx-auto flex w-full max-w-xl flex-col gap-5">
      <div>
        <Link
          to="/map"
          className="text-sm text-stone-400 transition-colors hover:text-amber-100"
        >
          ← Back to map
        </Link>
        <h1 className="mt-3 font-serif text-2xl text-amber-50 md:text-3xl">{tile.place}</h1>
        <p className="mt-1 text-sm text-stone-400">Choose an activity at this location.</p>
      </div>

      <div className="flex flex-col gap-3">
        {!canReachPlace ? (
          <p className="rounded-sm border border-amber-800/70 bg-amber-950/40 px-3 py-2 text-sm text-amber-100">
            You cannot reach this location with your current mounts. Sea needs a water mount and
            mountains need a flying mount.
          </p>
        ) : null}

        {canReachPlace && monsters.length > 0 ? (
          <ActivityAccordion title="Monsters">
            <MonsterBattleTaskForm monsters={monsters} place={place} />
          </ActivityAccordion>
        ) : null}

        {canReachPlace && boss ? (
          <ActivityAccordion title="Boss">
            <BossTaskForm boss={boss} place={place} />
          </ActivityAccordion>
        ) : null}

        {canReachPlace && dungeons.length > 0 ? (
          <ActivityAccordion title="Dungeons">
            <DungeonTaskForm dungeons={dungeons} place={place} />
          </ActivityAccordion>
        ) : null}

        {canReachPlace && shop ? (
          <ActivityAccordion title="Shop">
            <div className="flex flex-col gap-3">
              <p className="text-sm text-stone-300">{shop.merchantName} is trading here.</p>
              <Link
                to={`/map/${partId}/place/${row}/${col}/shop`}
                className="inline-flex w-fit rounded-sm border border-amber-700/70 bg-amber-950/40 px-3 py-2 text-sm text-amber-100 transition-colors hover:bg-amber-900/50"
              >
                Open shop
              </Link>
            </div>
          </ActivityAccordion>
        ) : null}

        {canReachPlace
          ? professionGroups.map(({ profession, items }) => (
              <ActivityAccordion key={profession.id} title={profession.name}>
                <ProfessionTaskForm
                  professionId={profession.id}
                  professionName={profession.name}
                  items={items}
                  place={place}
                />
              </ActivityAccordion>
            ))
          : null}

        {canReachPlace && !hasActivities ? (
          <p className="text-sm text-stone-500">No activities available here yet.</p>
        ) : null}
      </div>
    </section>
  )
}
