import type { BookOfKnowledgeTabId } from '@/types/bookOfKnowledge/bookOfKnowledgeTabId'

/** In-app link to a Book of Knowledge list tab or a specific entry detail page. */
export function getBookOfKnowledgeHref(
  tab: BookOfKnowledgeTabId,
  entryId?: string,
): string {
  const params = new URLSearchParams({ tab })
  if (entryId) {
    params.set('entry', entryId)
  }

  return `/book-of-knowledge?${params.toString()}`
}

export function parseBookOfKnowledgeEntry(value: string | null): string | null {
  const trimmed = value?.trim()
  return trimmed ? trimmed : null
}

export function getMapPlaceTasksHref(partId: string, row: number, col: number): string {
  return `/map/${partId}/place/${row}/${col}`
}
