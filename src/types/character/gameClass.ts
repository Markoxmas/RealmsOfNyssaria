import type { CharacterAttributeId } from '@/types/character/characterAttributeId'

export type GameClass = {
  id: string
  name: string
  description: string
  primaryAttribute: CharacterAttributeId
}