import { characterBonusStatLabel } from '@/lib/character/characterBonusStatLabel'
import { characterRatingStatLabel } from '@/lib/character/characterRatingStatLabel'
import { isCharacterRatingStatId } from '@/lib/character/isCharacterRatingStatId'
import type { CharacterDirectItemStatId } from '@/types/character/characterItemStatId'
import type { CharacterItemStatId } from '@/types/character/characterItemStatId'

export function characterItemStatLabel(statId: CharacterItemStatId): string {
  if (isCharacterRatingStatId(statId)) {
    return characterRatingStatLabel(statId)
  }
  return characterBonusStatLabel(statId as CharacterDirectItemStatId)
}