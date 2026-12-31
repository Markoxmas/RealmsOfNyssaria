import type { CharacterItemStatId } from '@/types/character/characterItemStatId'

/** One stat line on gear, gems, or enchantments. */
export type CharacterItemStatBonus = {
  stat: CharacterItemStatId
  value: number
}