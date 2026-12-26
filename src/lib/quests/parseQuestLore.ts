import { isQuestLoreBlock } from '@/lib/quests/isQuestLoreBlock'
import type { QuestLorePage } from '@/types/quests/questLoreBlock'

export function parseQuestLore(value: unknown, questId: string): QuestLorePage[] | undefined {
  if (value === undefined) {
    return undefined
  }

  if (!Array.isArray(value) || value.length === 0) {
    throw new Error(`Quest "${questId}" lore must be a non-empty array of pages.`)
  }

  const pages: QuestLorePage[] = []

  for (let pageIndex = 0; pageIndex < value.length; pageIndex += 1) {
    const rawPage = value[pageIndex]

    if (!Array.isArray(rawPage) || rawPage.length === 0) {
      throw new Error(
        `Quest "${questId}" lore page ${pageIndex + 1} must be a non-empty array of blocks.`,
      )
    }

    if (!rawPage.every(isQuestLoreBlock)) {
      throw new Error(
        `Quest "${questId}" lore page ${pageIndex + 1} blocks must each have either "text" or "image".`,
      )
    }

    pages.push(rawPage)
  }

  return pages
}