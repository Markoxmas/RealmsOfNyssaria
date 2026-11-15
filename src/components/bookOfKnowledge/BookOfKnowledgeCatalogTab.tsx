import { useMemo, useState, type ReactNode } from 'react'
import { BookOfKnowledgeDetailView } from '@/components/bookOfKnowledge/BookOfKnowledgeDetailView'
import { BookOfKnowledgeListRow } from '@/components/bookOfKnowledge/BookOfKnowledgeListRow'
import { BookOfKnowledgeSearchField } from '@/components/bookOfKnowledge/BookOfKnowledgeSearchField'
import { filterBookOfKnowledgeEntries } from '@/lib/bookOfKnowledge/matchesBookOfKnowledgeSearch'
import type { BookOfKnowledgeTabId } from '@/types/bookOfKnowledge/bookOfKnowledgeTabId'

type BookOfKnowledgeCatalogTabProps<T extends { id: string; searchText: string }> = {
  tabId: BookOfKnowledgeTabId
  description: string
  searchLabel: string
  searchPlaceholder: string
  emptyMessage: string
  notFoundMessage: string
  selectedEntryId: string | null
  entries: T[]
  resolveEntry?: (entryId: string, entries: T[]) => T | undefined
  renderSelectedDetail?: (entryId: string, entries: T[]) => ReactNode | null
  getListTitle: (entry: T) => string
  getListSubtitle?: (entry: T) => string | undefined
  getDetailTitle: (entry: T) => string
  getDetailSubtitle?: (entry: T) => string | undefined
  renderDetail: (entry: T) => ReactNode
}

export function BookOfKnowledgeCatalogTab<T extends { id: string; searchText: string }>({
  tabId,
  description,
  searchLabel,
  searchPlaceholder,
  emptyMessage,
  notFoundMessage,
  selectedEntryId,
  entries,
  resolveEntry,
  renderSelectedDetail,
  getListTitle,
  getListSubtitle,
  getDetailTitle,
  getDetailSubtitle,
  renderDetail,
}: BookOfKnowledgeCatalogTabProps<T>) {
  const [query, setQuery] = useState('')

  const filtered = useMemo(
    () => filterBookOfKnowledgeEntries(entries, query),
    [entries, query],
  )

  const selectedEntry = selectedEntryId
    ? (resolveEntry?.(selectedEntryId, entries) ??
        entries.find((candidate) => candidate.id === selectedEntryId))
    : undefined

  if (selectedEntryId) {
    const customDetail = renderSelectedDetail?.(selectedEntryId, entries)
    if (customDetail) {
      return customDetail
    }

    if (!selectedEntry) {
      return (
        <BookOfKnowledgeDetailView title="Not found" subtitle={selectedEntryId}>
          <p className="text-stone-500">{notFoundMessage}</p>
        </BookOfKnowledgeDetailView>
      )
    }

    return (
      <BookOfKnowledgeDetailView
        title={getDetailTitle(selectedEntry)}
        subtitle={getDetailSubtitle?.(selectedEntry)}
      >
        {renderDetail(selectedEntry)}
      </BookOfKnowledgeDetailView>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-stone-400">{description}</p>

      <BookOfKnowledgeSearchField
        label={searchLabel}
        placeholder={searchPlaceholder}
        value={query}
        onChange={setQuery}
      />

      {filtered.length === 0 ? (
        <p className="text-sm text-stone-500">{emptyMessage}</p>
      ) : (
        <div className="flex flex-col gap-2">
          {filtered.map((entry) => (
            <BookOfKnowledgeListRow
              key={entry.id}
              tab={tabId}
              entryId={entry.id}
              title={getListTitle(entry)}
              subtitle={getListSubtitle?.(entry)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
