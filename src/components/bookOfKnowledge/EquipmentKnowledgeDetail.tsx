import { BookOfKnowledgeEntryLink } from '@/components/bookOfKnowledge/BookOfKnowledgeEntryLink'
import { BookOfKnowledgeSectionHeading } from '@/components/bookOfKnowledge/BookOfKnowledgeSectionHeading'
import { characterClassLabel } from '@/lib/character/characterClassLabel'
import { formatDropRatePercent } from '@/lib/bookOfKnowledge/formatDropRatePercent'
import { formatItemTierLabel } from '@/lib/items/formatItemTierLabel'
import { itemRarityTextClassName } from '@/lib/items/itemRarityTextClassName'
import type { EquipmentKnowledgeEntry } from '@/types/bookOfKnowledge/equipmentKnowledge'

type EquipmentKnowledgeDetailProps = {
  entry: EquipmentKnowledgeEntry
}

export function equipmentKnowledgeListSubtitle(entry: EquipmentKnowledgeEntry): string {
  const tierLabel = formatItemTierLabel(entry.tier)
  return [entry.rarity, tierLabel, entry.subtype].filter(Boolean).join(' · ')
}

export function EquipmentKnowledgeDetail({ entry }: EquipmentKnowledgeDetailProps) {
  const tierLabel = formatItemTierLabel(entry.tier)

  const statLines: string[] = []
  if (entry.str) statLines.push(`+${entry.str} STR`)
  if (entry.sta) statLines.push(`+${entry.sta} STA`)
  if (entry.int) statLines.push(`+${entry.int} INT`)
  if (entry.dex) statLines.push(`+${entry.dex} DEX`)

  return (
    <>
      <p className={itemRarityTextClassName(entry.rarity)}>
        {entry.rarity}
        {tierLabel ? ` · ${tierLabel}` : ''} · {entry.subtype}
      </p>

      {statLines.length > 0 ? (
        <p className="mt-2 text-stone-200">{statLines.join(' · ')}</p>
      ) : (
        <p className="mt-2 text-stone-500">No stat bonuses configured.</p>
      )}

      <dl className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {entry.classId ? (
          <div>
            <dt className="text-stone-500">Class</dt>
            <dd>{characterClassLabel(entry.classId)} only</dd>
          </div>
        ) : null}
        {entry.requiredLevel !== undefined ? (
          <div>
            <dt className="text-stone-500">Required level</dt>
            <dd>{entry.requiredLevel}</dd>
          </div>
        ) : null}
      </dl>

      <BookOfKnowledgeSectionHeading title="How to obtain">
        {entry.sources.length === 0 ? (
          <p className="text-stone-500">No configured drops or quest rewards.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {entry.sources.map((source, index) => {
              if (source.kind === 'monster-drop') {
                return (
                  <li key={`drop-${source.monsterId}-${index}`}>
                    Drop from{' '}
                    <BookOfKnowledgeEntryLink tab="monsters" entryId={source.monsterId}>
                      {source.monsterName}
                    </BookOfKnowledgeEntryLink>
                    <span className="text-stone-500">
                      {' '}
                      — {formatDropRatePercent(source.dropRate)} per kill
                    </span>
                  </li>
                )
              }

              return (
                <li key={`quest-${source.questId}-${index}`}>
                  Quest reward:{' '}
                  <BookOfKnowledgeEntryLink tab="quests" entryId={source.questId}>
                    {source.questTitle}
                  </BookOfKnowledgeEntryLink>
                  <span className="text-stone-500"> ×{source.amount}</span>
                </li>
              )
            })}
          </ul>
        )}
      </BookOfKnowledgeSectionHeading>
    </>
  )
}
