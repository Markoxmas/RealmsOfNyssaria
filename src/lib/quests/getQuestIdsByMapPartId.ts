import type { Quest } from '@/types/quests/quest'

export function getQuestIdsByMapPartId(
  quests: Quest[],
  mapPartId: string,
): string[] {
  return quests
    .filter((quest) => quest.mapPartId === mapPartId)
    .map((quest) => quest.id)
}