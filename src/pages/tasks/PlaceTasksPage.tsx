import { Link, Navigate, useParams } from 'react-router-dom'
import { ActivityAccordion } from '@/components/tasks/ActivityAccordion'
import { ProfessionTaskForm } from '@/components/professions/ProfessionTaskForm'
import { defaultCollectablesById } from '@/config/default/collectables'
import { defaultMapPartTilesById } from '@/config/default/map'
import { defaultProfessionsConfig } from '@/config/default/professions'
import { groupCollectablesByProfession } from '@/lib/professions/groupCollectablesByProfession'
import type { CollectableItem } from '@/types/professions/collectableItem'

function resolveCollectables(ids: string[]): CollectableItem[] {
  return ids.flatMap((id) => {
    const item = defaultCollectablesById[id]
    return item ? [item] : []
  })
}

export function PlaceTasksPage() {
  const { partId, row: rowParam, col: colParam } = useParams()
  const row = Number(rowParam)
  const col = Number(colParam)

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

  const professionGroups = groupCollectablesByProfession(
    resolveCollectables(tile.collectables ?? []),
    defaultProfessionsConfig.professions,
  )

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
        {professionGroups.length > 0 ? (
          professionGroups.map(({ profession, items }) => (
            <ActivityAccordion key={profession.id} title={profession.name}>
              <ProfessionTaskForm professionName={profession.name} items={items} />
            </ActivityAccordion>
          ))
        ) : (
          <p className="text-sm text-stone-500">No activities available here yet.</p>
        )}
      </div>
    </section>
  )
}
