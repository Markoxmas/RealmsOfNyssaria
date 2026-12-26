import type { QuestLoreBlock } from '@/types/quests/questLoreBlock'

export function isQuestLoreBlock(value: unknown): value is QuestLoreBlock {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const block = value as Record<string, unknown>
  const hasText = typeof block.text === 'string' && block.text.length > 0
  const hasImage = typeof block.image === 'string' && block.image.length > 0

  return (hasText && !hasImage) || (!hasText && hasImage)
}