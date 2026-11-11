import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import {
  getBookOfKnowledgeHref,
  getMapPlaceTasksHref,
} from '@/lib/bookOfKnowledge/getBookOfKnowledgeHref'
import type { MapKnowledgePlace } from '@/types/bookOfKnowledge/mapKnowledge'

type MapKnowledgePlaceCardProps = {
  place: MapKnowledgePlace
}

function KnowledgeSection({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  if (!children) {
    return null
  }

  return (
    <div>
      <h4 className="text-xs font-medium uppercase tracking-wide text-stone-500">{title}</h4>
      <ul className="mt-1 flex flex-col gap-1 text-sm text-stone-200">{children}</ul>
    </div>
  )
}

export function MapKnowledgePlaceCard({ place }: MapKnowledgePlaceCardProps) {
  const hasActivities =
    place.monsters.length > 0 ||
    place.dungeons.length > 0 ||
    place.boss !== undefined ||
    place.gatherEntries.length > 0

  return (
    <article className="rounded-sm border border-stone-700/50 bg-stone-950/30 p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h3 className="font-serif text-lg text-amber-50">{place.placeName}</h3>
        <Link
          to={getMapPlaceTasksHref(place.partId, place.row, place.col)}
          className="text-sm text-amber-200/90 underline-offset-2 hover:text-amber-100 hover:underline"
        >
          Open on map →
        </Link>
      </div>

      {!hasActivities ? (
        <p className="mt-2 text-sm text-stone-500">No scripted activities at this marker yet.</p>
      ) : (
        <div className="mt-4 flex flex-col gap-4">
          {place.gatherEntries.length > 0 ? (
            <KnowledgeSection title="Gathering">
              {place.gatherEntries.map((entry) => (
                <li key={`${entry.professionId}-${entry.itemId}`}>
                  <Link
                    to={getBookOfKnowledgeHref('professions', entry.professionId)}
                    className="text-emerald-300/90 hover:text-emerald-200"
                  >
                    {entry.professionName}
                  </Link>
                  <span className="text-stone-500"> — </span>
                  <Link
                    to={getBookOfKnowledgeHref('items', entry.itemId)}
                    className="text-stone-200 hover:text-amber-100"
                  >
                    {entry.itemName}
                  </Link>
                </li>
              ))}
            </KnowledgeSection>
          ) : null}

          {place.monsters.length > 0 ? (
            <KnowledgeSection title="Monster battles">
              {place.monsters.map((monster) => (
                <li key={monster.id}>
                  <Link
                    to={getBookOfKnowledgeHref('monsters', monster.id)}
                    className="text-blue-300/90 hover:text-blue-200"
                  >
                    {monster.name}
                  </Link>
                </li>
              ))}
            </KnowledgeSection>
          ) : null}

          {place.boss ? (
            <KnowledgeSection title="Boss">
              <li>
                <Link
                  to={getBookOfKnowledgeHref('monsters', place.boss.id)}
                  className="text-red-400/90 hover:text-red-300"
                >
                  {place.boss.name}
                </Link>
              </li>
            </KnowledgeSection>
          ) : null}

          {place.dungeons.length > 0 ? (
            <KnowledgeSection title="Dungeons">
              {place.dungeons.map((dungeon) => (
                <li key={dungeon.id} className="text-stone-200">
                  {dungeon.name}
                  <span className="text-stone-500"> (dungeon run)</span>
                </li>
              ))}
            </KnowledgeSection>
          ) : null}
        </div>
      )}

      {place.relatedQuests.length > 0 ? (
        <div className="mt-4 border-t border-stone-700/40 pt-4">
          <h4 className="text-xs font-medium uppercase tracking-wide text-stone-500">
            Related quests
          </h4>
          <ul className="mt-1 flex flex-col gap-1 text-sm">
            {place.relatedQuests.map((quest) => (
              <li key={quest.id}>
                <Link
                  to={`/quests/${quest.id}`}
                  className="text-amber-200/90 hover:text-amber-100"
                >
                  {quest.title}
                </Link>
                <span className="text-stone-600"> · </span>
                <Link
                  to={getBookOfKnowledgeHref('quests', quest.id)}
                  className="text-stone-500 hover:text-stone-300"
                >
                  Book entry
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </article>
  )
}
