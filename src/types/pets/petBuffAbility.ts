import type { CharacterKillRewardRateBonus } from '@/types/character/characterKillRewardRateBonus'
import type { CharacterStatBonus } from '@/types/character/characterStatBonus'
import type { PetAbilityRatingBonus } from '@/types/pets/petAbilityRatingBonus'

export type PetBuffAbility = {
  id: string
  type: 'buff'
  name: string
  description: string
  /** Basename for `public/assets/pets/<icon>.png`. */
  icon: string
  bonuses?: CharacterStatBonus[]
  ratings?: PetAbilityRatingBonus[]
  rewardModifiers?: CharacterKillRewardRateBonus[]
}