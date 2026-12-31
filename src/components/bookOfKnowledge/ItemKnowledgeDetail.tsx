import { Link } from 'react-router-dom'
import { BookOfKnowledgeEntryLink } from '@/components/bookOfKnowledge/BookOfKnowledgeEntryLink'
import { BookOfKnowledgeSectionHeading } from '@/components/bookOfKnowledge/BookOfKnowledgeSectionHeading'
import { formatBookOfKnowledgeDuration } from '@/lib/bookOfKnowledge/formatBookOfKnowledgeDuration'
import { formatDropRatePercent } from '@/lib/bookOfKnowledge/formatDropRatePercent'
import { formatCharacterItemStatBonus } from '@/lib/items/formatCharacterItemStatBonus'
import { getMapPlaceTasksHref } from '@/lib/bookOfKnowledge/getBookOfKnowledgeHref'
import type { ItemKnowledgeEntry } from '@/types/bookOfKnowledge/itemKnowledge'

type ItemKnowledgeDetailProps = {
  entry: ItemKnowledgeEntry
}

export function itemKnowledgeListSubtitle(entry: ItemKnowledgeEntry): string {
  if (entry.itemType === 'quest') {
    return 'Quest item'
  }

  if (entry.itemType === 'gem' && entry.gemBonus) {
    return `Gem · ${formatCharacterItemStatBonus(entry.gemBonus)}`
  }

  if (entry.itemType === 'enchantment') {
    return 'Enchantment'
  }

  if (entry.gatherLevel !== undefined) {
    return `Gather · level ${entry.gatherLevel}`
  }

  return 'Profession item'
}

export function ItemKnowledgeDetail({ entry }: ItemKnowledgeDetailProps) {
  return (
    <>
      <dl className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <div>
          <dt className="text-stone-500">Type</dt>
          <dd>
            {entry.itemType === 'quest'
              ? 'Quest item'
              : entry.itemType === 'gem'
                ? 'Gem'
                : entry.itemType === 'enchantment'
                  ? 'Enchantment'
                  : 'Profession material'}
          </dd>
        </div>
        {entry.gemBonus ? (
          <div>
            <dt className="text-stone-500">Stat bonus</dt>
            <dd>{formatCharacterItemStatBonus(entry.gemBonus)}</dd>
          </div>
        ) : null}
        {entry.enchantmentEquipment && entry.enchantmentEquipment.length > 0 ? (
          <div className="sm:col-span-2">
            <dt className="text-stone-500">Valid equipment</dt>
            <dd>{entry.enchantmentEquipment.join(', ')}</dd>
          </div>
        ) : null}
        {entry.enchantmentBonuses && entry.enchantmentBonuses.length > 0 ? (
          <div className="sm:col-span-2">
            <dt className="text-stone-500">Stat bonuses</dt>
            <dd>
              <ul className="list-inside list-disc">
                {entry.enchantmentBonuses.map((bonus) => (
                  <li key={bonus.stat}>{formatCharacterItemStatBonus(bonus)}</li>
                ))}
              </ul>
            </dd>
          </div>
        ) : null}
        {entry.maxStack !== undefined ? (
          <div>
            <dt className="text-stone-500">Max stack</dt>
            <dd>{entry.maxStack}</dd>
          </div>
        ) : null}
        {entry.professionId ? (
          <div>
            <dt className="text-stone-500">Profession</dt>
            <dd>
              <BookOfKnowledgeEntryLink tab="professions" entryId={entry.professionId}>
                {entry.professionName ?? entry.professionId}
              </BookOfKnowledgeEntryLink>
            </dd>
          </div>
        ) : null}
        {entry.gatherDuration !== undefined ? (
          <div>
            <dt className="text-stone-500">Gather time</dt>
            <dd>{formatBookOfKnowledgeDuration(entry.gatherDuration)} per unit</dd>
          </div>
        ) : null}
        {entry.gatherExp !== undefined ? (
          <div>
            <dt className="text-stone-500">Gather exp</dt>
            <dd>{entry.gatherExp} per unit</dd>
          </div>
        ) : null}
      </dl>

      <BookOfKnowledgeSectionHeading title="How to obtain">
        {entry.sources.length === 0 ? (
          <p className="text-stone-500">No map, drop, craft, or quest sources configured.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {entry.sources.map((source, index) => {
              switch (source.kind) {
                case 'monster-drop':
                  return (
                    <li key={`drop-${index}`}>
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
                case 'gather':
                  return (
                    <li key={`gather-${index}`}>
                      Gather at{' '}
                      <Link
                        to={getMapPlaceTasksHref(source.partId, source.row, source.col)}
                        className="text-stone-200 hover:text-amber-100"
                      >
                        {source.placeName}
                      </Link>
                      <span className="text-stone-500"> ({source.regionName}) via </span>
                      <BookOfKnowledgeEntryLink tab="professions" entryId={source.professionId}>
                        {source.professionName}
                      </BookOfKnowledgeEntryLink>
                    </li>
                  )
                case 'quest-reward':
                  return (
                    <li key={`quest-${index}`}>
                      Quest reward:{' '}
                      <BookOfKnowledgeEntryLink tab="quests" entryId={source.questId}>
                        {source.questTitle}
                      </BookOfKnowledgeEntryLink>
                      <span className="text-stone-500"> ×{source.amount}</span>
                    </li>
                  )
                case 'craft':
                  return (
                    <li key={`craft-${index}`}>
                      Crafted via{' '}
                      <BookOfKnowledgeEntryLink tab="professions" entryId={source.craftId}>
                        Recipe {source.craftId}
                      </BookOfKnowledgeEntryLink>
                      <span className="text-stone-500">
                        {' '}
                        ({source.professionName}, level {source.craftLevel}) ×{source.outputAmount}{' '}
                        per craft
                      </span>
                    </li>
                  )
              }
            })}
          </ul>
        )}
      </BookOfKnowledgeSectionHeading>
    </>
  )
}
