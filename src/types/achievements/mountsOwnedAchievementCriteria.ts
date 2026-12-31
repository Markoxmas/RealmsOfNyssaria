export type MountOwnedAchievementRequirement = {
  mountId: string
}

export type MountsOwnedAchievementCriteria = {
  kind: 'mountsOwned'
  requirements: MountOwnedAchievementRequirement[]
}