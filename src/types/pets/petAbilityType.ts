export const petAbilityTypeIds = ['buff', 'collect'] as const

export type PetAbilityType = (typeof petAbilityTypeIds)[number]