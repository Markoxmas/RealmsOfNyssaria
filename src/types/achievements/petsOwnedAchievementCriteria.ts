export type PetOwnedAchievementRequirement = {
  petId: string
}

export type PetsOwnedAchievementCriteria = {
  kind: 'petsOwned'
  requirements: PetOwnedAchievementRequirement[]
}