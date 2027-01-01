import { Link } from 'react-router-dom'
import { BookOfKnowledgeEntryLink } from '@/components/bookOfKnowledge/BookOfKnowledgeEntryLink'
import { BookOfKnowledgeSectionHeading } from '@/components/bookOfKnowledge/BookOfKnowledgeSectionHeading'
import { formatBossRespawnIntervalLabel } from '@/lib/bosses/formatBossRespawnIntervalLabel'
import { formatDropRatePercent } from '@/lib/bookOfKnowledge/formatDropRatePercent'
import { getMapPlaceTasksHref } from '@/lib/bookOfKnowledge/getBookOfKnowledgeHref'
import type { MonsterKnowledgeEntry } from '@/types/bookOfKnowledge/monsterKnowledge'

type MonsterKnowledgeDetailProps = {
  entry: MonsterKnowledgeEntry
}

function locationKindLabel(kind: MonsterKnowledgeEntry['locations'][number]['kind']): string {
  switch (kind) {
    case 'battle':
      return 'Monster battle'
    case 'boss':
      return 'Boss fight'
    case 'dungeon':
      return 'Dungeon'
  }
}

export function MonsterKnowledgeDetail({ entry }: MonsterKnowledgeDetailProps) {
  return (
    <>
      <dl className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <div>
          <dt className="text-stone-500">Level</dt>
          <dd>{entry.level}</dd>
        </div>
        <div>
          <dt className="text-stone-500">HP</dt>
          <dd>{entry.hp}</dd>
        </div>
        <div>
          <dt className="text-stone-500">Attack</dt>
          <dd>
            {entry.atk} ({entry.lowAtk}–{entry.highAtk} variance)
          </dd>
        </div>
        <div>
          <dt className="text-stone-500">Gold per kill</dt>
          <dd>
            {entry.lowGold}–{entry.highGold}
          </dd>
        </div>
        <div>
          <dt className="text-stone-500">Experience</dt>
          <dd>{entry.exp}</dd>
        </div>
        {entry.respawnInterval !== undefined ? (
          <div>
            <dt className="text-stone-500">Boss respawn</dt>
            <dd>{formatBossRespawnIntervalLabel(entry.respawnInterval)}</dd>
          </div>
        ) : null}
      </dl>

      <BookOfKnowledgeSectionHeading title="Where to find">
        {entry.locations.length === 0 ? (
          <p className="text-stone-500">Not placed on the map config yet.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {entry.locations.map((location) => (
              <li key={`${location.partId}-${location.row}-${location.col}-${location.kind}-${location.dungeonName ?? ''}`}>
                <BookOfKnowledgeEntryLink tab="map" entryId={location.regionId}>
                  {location.regionName}
                </BookOfKnowledgeEntryLink>
                <span className="text-stone-500"> — </span>
                <Link
                  to={getMapPlaceTasksHref(location.partId, location.row, location.col)}
                  className="text-stone-200 hover:text-amber-100"
                >
                  {location.placeName}
                </Link>
                <span className="text-stone-500"> ({locationKindLabel(location.kind)}</span>
                {location.dungeonName ? (
                  <span className="text-stone-500">: {location.dungeonName}</span>
                ) : null}
                <span className="text-stone-500">)</span>
              </li>
            ))}
          </ul>
        )}
      </BookOfKnowledgeSectionHeading>

      <BookOfKnowledgeSectionHeading title="Item drops">
        {entry.drops.length === 0 ? (
          <p className="text-stone-500">No drop table configured.</p>
        ) : (
          <ul className="flex flex-col gap-1">
            {entry.drops.map((drop) => (
              <li key={drop.itemId}>
                <BookOfKnowledgeEntryLink
                  tab={drop.itemTab}
                  entryId={drop.itemId}
                  className="text-stone-200 hover:text-amber-100"
                >
                  {drop.itemName}
                </BookOfKnowledgeEntryLink>
                <span className="text-stone-500"> — {formatDropRatePercent(drop.dropRate)} per kill</span>
              </li>
            ))}
          </ul>
        )}
      </BookOfKnowledgeSectionHeading>
    </>
  )
}

export function monsterKnowledgeListSubtitle(entry: MonsterKnowledgeEntry): string {
  return `Level ${entry.level} · ${entry.hp} HP · ${entry.atk} ATK`
}
