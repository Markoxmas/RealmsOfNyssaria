import type { CharacterAttributeId } from '@/types/character/characterAttributeId'
import type { GameClassCombatResource } from '@/types/character/gameClassCombatResource'
import type { GameSubclass } from '@/types/character/gameSubclass'

export type GameClass = {
  id: string
  name: string
  description: string
  /** Portrait asset id under public/assets/characters/. */
  image: string
  primaryAttribute: CharacterAttributeId
  combatResource: GameClassCombatResource
  subclasses: GameSubclass[]
}
