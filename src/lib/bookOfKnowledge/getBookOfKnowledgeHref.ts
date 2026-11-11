import type { BookOfKnowledgeTabId } from '@/types/bookOfKnowledge/bookOfKnowledgeTabId'

/** In-app link to a Book of Knowledge tab (optional anchor for a future entry id). */
export function getBookOfKnowledgeHref(
  tab: BookOfKnowledgeTabId,
  entryId?: string,
): string {
  const params = new URLSearchParams({ tab })
  const query = params.toString()
  const hash = entryId ? `#${entryId}` : ''
  return `/book-of-knowledge?${query}${hash}`
}

export function getMapPlaceTasksHref(partId: string, row: number, col: number): string {
  return `/map/${partId}/place/${row}/${col}`
}
