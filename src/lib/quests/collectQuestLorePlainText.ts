import type { Quest } from '@/types/quests/quest'

export function collectQuestLorePlainText(quest: Quest): string[] {
  if (!quest.lore) {
    return []
  }

  const lines: string[] = []

  for (const page of quest.lore) {
    for (const block of page) {
      if ('text' in block) {
        lines.push(block.text)
      }
    }
  }

  return lines
}