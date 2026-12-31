import type { CharacterRatingStatId } from '@/types/character/characterRatingStatId'

const characterRatingStatLabels: Record<CharacterRatingStatId, string> = {
  haste: 'Haste',
  precision: 'Precision',
  ferocity: 'Ferocity',
  fortitude: 'Fortitude',
  vampirism: 'Vampirism',
  resistance: 'Resistance',
}

export function characterRatingStatLabel(statId: CharacterRatingStatId): string {
  return characterRatingStatLabels[statId]
}