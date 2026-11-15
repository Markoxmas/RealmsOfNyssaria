export function matchesBookOfKnowledgeSearch(searchText: string, query: string): boolean {
  const normalized = query.trim().toLowerCase()
  if (!normalized) {
    return true
  }

  return searchText.toLowerCase().includes(normalized)
}

export function filterBookOfKnowledgeEntries<T extends { searchText: string }>(
  entries: T[],
  query: string,
): T[] {
  return entries.filter((entry) => matchesBookOfKnowledgeSearch(entry.searchText, query))
}
